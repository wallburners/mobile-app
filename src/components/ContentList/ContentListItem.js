import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
} from 'react-native';
import {WebView} from 'react-native-webview';

const webViewBackgroundColor = '#121212';
const WINDOW_WIDTH = Dimensions.get('window').width;

const ContentListItem = ({item}) => {
  console.log(item.url);
  const url = item.url.substr(27, 270);

  return (
    <View style={styles.container}>
      {item.type == 'video' ? (
        <WebView
          source={{
            html:
              '<head style="display: none;"> <meta style="display:none;" name="viewport" content="width=device-width"> </head> <body style="background-color:#121212; display:block; margin:0px"> <video style="object-fit: contain; position: absolute;top: 0px;right: 0px;bottom: 0px;left: 0px;max-height: 100%;max-width: 100%;margin: auto;" controls name="media"> <source src="' +
              item.url +
              '#t=0.1" type="video/mp4"> </video> </body>',
          }}
          style={{
            marginTop: 20,
            marginBottom: 20,
            height: 250,
            width: WINDOW_WIDTH,
            backgroundColor: webViewBackgroundColor,
          }}
        />
      ) : (
        <TouchableOpacity onPress={() => setShowLightbox(true)}>
          <ImageBackground
            source={{uri: item.url}}
            resizeMode="cover"
            blurRadius={10}>
            <Image source={{uri: item.url}} style={styles.img} />
          </ImageBackground>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#121212',
  },
  img: {
    position: 'absolute',
    width: WINDOW_WIDTH,
    height: 250,
    left: 0,
    top: 175,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginLeft: 25,
    marginTop: 10,
    color: '#FFFFFF',
  },
});

export default ContentListItem;
