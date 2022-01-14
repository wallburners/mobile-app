import React, {useEffect, useState} from 'react';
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
import Orientation, {
  OrientationLocker,
  PORTRAIT,
  LANDSCAPE,
} from 'react-native-orientation-locker';
import {useOrientation} from './useOrientation';
import ImageZoom from 'react-native-image-pan-zoom';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const Lightbox = ({url, onClose}) => {
  useEffect(() => {
    Orientation.unlockAllOrientations();
  }, []);
  const orientation = useOrientation();

  return (
    <Modal
      visible
      transparent
      supportedOrientations={['portrait', 'landscape-right']}>
      <View style={{flex: 1, backgroundColor: '#121212'}}>
        <TouchableOpacity
          onPress={() => {
            onClose(true);
            Orientation.lockToPortrait();
          }}>
          <Text style={styles.closeButon}>X</Text>
        </TouchableOpacity>
        <ImageZoom
          cropWidth={WINDOW_WIDTH}
          cropHeight={WINDOW_HEIGHT}
          imageWidth={orientation == 'PORTRAIT' ? -200 : -100}
          imageHeight={orientation == 'PORTRAIT' ? 800 : 500}>
          <Image
            source={{uri: url}}
            style={
              orientation == 'PORTRAIT'
                ? styles.imgPortrait
                : styles.imgLandscape
            }
          />
        </ImageZoom>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  imgPortrait: {
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT / 3.5,
    top: WINDOW_HEIGHT / 5,
  },
  imgLandscape: {
    resizeMode: 'stretch',
    width: WINDOW_WIDTH / 1.1,
    height: WINDOW_HEIGHT / 1.1,
    top: 0,
    left: 50,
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
