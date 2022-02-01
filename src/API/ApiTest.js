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
    console.log('ALLO CHANGEMENT ' + signednonce);
    await AsyncStorage.setItem('@pubKey', pubKey);
    await AsyncStorage.setItem('@signedNonce', signednonce);
    await AsyncStorage.setItem('@burnId', burnId);
    const value = await AsyncStorage.getItem('@pubKey');
    console.log('LA VALUE key ' + value);
    const value2 = await AsyncStorage.getItem('@signedNonce');
    console.log('LA VALUE nonce  ' + value2);
    const value3 = await AsyncStorage.getItem('@burnId');
    console.log('LA VALUE id ' + value3);
    await axios.put('https://int.wallburners.art/api/v2/burnhost/' + burnId, {
      publickey: '0x' + pubKey,
      signednonce: signednonce,
    });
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
