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
      top: dimension.height * 1.1,
    },
    imgLandscape: {
      resizeMode: 'contain',
      width: dimension.width / 1.1,
      height: dimension.height / 1.5,
      top: -120,
    },
    closeButonPortrait: {
      flex: 2,
      top: 50,
      left: 15,
      textAlign: 'center',
      color: 'white',
      alignSelf: 'flex-start',
      fontSize: 25,
      backgroundColor: '#121212',
    },
    closeButonLandscape: {
      flex: 2,
      top: 20,
      left: 25,
      textAlign: 'center',
      color: 'white',
      alignSelf: 'flex-start',
      fontSize: 25,
      backgroundColor: '#121212',
    },
  });

  return (
    <SafeAreaView style={{flex: 1}}>
      <Modal
        visible
        transparent
        supportedOrientations={['portrait', 'landscape-right']}>
        <View style={{flex: 1, backgroundColor: '#121212'}}>
          <View style={{flex: 1}}>
            <TouchableOpacity
              style={{
                height: 100,
                width: 75,
                position: 'absolute',
              }}
              onPress={() => {
                onClose(true);
                lockToPortrait();
              }}>
              <Text
                style={
                  orientation == 'LANDSCAPE-LEFT'
                    ? styles.closeButonLandscape
                    : styles.closeButonPortrait
                }>
                X
              </Text>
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
                ? dimension.height
                : dimension.height * 2
            }
            imageWidth={
              orientation == 'LANDSCAPE-LEFT'
                ? dimension.width * 2.75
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
