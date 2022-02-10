import axios from 'axios';
import {
  fetchContentsAction,
  fetchBurnsAction,
  fetchBurnsImageAction,
} from '../redux/action';
import crypto from 'crypto';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const burnHost = async (pubKey, signednonce, burnId) => {
  try {
    //await AsyncStorage.setItem('@pubKey', JSON.stringify(pubKey));
    //await AsyncStorage.setItem('@signedNonce', JSON.stringify(signednonce));
    //await AsyncStorage.setItem('@burnId', JSON.stringify(burnId));
    //const burnIdString = JSON.stringify(burnId);
    //
    let AScontent = await AsyncStorage.getItem('@QRcontent');
    const QRcontent = AScontent != null ? JSON.parse(AScontent) : [];
    const newQR = {
      burnId: JSON.stringify(burnId),
      pubkey: JSON.stringify(pubKey),
      signedNonce: JSON.stringify(signednonce),
    };
    QRcontent.push(newQR);
    console.log('QR DEBUG ' + JSON.stringify(QRcontent));

    //

    await axios.put('https://int.wallburners.art/api/v2/burnhost/' + burnId, {
      publickey: '0x' + pubKey,
      signednonce: signednonce,
    });
    await AsyncStorage.setItem('@QRcontent', JSON.stringify(QRcontent));
    console.log('BUNRHOST OK ');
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
    console.log(
      'TEST KEY \n' +
        pubKey +
        ' \n TEST nonce \n ' +
        signednonce +
        ' \n TEST ID \n ' +
        burnId,
    );
    await burnHost(pubKey, signednonce, burnId);
    //getBurntransfer timeout 2s
    const ENDPOINT = 'https://int.wallburners.art/api/v2/burncontent/';
    const response = await axios.get(ENDPOINT + burnId + '/' + '0x' + pubKey);
    cb && cb();
    dispatch(fetchContentsAction(response.data.exclusivecontents));
    console.log('BURNCONTENT OK');
    console.log(response);
  } catch (e) {
    console.log('error requete', e);
  }
};

export const fetchMyBurns = async (
  dispatch,
  pubKey,
  signednonce,
  burnId,
  cb,
) => {
  try {
    console.log(
      'TEST KEY \n' +
        pubKey +
        ' \n TEST nonce \n ' +
        signednonce +
        ' \n TEST ID \n ' +
        burnId,
    );
    //getBurntransfer timeout 2s
    const ENDPOINT = 'https://int.wallburners.art/api/v2/burncontent/';
    const response = await axios.get(
      ENDPOINT + JSON.parse(burnId) + '/' + '0x' + JSON.parse(pubKey),
    );
    cb && cb();
    dispatch(fetchContentsAction(response.data.exclusivecontents));
    console.log('MY BURNS OK ??');
    console.log(response);
  } catch (e) {
    console.log('error requete', e);
  }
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
