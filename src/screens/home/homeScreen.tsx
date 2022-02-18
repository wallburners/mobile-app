import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  TouchableOpacity,
  Button,
  NativeModules,
} from 'react-native';
import {useTranslation} from '../../context/LanguageContext';
import MyBurns from '../../components/MyBurns';
import {burnHost,fetchContents,decrypt} from '../../API/ApiTest';

function testBurnHost() {
  burnHost('Please sign this unique string to prove you own this burn and validate its transfer 5tR5H9fHKq0tGXpQvfZoq7kIHOlRlYudGIO9UcZmz+df3ywZFMb4JKL90kvJk6gX7qRyQ1XtAmp7lqbengPJo4l21dPNFq53pN8kIz+tcZpk+H7TQn/PYZN4W0MueppF-0x236f870e2dd1fbbe7879e6f926422af6024da3182d3f892e43738bcc3998c788182f10d43f0492dc678b80ce5c82b46247e6e4887d33099f995fc265d4e1b1ae1c', '0x0000000000000000000000000000000000000000000000000000000200000009');
}

function testgetHostToken() {
  console.log(NativeModules.KeyVault);
  NativeModules.KeyVault.getHostToken(console.log);
}

function homeScreen({navigation}) {
  const {myBurns} = useTranslation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.subtitleContainer}>
        <Text style={styles.subtitle}>{myBurns}</Text>
        <Button title='BURNHOST' onPress={testBurnHost} />
        <Button title='FETCH' onPress={fetchContents} />
        <Button title='DECRYPT' onPress={decrypt} />
        <Button title='GETHOSTTOKEN' onPress={testgetHostToken} />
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
