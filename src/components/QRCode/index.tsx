import React, {Component} from 'react';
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

function genKey(){
const ecdh = crypto.createECDH('secp256k1');
const pubKey = ecdh.generateKeys('hex');
console.log(pubKey)
}

const WINDOW_WIDTH = Dimensions.get('window').width;

export default class QRCode extends Component{

state ={
    qr:""
  }
  onRead = e => {
    this.setState({ qr: e.data })
  }
  render(){
    return(
    <SafeAreaView>
      <View style={styles.sectionContainer}>
        <QRCodeScanner
          onRead={this.onRead}
        />
      </View>
      <Text style={{color:'#FFFFFF'}}>{this.state.qr}</Text>
      <Button title='GENERER CLES' onPress={ () => genKey() }/>
    </SafeAreaView>
    )
  }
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