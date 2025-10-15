import { AppState, NativeModules, useState } from "react-native";

import {
  CachesDirectoryPath,
  exists,
  stat,
  unlink,
  mkdir,
  readDir,
  moveFile,
  downloadFile,
} from "@dr.pogodin/react-native-fs";

import storageService from "./StorageService";
import API from "../utils/API";
import Routes from "../utils/Routes";
import Config from "../utils/Config";
import NativeKeyVault from '../specs/NativeKeyVault';

const CERT_FILE_NAME = "1-01_authent.pdf";

async function getServerChallenge() {
  try {
    const srvNonceReq = await API.put(Routes.burnHost, {
      signednonce: 'invalid',
      publickey: '0x0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789',
    });
  } catch (err) {
    console.debug(
      `www-authenticate hdr ${err?.response?.headers['www-authenticate']}`,
    );
    const res = err.response?.headers['www-authenticate'].split(',')[1].slice(11, -1);
    console.log(`Challenge from server: ${res}`);
    return res;
  }
}

async function getToken(srvCh, pubKeyHex, regen = false) {
  try {
    const val = await NativeKeyVault.getToken(srvCh, pubKeyHex, regen);
    console.log(`Token from native: ${val}`);
    //  On iOS, in dev, everything goes smoothly except that the
    // token is invalid. So, if we have an escape hatch, we use it
    if (Config.tokenIfNotGenerated) {
      console.log(`Returning configured token instead of generated one.`);
      return Config.tokenIfNotGenerated;
    } else if (val) {
      return val;
    } else {
      throw new Error('Native code generated null token');
    }
  } catch (err) {
    //  On Android in dev, call to native getToken fails.
    console.error(err);
    if (Config.tokenIfNotGenerated) {
      console.log(`Returning configured token`);
      return Config.tokenIfNotGenerated;
    } else {
      throw err;
    }
  }
}

async function generatePrivateKey() {
  console.debug('Calling native generatePrivateKey');
  const res = await NativeKeyVault.generatePrivateKey();
  console.debug('generatePrivateKey result:', res);
  return res;
}

class BurnService {
  getDirName({ editionId, rank }) {
    const dirName = `${CachesDirectoryPath}/${editionId}/${rank}`;
    return {
      crypted: dirName,
      decrypted: dirName + "/decrypted",
    };
  }

