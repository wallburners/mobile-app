import React, {Component, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Button,
  NativeModules,
} from 'react-native';
import {useDimension} from '../Dimensions';
import crypto from 'crypto';
import path from 'path';
import fs from 'fs';
import {pipeline} from 'stream';
import QRCodeScanner from 'react-native-qrcode-scanner';
import CryptoJS from 'react-native-crypto-js';
import Mire from '../Mire';

var Aes = NativeModules.Aes;

function QRCode({navigation}) {
  const {dimension, orientation, unlockOrientation, lockToPortrait} =
    useDimension();

  const styles = StyleSheet.create({
    sectionContainer: {
      flex: 1,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    camera: {
      height: dimension.height * 2.22,
    },
  });

  //ECDH Key exchange
  const wbPubKey =
    '04c857dd0beb276b4dd2f806b308eea5eff6b1090e992532efe39cc21954ddbac52677ac6b466f7cee163d453bf9fb95cf027910de7701e2dfcf27646a527c8dc9';
  const ecdh = crypto.createECDH('secp256k1');
  const pubKeyGen = ecdh.generateKeys('hex');
  console.log(pubKeyGen);
  console.log('PRIVATE ' + ecdh.getPrivateKey('base64'));
  console.log('PUBLIC ' + ecdh.getPublicKey('base64'));
  const secret = ecdh.computeSecret(wbPubKey, 'hex');
  const [pubKey, setPubkey] = useState(pubKeyGen);

  /*
  let ciphertext = CryptoJS.AES.encrypt(
    'Hello world',
    'secret key 123',
  ).toString();
  let bytes = CryptoJS.AES.decrypt(ciphertext, 'secret key 123');
  let originalText = bytes.toString(CryptoJS.enc.Utf8);

  console.log(originalText);

  const config = "http://int.wallburners.art/exclusive/";
  const fileName = path.join("http://int.wallburners.art/exclusive/0x000000000000000000000000000000000000000000000000000000020000005d/0x041307636ef471fade97373b0c5cd2f6a61afaa1b97438da90564ea67951a48fdde7e8d00596a4834442a7b3bc5064eec2153ac31328f32a680b55aa5365aab5b3/ladyk-v0-full.jpg");
  const input = fs.createReadStream(fileName)
  const tmpFile = path.join(config, 'tmp'); ??
  const output = fs.createWriteStream(tmpFile)
  const iv = "e6d0adacf4e54618d045ae1d26a7f3ef"
  const ivHexa = Buffer.from(iv, 'hex')
  const decipher = crypto.createDecipheriv('aes-256-cbc', secret, ivHexa)
  pipeline(input, decipher, output);
  */

  const onRead = e => {
    const data = e.data.toString();
    const signednonce = data.substring(0, 327);
    const burnId = data.substring(328, 397);
    //split

    navigation.navigate('Burn', {
      pubKey: pubKey,
      signednonce: signednonce,
      burnId: burnId,
    });
  };
  return (
    <SafeAreaView>
      <View style={styles.sectionContainer}>
        <QRCodeScanner
          onRead={onRead}
          vibrate={true}
          cameraStyle={styles.camera}
          showMarker={true}
          markerStyle={{borderColor: '#FFFFFF'}}
          reactivate={true}
          reactivateTimeout={3500}
        />
      </View>
    </SafeAreaView>
  );
}

export default QRCode;
