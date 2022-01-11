import React, {Component, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Button,
  Dimensions,
  Image
} from 'react-native';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

function Mire() {

  return(
    <SafeAreaView>
        <Image
          style={styles.rectangleHG}
          source={require("../../img/Rectangle_593.png")}
        />
        <Image
          style={styles.rectangleHD}
          source={require("../../img/Rectangle_594.png")}
        />
        <Image
          style={styles.rectangleBD}
          source={require("../../img/Rectangle_595.png")}
        />
        <Image
          style={styles.rectangleBG}
          source={require("../../img/Rectangle_596.png")}
        />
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
  rectangleHG:{
    position: 'absolute',
    top: -550,
    left: -150,
  },
  rectangleHD:{
    position: 'absolute',
    top: -550,
    left: 115,
  },
  rectangleBD:{
    position: 'absolute',
    top: -345,
    left: 115,
  },
  rectangleBG:{
    position: 'absolute',
    top: -345,
    left: -150,
  },
});

export default Mire;