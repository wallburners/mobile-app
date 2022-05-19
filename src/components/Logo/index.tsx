import React, {Component} from 'react';
import {SafeAreaView, StyleSheet, Image} from 'react-native';

function Logo() {
  return (
    <SafeAreaView>
      <Image
        style={styles.logo}
        source={require('../../img/wb-white-03x3.png')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logo: {
    width: 125,
    height: 30.36,
    backgroundColor: '#121212',
  },
});

export default Logo;
