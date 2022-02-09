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
  SafeAreaView,
} from 'react-native';
import {useTranslation} from '../../context/LanguageContext';
import BurnsListScreen from '../../components/BurnsList';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

function burnScreen({navigation, route}) {
  const {pubKey, signednonce, burnId} = route.params;
  const {exclusiveContent, artworkLocation} = useTranslation();

  return (
    <SafeAreaView style={{backgroundColor: '#121212', flex: 1}}>
      <ScrollView>
        <StatusBar barStyle="light-content" />
        <View style={styles.container}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>LADYK ON WALL</Text>
          </View>
          <TouchableOpacity style={styles.burnSection}>
            <Text style={styles.texteSectionScreen}>BURN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.contenuSection}
            onPress={() => {
              navigation.navigate('ExclusiveContent', {
                pubKey: pubKey,
                signednonce: signednonce,
                burnId: burnId,
              });
            }}>
            <Text style={styles.texteSection}>{exclusiveContent}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.emplacementSection}
            onPress={() => {
              navigation.navigate('Map', {
                pubKey: pubKey,
                signednonce: signednonce,
                burnId: burnId,
              });
            }}>
            <Text style={styles.texteSection}>{artworkLocation}</Text>
          </TouchableOpacity>
          <View style={styles.burns}>
            <BurnsListScreen />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#121212',
    flex: 1,
  },
  titleContainer: {
    position: 'absolute',
    top: 25,
    backgroundColor: '#121212',
  },
  burns: {
    flex: 1,
    position: 'relative',
    width: WINDOW_WIDTH,
    height: 1250,
    left: 0,
    top: 170,
  },
  burnSection: {
    position: 'absolute',
    width: 150,
    height: 50,
    left: 24,
    top: 125,
  },
  contenuSection: {
    position: 'absolute',
    width: 175,
    height: 50,
    left: 75,
    top: 125,
    fontSize: 50,
  },
  emplacementSection: {
    position: 'absolute',
    width: 250,
    height: 50,
    left: 215,
    top: 125,
    fontSize: 50,
  },
  title: {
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
    color: '#FFFFFF',
  },
  img: {
    position: 'absolute',
    width: WINDOW_WIDTH,
    height: 250,
    left: 0,
    top: 175,
  },
  texteSection: {
    color: '#FFFFFF',
    fontSize: 22,
    fontFamily: 'Bebas neue',
  },
  texteSectionScreen: {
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
    fontSize: 25,
  },
});

export default burnScreen;
