import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
} from 'react-native';
import Lightbox from '../Lightbox';
import {WebView} from 'react-native-webview';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const ContentListItemImage = ({item}) => {
  const [showLightbox, setShowLightbox] = useState(false);

  return (
    <View style={styles.container}>
      {showLightbox && (
        <Lightbox url={item.url} onClose={() => setShowLightbox(false)} />
      )}
      <TouchableOpacity onPress={() => setShowLightbox(true)}>
        <ImageBackground
          source={{uri: item.url}}
          resizeMode="cover"
          blurRadius={10}>
          <Image source={{uri: item.url}} style={styles.img} />
        </ImageBackground>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: WINDOW_WIDTH * 2,
    flexDirection: 'column',
    backgroundColor: '#121212',
  },
  img: {
    position: 'relative',
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT / 3.5,
  },
  title: {
    fontSize: 1,
    fontWeight: 'bold',
    marginLeft: 25,
    color: '#FFFFFF',
  },
  closeButton: {
    top: 25,
    color: 'white',
    borderWidth: 1,
    padding: 8,
    textAlign: 'center',
    margin: 10,
    alignSelf: 'flex-start',
    fontSize: 25,
  },
});

export default ContentListItemImage;