  async moveAll(srcFile, dstFile) {
    console.debug(`Move ${srcFile} -> ${dstFile}`);
    const dstExists = await exists(dstFile);
    const srcDir = (await stat(srcFile)).isDirectory();
    if (srcDir) {
      if (dstExists) {
        await unlink(dstFile);
      }
      await mkdir(dstFile);
      let fileList = await readDir(srcFile);
      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        await this.moveAll(file.path, dstFile + "/" + file.name);
      }
      await unlink(srcFile);
    } else {
      await moveFile(srcFile, dstFile);
    }
  }

  async migrateIfNeeded({ editionId, rank, burnId }) {
    let oldDirName = `${CachesDirectoryPath}R/${burnId}`;
    let old = await exists(oldDirName);
    if (!old) {
      oldDirName = `${CachesDirectoryPath}/${burnId}`;
      old = await exists(oldDirName);
    }
    const dirName = `${CachesDirectoryPath}/${editionId}/${rank}`;
    if (old) {
      console.log(`File migration: ${oldDirName} -> ${dirName}`);
      try {
        await this.moveAll(oldDirName, dirName);
      } catch (err) {
        console.error(err);
      }
    }
  }

  async burnHost(signednonce, deviceName) {
    const srvCh = await getServerChallenge();
    const { privRep, pubKey } = await generatePrivateKey();
    let bearerTkn = await getToken(srvCh, pubKey);
    let r;
    try {
      r = await API.put(
        Routes.burnHost,
        { publickey: `0x04${pubKey}`, signednonce, devicename: deviceName },
        { headers: { Authorization: `Bearer ${bearerTkn}` } },
      );
    } catch (err) {
      console.debug('Burn host request NOK');
      console.debug(err);
      if (err.response.status === 401 && err.response.data[0].regenKey) {
        console.info('Server asked to renew attestation key - retry');
        bearerTkn = await getToken(srvCh, pubKey, true);
        try {
          r = await API.put(
            Routes.burnHost,
            { publickey: `0x04${pubKey}`, signednonce, devicename: deviceName },
            { headers: { Authorization: `Bearer ${bearerTkn}` } },
          );
        } catch (err) {
          console.warn('Burn host retry still NOK');
          console.debug(err);
          console.debug(err.request);
          console.debug(err.response.data);
          throw new Error(err.response.data[0].message);
        }
      } else {
        console.debug(err.request);
        console.warn(err.response.data);
        throw new Error(err.response.data[0].message);
      }
    }
    const work = r.data;
    console.debug(
      `Burn host request OK: ${r.status}. Data: ${JSON.stringify(work)}`,
    );
    const burn = {
      burnInfo: work,
      burnId: work.editions[0].burns[0].id,
      editionId: work.editions[0].id,
      rank: work.editions[0].burns[0].rank,
      pubKey,
      privRep,
    };
    await this.removeFiles(burn);
    await storageService.addBurn(burn);
  }

  async burnContent({ editionId, rank, pubKey }) {
    //Pas utiliser si pas accesible
    console.log(`Getting burncontent for ${editionId}/${rank}/${pubKey}`);
    const burnContent = await API.get(Routes.burnContent(
      editionId,
      rank,
      pubKey,
    ));
    return burnContent.data;
  }

  async downloadList(burn, exclusiveContents) {
    const dirName = this.getDirName(burn).crypted;
    const res = [];
    for (let i = 0; i < exclusiveContents.length; i++) {
      const [fileName] = exclusiveContents[i].url.split("/").slice(-1);
      const fileExists = await exists(`${dirName}/${fileName}`);
      if (!fileExists) {
        res.push(exclusiveContents[i]);
      }
    }
    return res;
  }

  async downloadFile(burn, exclusiveContent) {
    try {
      const dirName = this.getDirName(burn).crypted;
      const [fileName] = exclusiveContent.url.split("/").slice(-1);
      let fileExists = await exists(`${dirName}/${fileName}`);
      if (!fileExists) {
        await mkdir(dirName);
        await downloadFile({
          fromUrl: exclusiveContent.url,
          toFile: `${dirName}/${fileName}`,
        }).promise;
      }
    } catch (error) {
      console.log("Can't download file", error);
      throw Error("Can't download file");
    }
  }

  async decryptFile(burn, exclusiveContent, burnContent, pubKey, privRep) {
    let dirName = this.getDirName(burn);
    let [fileName] = exclusiveContent.url.split("/").slice(-1);
    let decryptedFilePath = dirName.decrypted + "/" + fileName;
    let fileObject = {
      type: exclusiveContent.type,
      thumbUrl: exclusiveContent.thumburl,
      path: decryptedFilePath,
    };

    let decryptedFileExists = await exists(decryptedFilePath);
    if (decryptedFileExists) {
      return fileObject;
    }

    let iv = burnContent.iv.slice(2);
    let wbPubKey = burnContent.wbpubkey.slice(4);
    const start = Date.now();
    console.log(`App in state ${AppState.currentState}`);
    console.log(`Decrypting ${dirName.crypted}/${fileName}`);

    await mkdir(dirName.decrypted);
    await NativeKeyVault.decipherOnDisk(
      `${dirName.crypted}/${fileName}`,
      wbPubKey,
      privRep,
      iv,
      decryptedFilePath,
    );
    let time = Date.now() - start;
    console.log(`${fileName} decrypted in ${time}ms`);
    return fileObject;
  }

  async removeFiles(burn) {
    //  Decrypted folder is inside this one...
    let dirName = this.getDirName(burn).crypted;
    return this.remove(dirName);
  }

  async removeDecryptedFiles(burn) {
    let dirName = this.getDirName(burn).decrypted;
    return this.remove(dirName);
  }

  async remove(dirName) {
    let dirExists = await exists(dirName);
    if (dirExists) {
      console.log(`Removing ${dirName}`);
      await unlink(dirName);
    }
  }
}

export default new BurnService();
