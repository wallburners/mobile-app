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
import path from 'path';
import fs from 'fs';
import QRCodeScanner from 'react-native-qrcode-scanner';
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

  const onRead = e => {
    const data = e.data.toString();
    console.log('DATA ' + data);
    const dataSplit = data.split('-', 3);
    const signednonce = dataSplit[0] + '-' + dataSplit[1];
    const burnId = dataSplit[2];

    navigation.navigate('Burn', {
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
