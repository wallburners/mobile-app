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
      width: dimension.width * 1.2,
      height: dimension.height / 1.5,
    },
    closeButon: {
      top: 30,
      margin: 10,
      padding: 8,
      color: 'white',
      alignSelf: 'flex-start',
      fontSize: 25,
      backgroundColor: 'red',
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
              style={{}}
              onPress={() => {
                onClose(true);
                lockToPortrait();
              }}>
              <Text style={styles.closeButon}>X</Text>
            </TouchableOpacity>
          </View>
          <ImageZoom
            cropWidth={
              orientation == 'PORTRAIT' ? dimension.width : dimension.width * 2
            }
            cropHeight={
              orientation == 'PORTRAIT'
                ? dimension.height * 3
                : dimension.height / 1.6
            }
            imageWidth={
              orientation == 'PORTRAIT' ? dimension.width : dimension.width
            }
            imageHeight={
              orientation == 'PORTRAIT'
                ? dimension.height * 4.3
                : dimension.height
            }>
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
    </SafeAreaView>
  );
};

export default Lightbox;
