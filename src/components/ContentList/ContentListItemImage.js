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
  const url = item.url.substr(27, 270);
  return (
    <View style={styles.container}>
      {showLightbox && (
        <Lightbox
          url={'http://3.250.90.248/' + url}
          onClose={() => setShowLightbox(false)}
        />
      )}
      <TouchableOpacity onPress={() => setShowLightbox(true)}>
        <ImageBackground
          source={{uri: 'http://3.250.90.248/' + url}}
          resizeMode="cover"
          blurRadius={10}>
          <Image
            source={{uri: 'http://3.250.90.248/' + url}}
            style={styles.img}
          />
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
    position: 'absolute',
    width: WINDOW_WIDTH,
    height: 250,
    left: 0,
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
