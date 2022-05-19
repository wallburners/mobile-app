import React, {Component} from 'react';
import {SafeAreaView, StyleSheet, Image} from 'react-native';
import Config from '../../utils/Config';
import {theme} from '../../utils/theme';

function Logo() {
  return (
    <SafeAreaView>
    { Config.brand === 'wallburners' && (
      <Image
        style={styles.logo}
        source={require(`../../img/wallburners-logo.png`)}
      />
    )}
    { Config.brand === 'personalnft' && (
      <Image
        style={styles.logo}
        source={require(`../../img/personalnft-logo.png`)}
      />
    )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logo: {
    backgroundColor: theme.backgroundColor,
  },
});

export default Logo;
