import React, {Component} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import QRCodeScanner from 'react-native-qrcode-scanner';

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
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <QRCodeScanner
          onRead={this.onRead}
        />
      </ScrollView>
      <Text style={styles.sectionTitle}>{this.state.qr}</Text>
    </SafeAreaView>
    )
  }
}



const styles = StyleSheet.create({
  sectionContainer: {
    justifyContent: 'center',
    marginTop: 32,
    paddingHorizontal: 135,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color:'black'
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
  btnReset: {
    alignItems: 'center',
    fontSize: 30,
    color: 'green',
  }
});