import React, {Component, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet, 
  Button,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import BurnsListScreen from '../../components/BurnsList';
import LogoWallburners from "../../components/LogoWallburners";
import ButonMore from '../../components/ButonMore';

function homeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
        <StatusBar barStyle = "light-content" />
        <LogoWallburners/>
        <ButonMore/>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>LOREM IPSUM DOLOR SIT</Text>
        </View>
        <View style={styles.qrBtn}>
          <Button
            title='GO SCAN'
            onPress={() =>navigation.navigate('QR')}
          />
        </View>
        <View style={styles.mapBtn}> 
          <Button
            title='GO MAP'
            onPress={() =>navigation.navigate('Map')}
          />
        </View>
        <Image
          style={styles.img}
          source={require('../../img/PARIS-SUNDAY.png')}
        />
        <View style={styles.burns}>
          <BurnsListScreen/>
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container:{
    position: 'absolute',
    width: 425,
    height: 900,
    left: 0,
    top: 0,
    backgroundColor:'#121212',
  },
  titleContainer:{
    position: 'absolute',
    width: 132,
    height: 64,
    left: 24,
    top: 115,
    backgroundColor:'#121212',
  },
  burns:{
    position: 'absolute',
    width: 300,
    height: 164,
    left: 0,
    top: 575,
  },
  qrBtn:{
    position: 'absolute',
    width: 150,
    height: 50,
    left: 24,
    top: 207,
    fontSize: 50
  },
  mapBtn:{
    position: 'absolute',
    width: 150,
    height: 50,
    left: 150,
    top: 207,
    fontSize: 50
  },
  title:{
    position: 'absolute',
    width: 211,
    height: 88,
    left: 24,
    top: 0,
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: 30,
    lineHeight: 44,
    color:'#FFFFFF',
  },
  logo:{
    position: 'absolute',
    width: 100,
    height: 25.36,
    left: 24,
    top: 60,
  },
  img:{
    position: 'absolute',
    width: 450,
    height: 281.75,
    left: 0,
    top: 255,
  },

});

export default homeScreen;