import React from "react";
import{
    StyleSheet,
    Text,
    View,
    StatusBar,
} from 'react-native';
import QRCode from "../../components/QRCode"
import LogoWallburners from "../../components/LogoWallburners";
import Compass from "../../components/Compass"

function qrScreen() {
    return (
      <View style={styles.container}>
        <StatusBar barStyle = "light-content" />
        <LogoWallburners/>
        <QRCode/>
      </View>
    );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'#121212'
  }
});

export default qrScreen;