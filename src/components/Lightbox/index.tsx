import React, {useEffect} from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Orientation from 'react-native-orientation-locker';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const Lightbox = ({url, onClose}) => {
  useEffect(() => {
    Orientation.unlockAllOrientations();
    return () => Orientation.lockToPortrait();
  }, []);

  return (
    <Modal visible transparent style={{backgroundColor: '#121212'}}>
      <View style={{flex: 1, backgroundColor: '#121212'}}>
        <TouchableOpacity
          onPress={() => {
            onClose(true);
          }}>
          <Text style={styles.closeButon}>X</Text>
        </TouchableOpacity>
        <Image source={{uri: url}} style={styles.img} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  img: {
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT / 3.5,
    top: WINDOW_HEIGHT / 4,
    transform: [{rotate: '90deg'}],
  },
  closeButon: {
    top: 25,
    color: 'white',
    padding: 8,
    textAlign: 'center',
    margin: 10,
    alignSelf: 'flex-start',
    fontSize: 25,
  },
});

export default Lightbox;
