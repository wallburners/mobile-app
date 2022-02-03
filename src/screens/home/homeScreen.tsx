import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from '../../context/LanguageContext';
import MyBurns from '../../components/MyBurns';

function homeScreen({navigation}) {
  const {myBurns} = useTranslation();

  const value = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('@QRcontent');
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      console.log(e);
    }
  };
  //const value = AsyncStorage.getItem('@QRcontent');

  console.log('QR CONTENT ' + JSON.stringify(value()));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.subtitleContainer}>
        <Text style={styles.subtitle}>{myBurns}</Text>
        <MyBurns />
      </View>
      <View style={styles.logoContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('QR');
          }}>
          <Image
            style={styles.logo}
            source={require('../../img/Group_105.png')}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  subtitleContainer: {
    margin: 8,
    flex: 1,
    justifyContent: 'flex-start',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    resizeMode: 'contain',
    top: 50,
    width: 100,
  },
  subtitle: {
    color: '#FF8A00',
    fontFamily: 'Bebas neue',
    left: 16,
    fontSize: 20,
  },
});

export default homeScreen;
