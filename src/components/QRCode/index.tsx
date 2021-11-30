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
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.sectionContainer }>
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
    marginTop: 150,
    width: 375,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color:'#FFFFFF'
  },
});