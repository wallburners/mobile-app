import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const BurnListItem = ({item}) => {
  const url = item.url.substr(27, 270);
  return (
    <View style={styles.container}>
      <Image source={{uri: 'http://3.250.90.248/' + url}} style={styles.img} />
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

export default BurnListItem;
