import Foundation
import CryptoKit
import CommonCrypto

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

@objc(KeyVault)
class KeyVault: NSObject {
  @objc static func requiresMainQueueSetup() -> Bool {
    return false
  }
 
  @objc func getHostToken(
    _ callback: RCTResponseSenderBlock
  ) -> Void {
    var iv = [UInt8](repeating: 0, count: 16)
    let rc = SecRandomCopyBytes(kSecRandomDefault, iv.count, &iv)
    if rc != errSecSuccess {
      return;
    }
    let secret = Data(hex: "55325e6864cf75a86c6af49ecc7f45a4c85cc8a6715ccdb169495c2f411b84ae")!;
    let ts = String(Int(Date().timeIntervalSince1970)).data(using: String.Encoding.utf8)!;
    var result = Data(count: 32);
    var resultCount = 0
    let err = secret.withUnsafeBytes { secretBuf in 
      iv.withUnsafeBytes { ivBuf in
        ts.withUnsafeBytes { clearBuf in
          result.withUnsafeMutableBytes { resultBuf in
            CCCrypt(
              CCOperation(kCCEncrypt),
              CCAlgorithm(kCCAlgorithmAES),
              CCOptions(kCCOptionPKCS7Padding),
              secretBuf.baseAddress!,
              kCCKeySizeAES256,
              ivBuf.baseAddress!,
              clearBuf.baseAddress!,
              clearBuf.count,
              resultBuf.baseAddress!,
              resultBuf.count,
              &resultCount
            )
          }
        }
      }
    }

    if err != kCCSuccess {
      callback([NSNull()])
    } else {
      result.count = resultCount;
      let r = (iv + result).base64EncodedString()
      print("encrypted ", resultCount, " bytes :", r)
      callback([r])
    }
  }

  @objc func decipher(
    _ encryptedB64: String, pubRep: String, privRep: String, ivHex: String,
    cb: RCTResponseSenderBlock
  ) -> Void {
    var result = Data(count: encryptedB64.count)
    let iv = Data(hex: ivHex)!
    let encrypted = Data(base64Encoded: encryptedB64)!
    var resultCount = 0
    if #available(iOS 13.0, *) {
      let secret = getShared(pubRep: pubRep, privRep: privRep)
      print("start decrypt")
      let err = secret.withUnsafeBytes { secretBuf in 
        iv.withUnsafeBytes { ivBuf in
          encrypted.withUnsafeBytes { encryptedBuf in
            result.withUnsafeMutableBytes { resultBuf in
              CCCrypt(
                CCOperation(kCCDecrypt),
                CCAlgorithm(kCCAlgorithmAES),
                CCOptions(kCCOptionPKCS7Padding),
                secretBuf.baseAddress!,
                kCCKeySizeAES256,
                ivBuf.baseAddress!,
                encryptedBuf.baseAddress!,
                encryptedBuf.count,
                resultBuf.baseAddress!,
                resultBuf.count,
                &resultCount
              )
            }
          }
        }
      }

      if err != kCCSuccess {
        cb([NSNull()])
      } else {
        let r = result.base64EncodedString()
        print("decrypted ", resultCount, " bytes")
        cb([r])
      }
    } else {
      cb([NSNull()])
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

  @objc func generatePrivateKey(
    _ callback: RCTResponseSenderBlock
  ) -> Void {
    if #available(iOS 13.0, *) {
      if (SecureEnclave.isAvailable && TARGET_OS_SIMULATOR != 1) {
        let privKey = try! SecureEnclave.P256.KeyAgreement.PrivateKey()
        let privRep = privKey.dataRepresentation.hexString
        let pubKey = privKey.publicKey.rawRepresentation.hexString
        callback([privRep, pubKey])
      } else {
        let privKey = try P256.KeyAgreement.PrivateKey()
        let privRep = privKey.rawRepresentation.hexString
        let pubKey = privKey.publicKey.rawRepresentation.hexString
        callback([privRep, pubKey])
      }
    } else {
      callback([NSNull()])
    };
  }
}
