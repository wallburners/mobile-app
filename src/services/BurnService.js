import { AppState, NativeModules, useState } from "react-native";
import storageService from "./StorageService";
import API from "../utils/API";
import Routes from "../utils/Routes";
import RNFS from "react-native-fs";

const CERT_FILE_NAME = "1-01_authent.pdf";

class BurnService {
  getDirName(burnId) {
    const dirName = `${RNFS.CachesDirectoryPath}/${burnId}`;
    return {
      crypted: dirName,
      decrypted: dirName + "/decrypted",
    };
  }

  async getBurnInfo(burnId) {
    let response = await API.get(Routes.burn(burnId));
    return response.data;
  }

  async migrateIfNeeded(burnId) {
    const oldDirName = `${RNFS.CachesDirectoryPath}R/${burnId}`;
    const dirName = `${RNFS.CachesDirectoryPath}/${burnId}`;
    const old = await RNFS.exists(oldDirName);
    if (old) {
      console.log(`File migration: ${oldDirName} -> ${dirName}`);
      await RNFS.moveFile(oldDirName, dirName);
    }
  }

  async burnHost(signednonce, burnId, deviceName) {
    try {
      const token = await new Promise(resolve => {
        NativeModules.KeyVault.getHostToken(resolve);
      });
      console.log("le token : " + token + "  " + signednonce);
      await new Promise(resolve => {
        NativeModules.KeyVault.generatePrivateKey(async (privRep, pubKey) => {
          const burnContent = { burnId, privRep, pubKey };
          const burnInfo = await this.getBurnInfo(burnId);
	  console.log(burnInfo);

          try {
            const r = await API.put(
              Routes.burnHost(burnId),
              {
                publickey: "0x04" + pubKey,
                signednonce: signednonce,
                devicename: deviceName,
              },
              { headers: { Authorization: `Bearer wbr=${token}` } },
            );
	    console.log(r.status);
	    console.log(r.data);
	  } catch (err) {
            console.log(err);
            console.log(err.response.data);
          }
          //TODO remove the concat with burninfo and keep the minimum (be careful with the 2MB storage max.)
          try {
            await storageService.addBurn({ ...burnContent, burnInfo });
	  } catch (err) {
	    console.log(`Problem adding burn: ${err.stack}`);
	  }
          console.log(`BurnInfo stored for ${burnId}.`);
          resolve();
        });
      });
    } catch (error) {
      console.log("Can't call burnhost", error);
    }
  }

  async getCertificateFile(burnId, pubKey) {
    const dirName = this.getDirName(burnId);
    let decryptedFilePath = dirName.decrypted + "/" + CERT_FILE_NAME;
    let exists = await RNFS.exists(decryptedFilePath);
    if (exists) {
      return {
        path: decryptedFilePath,
      };
    }
    let burnContent = await this.burnContent(burnId, pubKey);
    for (let i = 0; i < burnContent.exclusivecontents.length; i++) {
      const [fileName] = burnContent.exclusivecontents[i].url
        .split("/")
        .slice(-1);
      if (fileName === CERT_FILE_NAME) {
        await this.downloadFile(burnId, burnContent.exclusivecontents[i]);
      }
    }

    let iv = burnContent.iv.slice(2);
    let wbPubKey = burnContent.wbpubkey.slice(4);
    let encryptedFileBase64 = await RNFS.readFile(
      `${dirName.crypted}/${CERT_FILE_NAME}`,
      "base64",
    );

    let base64 = await new Promise(resolve => {
      NativeModules.KeyVault.decipher(
        encryptedFileBase64,
        wbPubKey,
        privRep,
        iv,
        clearB64 => resolve(clearB64),
      );
    });

    try {
      await RNFS.mkdir(dirName.decrypted);
      await RNFS.writeFile(decryptedFilePath, base64, "base64");
    } catch (error) {
      console.log("Can't write decrypted file", error);
    }
    return {
      path: decryptedFilePath,
    };
  }

  async burnContent(burnId, pubKey) {
    //Pas utiliser si pas accesible
    const burnContent = await API.get(Routes.burnContent(burnId, pubKey));
    return burnContent.data;
  }

  async downloadFile(burnId, exclusiveContent, forceDownload = false) {
    try {
      const dirName = this.getDirName(burnId).crypted;
      const [fileName] = exclusiveContent.url.split("/").slice(-1);
      let exists = await RNFS.exists(`${dirName}/${fileName}`);
      if (!exists || forceDownload) {
        await RNFS.mkdir(dirName);
        await RNFS.downloadFile({
          fromUrl: exclusiveContent.url,
          toFile: `${dirName}/${fileName}`,
        }).promise;
      }
    } catch (error) {
      console.log("Can't download file", error);
      throw Error("Can't download file");
    }
  }

  async decryptFile(burnId, exclusiveContent, burnContent, pubKey, privRep) {
    let dirName = this.getDirName(burnId);
    let [fileName] = exclusiveContent.url.split("/").slice(-1);
    let decryptedFilePath = dirName.decrypted + "/" + fileName;
    let fileObject = {
      type: exclusiveContent.type,
      thumbUrl: exclusiveContent.thumburl,
      path: decryptedFilePath,
    };

    let decryptedFileExists = await RNFS.exists(decryptedFilePath);
    if (decryptedFileExists) {
      return fileObject;
    }

    let iv = burnContent.iv.slice(2);
    let wbPubKey = burnContent.wbpubkey.slice(4);
    const start = Date.now();
    console.log(`App in state ${AppState.currentState}`);
    console.log(`Decrypting ${dirName.crypted}/${fileName}`);

    let encryptedFileBase64 = await RNFS.readFile(
      `${dirName.crypted}/${fileName}`,
      "base64",
    );

    let base64 = await new Promise(resolve => {
      NativeModules.KeyVault.decipher(
        encryptedFileBase64,
        wbPubKey,
        privRep,
        iv,
        clearB64 => resolve(clearB64),
      );
    });
    let time = Date.now() - start;
    console.log(`${fileName} decrypted to memory in ${time}ms`);

    try {
      await RNFS.mkdir(dirName.decrypted);
      await RNFS.writeFile(decryptedFilePath, base64, "base64");
      time = Date.now() - start;
      console.log(`${fileName} written to ${dirName.decrypted} in ${time}ms`);
    } catch (error) {
      console.log("Can't write decrypted file", error);
    }
    console.log(fileObject);
    return fileObject;
  }

  async removeFiles(burnId) {
    let dirName = this.getDirName(burnId).crypted;
    return this.remove(dirName);
  }

  async removeDecryptedFiles(burnId) {
    let dirName = this.getDirName(burnId).decrypted;
    return this.remove(dirName);
  }

  async remove(dirName) {
    let exists = await RNFS.exists(dirName);
    console.log(`Removing ${dirName}: ${JSON.stringify(exists)}`);
    if (exists) {
      await RNFS.unlink(dirName);
    }
  }
}

export default new BurnService();
