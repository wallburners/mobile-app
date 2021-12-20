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

  const ecdh = crypto.createECDH('secp256k1');
  const pubKeyGen = ecdh.generateKeys('hex');
  const [pubKey, setPubkey] = useState(pubKeyGen);

  const onRead = (e) => {
    console.log(e)
    navigation.navigate('ExclusiveContent', { pubKey : pubKey, QRdata : e })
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