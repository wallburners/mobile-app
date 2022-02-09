import React, {Component, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import Video from 'react-native-video';
import {useTranslation} from '../../context/LanguageContext';
import ContentListScreen from '../../components/ContentList';

function exclusiveContentScreen({route, navigation}) {
  const {pubKey, signednonce, burnId} = route.params;
  const {exclusiveContent, artworkLocation} = useTranslation();

  return (
    <View style={{backgroundColor: '#121212', flex: 1}}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>LADYK ON WALL</Text>
        </View>
        <TouchableOpacity
          style={styles.burnSection}
          onPress={() => {
            navigation.navigate('Burn', {
              pubKey: pubKey,
              signednonce: signednonce,
              burnId: burnId,
            });
          }}>
          <Text style={styles.texteSection}>BURN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.contenuSection}>
          <Text style={styles.texteSectionScreen}>{exclusiveContent}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.emplacementSection}
          onPress={() => {
            navigation.navigate('Map');
          }}>
          <Text style={styles.texteSection}>{artworkLocation}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.burns}>
        <ContentListScreen
          pubKey={pubKey}
          signednonce={signednonce}
          burnId={burnId}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  titleContainer: {
    position: 'absolute',
    top: 25,
    backgroundColor: '#121212',
  },
  burns: {
    position: 'absolute',
    top: 150,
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
  logo: {
    position: 'absolute',
    width: 100,
    height: 25.36,
    left: 24,
    top: 60,
  },
  img: {
    position: 'absolute',
    width: 415,
    height: 281.75,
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
});

export default exclusiveContentScreen;
