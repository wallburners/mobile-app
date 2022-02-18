import axios from 'axios';
import {
  fetchContentsAction,
  fetchBurnsAction,
  fetchBurnsImageAction,
} from '../redux/action';
import { Buffer } from 'buffer';
import { NativeModules } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as RNFS from 'react-native-fs';

export const burnHost = async (signednonce, burnId) => {
  try {
    let AScontent = await AsyncStorage.getItem('@QRcontent');
    //const QRcontent = AScontent != null ? JSON.parse(AScontent) : [];
    const QRcontent = [];
    const token = await new Promise((resolve) => {
      NativeModules.KeyVault.getHostToken(resolve);
    });

    NativeModules.KeyVault.generatePrivateKey(async (privRep, pubKey) => {
      const newQR = { burnId, privRep, pubKey };
      QRcontent.push(newQR);
      console.log('QR DEBUG ' + JSON.stringify(QRcontent));
      await AsyncStorage.setItem('@QRcontent', JSON.stringify(QRcontent));

      await axios.put('https://int.wallburners.art/api/v2/burnhost/' + burnId, {
        publickey: '0x04' + pubKey,
        signednonce: signednonce,
      }, { headers: {Authorization: `Bearer wbr=${token}`}});
      console.log('BUNRHOST OK ');
    });
  } catch (e) {
    console.log('error requete', e);
  }
};

export const fetchContents = async (
  dispatch,
  pubKey,
  signednonce,
  burnId,
  cb,
) => {
  try {
    let AScontent = JSON.parse(await AsyncStorage.getItem('@QRcontent'));
    const [latestQR] = AScontent.slice(-1);
    console.log('Retrieved ' + JSON.stringify(latestQR));
    burnId = latestQR.burnId;
    pubKey = latestQR.pubKey;
    const ENDPOINT = 'https://int.wallburners.art/api/v2/burncontent/';
    const response = await axios.get(ENDPOINT + burnId + '/' + '0x04' + pubKey);
    cb && cb();
    //ABO: dispatch(fetchContentsAction(response.data.exclusivecontents));
    console.log('BURNCONTENT OK');
    const url = response.data.exclusivecontents[0].url;
    console.log(url);
    const dirName = `${RNFS.DocumentDirectoryPath}/${burnId}`;
    await RNFS.mkdir(dirName);
    const [fileName] = url.split('/').slice(-1);
    console.log(`Downloading to ${dirName}/${fileName}`);
    await RNFS.downloadFile({
      fromUrl: url, toFile: `${dirName}/${fileName}`},
    ).promise;
    console.log('File saved');
  } catch (e) {
    console.log('error requete', e);
  }
};

export const decrypt = async () => {
  let AScontent = JSON.parse(await AsyncStorage.getItem('@QRcontent'));
  const [latestQR] = AScontent.slice(-1);
  burnId = latestQR.burnId;
  pubKey = latestQR.pubKey;
  const ENDPOINT = 'https://int.wallburners.art/api/v2/burncontent/';
  const response = await axios.get(ENDPOINT + burnId + '/' + '0x04' + pubKey);
  const iv = response.data.iv.slice(2);
  const wbPubKey = response.data.wbpubkey.slice(4);
  const url = response.data.exclusivecontents[0].url;
  const dirName = `${RNFS.DocumentDirectoryPath}/${burnId}`;
  const [fileName] = url.split('/').slice(-1);
  RNFS.readFile(`${dirName}/${fileName}`, 'base64').then((encryptedB64) => {
    console.log(`Decrypting: ${encryptedB64.slice(0, 20)}...${encryptedB64.length}`);
    NativeModules.KeyVault.decipher(
      encryptedB64, wbPubKey, latestQR.privRep, iv, (clearB64) => {
        console.log(`Data in clear: ${clearB64.slice(0, 30)}...`);
        // For tests only : should use the base64 string to show it in the app
        RNFS.writeFile(
          `${dirName}/clear${fileName}`, clearB64, 'base64',
        ).then(() => {;
          console.log('ABO: saved the file that should not be saved');
        });
      }
    )
  });
};

export const fetchBurns = async (dispatch, cb) => {
  try {
    const response = await axios.get(
      'https://int.wallburners.art/api/v2/edition/3',
    );
    cb && cb();
    dispatch(fetchBurnsAction(response.data));
    console.log(response.data);
  } catch (e) {
    console.log('error requete', e);
  }
};

export const fetchBurnsImage = async (dispatch, cb) => {
  try {
    const response = await axios.get(
      'https://int.wallburners.art/api/v2/edition/3',
    );
    cb && cb();
    dispatch(fetchBurnsAction(response.data.editions));
    console.log(response.data.editions);
  } catch (e) {
    console.log('error requete', e);
  }
};
