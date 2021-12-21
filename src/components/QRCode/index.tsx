import React, {Component, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Button,
  Dimensions,
} from 'react-native';
import crypto from 'crypto'

import QRCodeScanner from 'react-native-qrcode-scanner';

const WINDOW_WIDTH = Dimensions.get('window').width;

function QRCode({navigation}) {

  const wbPubKey = "04c857dd0beb276b4dd2f806b308eea5eff6b1090e992532efe39cc21954ddbac52677ac6b466f7cee163d453bf9fb95cf027910de7701e2dfcf27646a527c8dc9"
  const ecdh = crypto.createECDH('secp256k1');
  const pubKeyGen = ecdh.generateKeys('hex');
  const secret = ecdh.computeSecret(wbPubKey, 'hex');
  const [pubKey, setPubkey] = useState(pubKeyGen);

  console.log(secret)

  const onRead = (e) => {
    const data = e.data.toString()
    const signednonce = data.substring(0, 194)
    const burnId = data.substring(195, 327)

    navigation.navigate('ExclusiveContent', {  pubKey : pubKey, signednonce : signednonce, burnId : burnId })
  }
  return(
    <SafeAreaView>
      <View style={styles.sectionContainer}>
        <QRCodeScanner
          onRead={onRead}
        />
      </View>
    </SafeAreaView>
    )
  }

const styles = StyleSheet.create({
  sectionContainer: {
    height: WINDOW_WIDTH,
    width: WINDOW_WIDTH,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color:'#FFFFFF'
  },
});

export default QRCode;