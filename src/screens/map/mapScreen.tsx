import React, {Component, useState, useEffect} from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import Maps from '../../components/Maps';

function mapScreen() {
  return (
    <View style={styles.container}>
      <Maps />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 400,
    width: 420,
  },
  title: {
    fontSize: 50,
    color: 'white',
  },
});

export default mapScreen;
