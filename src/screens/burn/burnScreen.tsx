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
  Platform,
} from 'react-native';
import Lightbox from 'react-native-lightbox';
import BurnsListScreen from '../../components/BurnsList';
import { useTranslation } from '../../context/LanguageContext';
import { AirPlayButton } from 'react-native-airplay-btn';

const WINDOW_WIDTH = Dimensions.get('window').width;
const BASE_PADDING = 10;


function burnScreen({ navigation, route }) {
  const { pubKey, signednonce, burnId }  = route.params;  
  const { exclusiveContent, artworkLocation } = useTranslation();

  return (
    <View style={{backgroundColor: '#121212', flex:1}}>
        <StatusBar barStyle = "light-content" />
        <View style={styles.container}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>LOREM IPSUM DOLOR SIT</Text>
          </View>
          <TouchableOpacity style={styles.burnSection}>
            <Text style={styles.texteSectionScreen}>BURN</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contenuSection} onPress={() => {navigation.navigate('ExclusiveContent', {  pubKey : pubKey, signednonce : signednonce, burnId : burnId })}}>
            <Text style={styles.texteSection}>{exclusiveContent}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.emplacementSection} onPress={() => {navigation.navigate('Map')}}>
            <Text style={styles.texteSection}>{artworkLocation}</Text>
          </TouchableOpacity>
        <Lightbox
          springConfig={{tension: 15, friction: 7}}
          renderHeader={close => (
            <TouchableOpacity onPress={close}>
              <Text style={styles.closeButton}>X</Text>
            </TouchableOpacity>
        )}>
        <Image
          style={styles.img}
          source={{uri: "http://int.wallburners.art/exclusive/0x0000000000000000000000000000000000000000000000000000000200000054/0x0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56/ladyk-v0-full.jpg"}}
        />
        </Lightbox>
        <View style={styles.burns}>
          <BurnsListScreen pubKey={pubKey} signednonce={signednonce} burnId={burnId}/>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

container:{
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
    top: 400,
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
  closeButton: {
    top: 25,
    color: 'white',
    borderWidth: 1,
    padding: 8,
    textAlign: 'center',
    margin: 10,
    alignSelf: 'flex-start',
    fontSize: 25
  },

});

export default burnScreen;