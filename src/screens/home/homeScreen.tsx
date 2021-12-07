import React, {Component, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet, 
  Button,
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity
} from 'react-native';
import BurnsListScreen from '../../components/BurnsList';
import LogoWallburners from "../../components/LogoWallburners";
import ButonMore from '../../components/ButonMore';
import { useTranslation } from '../../context/LanguageContext';

function homeScreen({ navigation }) {

  const { exclusiveContent, artworkLocation } = useTranslation();

  return (
    <ScrollView style={styles.container}>
        <StatusBar barStyle = "light-content" />
        <LogoWallburners/>
        <ButonMore/>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>LOREM IPSUM DOLOR SIT</Text>
          </View>
          <TouchableOpacity style={styles.burnSection} >
            <Text style={styles.texteSection}>BURN</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contenuSection}>
            <Text style={styles.texteSection}>{exclusiveContent}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.emplacementSection}>
            <Text style={styles.texteSection}>{artworkLocation}</Text>
          </TouchableOpacity>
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
  burnSection:{
    position: 'absolute',
    width: 150,
    height: 50,
    left: 10,
    top: 215,
  },
  contenuSection:{
    position: 'absolute',
    width: 175,
    height: 50,
    left: 70,
    top: 215,
    fontSize: 50
  },
  emplacementSection:{
    position: 'absolute',
    width: 250,
    height: 50,
    left: 250,
    top: 215,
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
    width: 415,
    height: 281.75,
    left: 0,
    top: 255,
  },
  texteSection:{
    color: '#FFFFFF',
    fontSize: 18,
  },

});

export default homeScreen;