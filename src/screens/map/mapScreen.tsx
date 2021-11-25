import React, {Component, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet, 
  Button,
} from 'react-native';

import Compass from '../../components/Compass';


function mapScreen() {
  return (
    <View style={styles.container}>
      <Compass/>
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'black',
  },
  title:{
    fontSize: 50,
    color:'white',
  },

});

export default mapScreen;