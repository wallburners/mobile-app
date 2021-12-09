import React, {Component} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Image,
} from 'react-native';

function LogoWallburners(){
    return(
    <SafeAreaView >
        <Image
          style={styles.logo}
          source={require('../../img/wb-white-03x3.png')}
        />
    </SafeAreaView>
    )
  }

const styles = StyleSheet.create({

    container:{
        position: 'absolute',
        width: 425,
        height: 900,
        left: 0,
        top: 0,
        backgroundColor:'#121212',
    },
    logo:{
        position: 'absolute',
        width: 125,
        height: 30.36,
        left: 0,
        top: -15,
        backgroundColor:'#121212'
      },
});

export default LogoWallburners;