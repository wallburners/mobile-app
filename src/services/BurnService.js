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
    const token = await new Promise(resolve => {
      NativeModules.KeyVault.getHostToken(resolve);
    });
    console.log(`AppToken: ${token}, signedNonce: ${signednonce}`);
    const burnInfo = await this.getBurnInfo(burnId);
    await new Promise((resolve, reject) => {
      NativeModules.KeyVault.generatePrivateKey((privRep, pubKey) => {
        const burnContent = { burnId, privRep, pubKey };

        API.put(
            Routes.burnHost(burnId),
            { publickey: "0x04" + pubKey, signednonce, devicename: deviceName },
            { headers: { Authorization: `Bearer wbr=${token}` } },
        ).then((r) => {
          console.debug('Burn host request OK');
          console.debug(r.status);
          console.debug(r.data);
          this.removeFiles(burnId).then(() => {
            storageService.addBurn({ ...burnContent, burnInfo }).then(() => {
              console.log(`BurnInfo stored for ${burnId}.`);
              resolve();
            }).catch((e) => {
              console.warn(`Problem adding burn: ${e.stack}`);
              resolve();
            });
          });
        }).catch((err) => {
          console.debug('Burn host request NOK');
          console.log(err);
          console.log(err.response.data);
          console.log(typeof err.response.data[0].message);
          this.removeFiles(burnId);
          reject(new Error(err.response.data[0].message));
        });
      });
    });
  }

  async burnContent(burnId, pubKey) {
    //Pas utiliser si pas accesible
    console.log(`Getting burncontent for ${burnId}/${pubKey}`);
    const burnContent = await API.get(Routes.burnContent(burnId, pubKey));
    return burnContent.data;
  }

  async downloadList(burnId, exclusiveContents) {
    const dirName = this.getDirName(burnId).crypted;
    const res = [];
    for (let i = 0; i < exclusiveContents.length; i++) {
      const [fileName] = exclusiveContents[i].url.split("/").slice(-1);
      const fileExists = await RNFS.exists(`${dirName}/${fileName}`);
      if (!fileExists) {
        res.push(exclusiveContents[i]);
      }
    }
    return res;
  }

  async downloadFile(burnId, exclusiveContent) {
    try {
      const dirName = this.getDirName(burnId).crypted;
      const [fileName] = exclusiveContent.url.split("/").slice(-1);
      let exists = await RNFS.exists(`${dirName}/${fileName}`);
      if (!exists) {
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

    await RNFS.mkdir(dirName.decrypted);
    await new Promise(resolve => {
      NativeModules.KeyVault.decipherOnDisk(
        `${dirName.crypted}/${fileName}`,
        wbPubKey,
        privRep,
        iv,
        decryptedFilePath,
        () => resolve(),
      );
    });
    let time = Date.now() - start;
    console.log(`${fileName} decrypted in ${time}ms`);
    return fileObject;
  }

  async removeFiles(burnId) {
    //  Decrypted folder is inside this one...
    let dirName = this.getDirName(burnId).crypted;
    return this.remove(dirName);
  }

  async removeDecryptedFiles(burnId) {
    let dirName = this.getDirName(burnId).decrypted;
    return this.remove(dirName);
  }

  async remove(dirName) {
    let exists = await RNFS.exists(dirName);
    if (exists) {
      console.log(`Removing ${dirName}`);
      await RNFS.unlink(dirName);
    }
  }
}

export default new BurnService();
