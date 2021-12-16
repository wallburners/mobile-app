import React, {Component, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet, 
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Lightbox from 'react-native-lightbox';
import BurnsListScreen from '../../components/BurnsList';
import { useTranslation } from '../../context/LanguageContext';

const WINDOW_WIDTH = Dimensions.get('window').width;

function burnScreen({ navigation }) {
  
  const { exclusiveContent, artworkLocation } = useTranslation();

  return (
    <ScrollView style={{backgroundColor: '#121212'}}>
        <StatusBar barStyle = "light-content" />
        <View style={styles.container}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>LOREM IPSUM DOLOR SIT</Text>
          </View>
          <TouchableOpacity style={styles.burnSection}>
            <Text style={styles.texteSectionScreen}>BURN</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contenuSection} onPress={() => {navigation.navigate('ExclusiveContent')}}>
            <Text style={styles.texteSection}>{exclusiveContent}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.emplacementSection} onPress={() => {navigation.navigate('QR')}}>
            <Text style={styles.texteSection}>{artworkLocation}</Text>
          </TouchableOpacity>
        <Lightbox>
        <Image
          style={styles.img}
          source={require('../../img/PARIS-SUNDAY.png')}
        />
        </Lightbox>
        <View style={styles.burns}>
          <BurnsListScreen/>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

container:{
  flex: 1,
  backgroundColor:'#121212',
},
  titleContainer:{
    position: 'absolute',
    top: 25,
    backgroundColor:'#121212',
  },
  burns:{
    position: 'absolute',
    width: 400,
    height: 500,
    left: 0,
    top: 300,
  },
  burnSection:{
    position: 'absolute',
    width: 150,
    height: 50,
    left: 24,
    top: 125,
  },
  contenuSection:{
    position: 'absolute',
    width: 175,
    height: 50,
    left: 75,
    top: 125,
    fontSize: 50
  },
  emplacementSection:{
    position: 'absolute',
    width: 250,
    height: 50,
    left: 215,
    top: 125,
    fontSize: 50
  },
  title:{
    position: 'absolute',
    width: 132,
    height: 64,
    left: 24,
    top: 0,
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: 32,
    lineHeight: 32,
    fontFamily: 'Bebas neue',
    color:'#FFFFFF',
  },
  img:{
    position: 'absolute',
    width: WINDOW_WIDTH,
    height: 250,
    left: 0,
    top: 175,
  },
  texteSection:{
    color: '#FFFFFF',
    fontSize: 22,
    fontFamily: 'Bebas neue',
  },
  texteSectionScreen:{
    color: '#FF8A00',
    fontSize: 22,
    fontFamily: 'Bebas neue',
    textDecorationLine: 'underline',
  },

});

export default burnScreen;