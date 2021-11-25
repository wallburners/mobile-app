import React, {Component, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet, 
  Button,
} from 'react-native';
import BurnsListScreen from '../../components/BurnsList';
import Compass from '../../components/Compass';


function homeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>WALLBURNERS</Text>
      <Button
        title='GO SCAN'
        onPress={() =>navigation.navigate('QR')}
      />
      <Button
        title='GO MAP'
        onPress={() =>navigation.navigate('Map')}
      />
      <BurnsListScreen/>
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

export default homeScreen;