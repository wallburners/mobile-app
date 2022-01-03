import React from "react";
import{
    StyleSheet,
    Text,
    View,
    StatusBar,
    Image,
} from 'react-native';
import QRCode from "../../components/QRCode"
import Mire from "../../components/Mire";

function qrScreen({navigation}) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle = "light-content" />
        <View style={styles.test}>
          <QRCode navigation={navigation}/>
        </View>
        <Mire/>
      </View>
    );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'#121212'
  },
  rectangle:{
    position: 'absolute',
    top: 10,
    left: 20,

  },
  test:{
    bottom: 250
  }
});

export default qrScreen;