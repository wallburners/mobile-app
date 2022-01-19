import React, {useEffect} from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import ImageZoom from 'react-native-image-pan-zoom';

import {useDimension} from '../Dimensions';

const Lightbox = ({url, onClose}) => {
  const {dimension, orientation, unlockOrientation, lockToPortrait} =
    useDimension();

  useEffect(() => {
    console.log(dimension, orientation);
  }, [dimension]);

  useEffect(() => {
    unlockOrientation();
  }, []);

  const styles = StyleSheet.create({
    imgPortrait: {
      resizeMode: 'contain',
      width: dimension.width / 2,
      height: dimension.height * 2,
      top: dimension.height / 1.8,
    },
    imgLandscape: {
      resizeMode: 'contain',
      width: dimension.width / 1.1,
      height: dimension.height / 1.5,
    },
    closeButon: {
      top: 30,
      padding: 8,
      textAlign: 'center',
      margin: 10,
      color: 'white',
      alignSelf: 'flex-start',
      fontSize: 25,
      backgroundColor: '#121212',
    },
  });

  return (
    <SafeAreaView>
      <Modal
        visible
        transparent
        supportedOrientations={['portrait', 'landscape-right']}>
        <View style={{flex: 1, backgroundColor: '#121212'}}>
          <View>
            <TouchableOpacity
              onPress={() => {
                onClose(true);
                lockToPortrait();
              }}>
              <Text style={styles.closeButon}>X</Text>
            </TouchableOpacity>
          </View>
          <ImageZoom
            cropWidth={
              orientation == 'LANDSCAPE-LEFT'
                ? dimension.width * 4
                : dimension.width
            }
            cropHeight={
              orientation == 'LANDSCAPE-LEFT'
                ? dimension.height / 1.6
                : dimension.height * 3
            }
            imageWidth={
              orientation == 'LANDSCAPE-LEFT'
                ? dimension.width * 2.83
                : dimension.width
            }
            imageHeight={
              orientation == 'LANDSCAPE-LEFT'
                ? dimension.height
                : dimension.height * 4.3
            }>
            <Image
              source={{uri: url}}
              style={
                orientation == 'LANDSCAPE-LEFT'
                  ? styles.imgLandscape
                  : styles.imgPortrait
              }
            />
          </ImageZoom>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Lightbox;
