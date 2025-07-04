import Foundation
import CryptoKit
import CommonCrypto
import DeviceCheck
import React

#if targetEnvironment(simulator)
let TARGET_OS_SIMULATOR=1
#else
let TARGET_OS_SIMULATOR=0
#endif
extension Data {
  var hexString: String {
    return map { String(format: "%02hhx", $0) }.joined()
  }
  init?(hex: String) {
    guard hex.count.isMultiple(of: 2) else {
      return nil
    }

    let chars = hex.map { $0 }
    let bytes = stride(from: 0, to: chars.count, by: 2)
      .map { String(chars[$0]) + String(chars[$0 + 1]) }
      .compactMap { UInt8($0, radix: 16) }

    guard hex.count / bytes.count == 2 else { return nil }
    self.init(bytes)
  }
}

@available(iOS 13.0, *)
extension Digest {
  var bytes: [UInt8] { Array(makeIterator()) }
  var data: Data { Data(bytes) }
}

@objc public class NativeKeyVault: NSObject {
  @objc static func requiresMainQueueSetup() -> Bool {
    return false
  }
 
  @objc public func getToken(
    _ challenge: String, hostPubKeyHex: String, regen: Bool,
    resolve: @escaping RCTPromiseResolveBlock,
    reject: @escaping RCTPromiseRejectBlock
  ) -> Void {
    if #available(iOS 14.0, *) {
      let service = DCAppAttestService.shared
      if service.isSupported {
        let keyFile = FileManager.default.urls(
          for: .documentDirectory,
          in: .userDomainMask
        )[0].appendingPathComponent("appattest.key")
        Task.init {
          var keyId: String
          var existingKey = false
          var attestation: Data?
          if regen {
            do {
              keyId = try await service.generateKey()
              try keyId.write(to: keyFile, atomically: true, encoding: .utf8)
            } catch {
              reject(
                "regen_attest", "Unable to regen AppAttest key: \(error)", error
              );
              return
            }
          } else {
            do {
              keyId = try String(contentsOf: keyFile)
              existingKey = true
            } catch {
              do {
                keyId = try await service.generateKey()
                try keyId.write(to: keyFile, atomically: true, encoding: .utf8)
              } catch {
                reject(
                  "gen_attest_key",
                  "Unable to gen AppAttest key: \(error)",
                  error
                );
                return
              }
            }
          }
          let hash = SHA256.hash(
            data: Data(challenge.utf8) + Data(hostPubKeyHex.utf8)
          ).data
          do {
            if existingKey {
              attestation = try await service.generateAssertion(
                keyId,
                clientDataHash: Data(hash)
              )
            } else {
              attestation = try await service.attestKey(
                keyId,
                clientDataHash: Data(hash)
              )
            }
          } catch {
            reject(
              "gen_attest",
              "Unable to gen attestation k=\(keyId) e=\(existingKey) h=\(hash): \(error)",
              error
            )
            return
          }
          let attest = attestation?.base64EncodedString() ?? "NO_ATTEST"
          print("attest: ", attest)
          let bundleId = Bundle.main.bundleIdentifier ?? "NO_BUNDLE"
          let res = "ios." + bundleId + "=" + challenge
                    + (existingKey ? "." + keyId + "." : ".n.") + attest
          resolve(res)
        }
      } else {
        reject("no_attest", "App Attest not supported", nil);
      }
    } else {
      reject("bad_version", "iOS 14 or more needed", nil);
    }
  }

  @objc public func decipherOnDisk(
    _ encryptedFileName: String, pubRep: String, privRep: String, ivHex: String,
    decryptedFileName: String,
    resolve: @escaping RCTPromiseResolveBlock,
    reject: @escaping RCTPromiseRejectBlock
  ) -> Void {
    let iv = Data(hex: ivHex)!
    var resultCount = 0
    let bufSize = 8192
    let instream = InputStream(fileAtPath: encryptedFileName)!
    instream.open()
    defer {
      instream.close()
    }
    let outstream = OutputStream(toFileAtPath: decryptedFileName, append: false)!
    outstream.open()
    defer {
      outstream.close()
    }
    if #available(iOS 13.0, *) {
      let secret = getShared(pubRep: pubRep, privRep: privRep)
      print("start decrypt")
      let cryptor = UnsafeMutablePointer<CCCryptorRef?>.allocate(capacity:1)
      let res = secret.withUnsafeBytes { secretBuf in
        iv.withUnsafeBytes { ivBuf in
          CCCryptorCreate(CCOperation(kCCDecrypt),
                          CCAlgorithm(kCCAlgorithmAES),
                          CCOptions(kCCOptionPKCS7Padding),
                          secretBuf.baseAddress!,
                          kCCKeySizeAES256,
                          ivBuf.baseAddress!,
                          cryptor
          )
        }
      }
      defer {
        cryptor.deallocate();
      }
      if res != kCCSuccess {
        print("Unable to create Cryptor: ", res)
        reject("new_cryptor", "Unable to create Cryptor", nil)
        return
      }
      let outBufSize = max(CCCryptorGetOutputLength(cryptor.pointee, bufSize,
                                                    true),
                           bufSize)
      let inbuffer = UnsafeMutablePointer<UInt8>.allocate(capacity: bufSize)
      let outbuffer = UnsafeMutablePointer<UInt8>.allocate(capacity: outBufSize)
      defer {
        inbuffer.deallocate()
        outbuffer.deallocate()
      }
      var crypted = 0
      while instream.hasBytesAvailable {
        let read = instream.read(inbuffer, maxLength: outBufSize)
        if read < 0 {
          //Stream error occured
          print("Problem reading file %d", read)
          reject("read_file", "Problem reading file", nil)
          return
        } else if read == 0 {
          //EOF
          let res = withUnsafeMutablePointer(to: &crypted) { cryptedPtr in
            CCCryptorFinal(cryptor.pointee, outbuffer, outBufSize, cryptedPtr)
          }
          if res != kCCSuccess {
            print("Problem on final decipher :", res)
            reject("decrypt", "Problem on final decrypt", nil)
            return
          }
          outstream.write(outbuffer, maxLength: crypted)
          break
        }
        let res = withUnsafeMutablePointer(to: &crypted) { cryptedPtr in
          CCCryptorUpdate(cryptor.pointee, inbuffer, read, outbuffer,
                          outBufSize, cryptedPtr)
        }
        if res != kCCSuccess {
          print("Problem on cryptor update :", res)
          reject("cryptor_update", "Problem on decrypt", nil)
          return
        }
        outstream.write(outbuffer, maxLength: crypted)
      }
      resolve(NSNull())
    } else {
      reject("ios_version", "Invalid iOS version 13.0 minimum", nil)
    }
  }

  @available(iOS 13.0, *)
  func getShared(pubRep: String, privRep: String) -> SharedSecret {
    let pubKeyData = Data(hex: pubRep)!
    let privKeyData = Data(hex: privRep)!
    let pubKey = try! P256.KeyAgreement.PublicKey(rawRepresentation: pubKeyData)
    if (SecureEnclave.isAvailable && TARGET_OS_SIMULATOR != 1) {
      let privKey = try! SecureEnclave.P256.KeyAgreement.PrivateKey(dataRepresentation: privKeyData)
      let sharedSecret = try! privKey.sharedSecretFromKeyAgreement(with: pubKey)
      return sharedSecret
    } else {
      let privKey = try! P256.KeyAgreement.PrivateKey(rawRepresentation: privKeyData)
      let sharedSecret = try! privKey.sharedSecretFromKeyAgreement(with: pubKey)
      return sharedSecret
    }
  }

  @objc public func generatePrivateKey(
    _ resolve: @escaping RCTPromiseResolveBlock,
    reject: @escaping RCTPromiseRejectBlock
  ) -> Void {
    print("Reached swift generatePrivateKey")
    if #available(iOS 13.0, *) {
      if (SecureEnclave.isAvailable && TARGET_OS_SIMULATOR != 1) {
        let privKey = try! SecureEnclave.P256.KeyAgreement.PrivateKey()
        let privRep = privKey.dataRepresentation.hexString
        let pubKey = privKey.publicKey.rawRepresentation.hexString
        resolve(["privRep": privRep, "pubKey": pubKey])
      } else {
        let privKey = try P256.KeyAgreement.PrivateKey()
        let privRep = privKey.rawRepresentation.hexString
        let pubKey = privKey.publicKey.rawRepresentation.hexString
        resolve(["privRep": privRep, "pubKey": pubKey])
      }
    } else {
      reject("ios_version", "iOS 13 minimum to generate Priv Key", nil)
    };
  }
}
