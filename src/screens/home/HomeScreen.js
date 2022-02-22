import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  TouchableOpacity,
} from 'react-native';
import {useTranslation} from '../../context/LanguageContext';
import MyBurns from '../../components/MyBurns';

function HomeScreen({navigation}) {
  const {myBurns} = useTranslation();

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

export default HomeScreen;
