import React, {Component, useState, useEffect} from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import Maps from '../../components/Maps';
import {useDimension} from '../../components/Dimensions';

function mapScreen() {
  const {dimension, orientation, unlockOrientation, lockToPortrait} =
    useDimension();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
      height: dimension.height,
      width: dimension.width / 2.2,
    },
    title: {
      fontSize: 50,
      color: 'white',
    },
  });

  return (
    <View style={styles.container}>
      <Maps />
    </View>
  );
}

export default mapScreen;
