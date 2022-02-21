import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const MyBurnsItem = ({item}) => {
  if (item.expired) {
    return <></>;
  }
  return (
    <View style={styles.container}>
      <Image source={{uri: item.img}} style={styles.img} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
  },
  img: {
    resizeMode: 'contain',
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT / 3.5,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginLeft: 25,
    marginTop: 10,
  },
});

export default MyBurnsItem;
