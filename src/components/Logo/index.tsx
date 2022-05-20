import React, {Component} from 'react';
import {SafeAreaView, StyleSheet, Image} from 'react-native';
import {theme} from '../../utils/theme';

function Logo() {
  return (
    <SafeAreaView>
      <Image
        style={styles.logo}
        source={require(`../../img/logo.png`)}
      />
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
