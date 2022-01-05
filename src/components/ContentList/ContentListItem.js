import React, {useState} from 'react'
import {View, Text, Image, StyleSheet, TouchableOpacity,Dimensions} from 'react-native'
import Video  from 'react-native-video'
import {WebView} from 'react-native-webview'

const url = 'http://3.250.90.248/exclusive/0x0000000000000000000000000000000000000000000000000000000200000054/0x0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56/ladyk-peint.mp4'
const webViewBackgroundColor = '#121212';
const WINDOW_WIDTH = Dimensions.get('window').width;

const ContentListItem = ({item }) => {
    const [pause, setPause] = useState(true)
    return(
        <View style={styles.container}>
            <WebView
                source={{  html: '<head style="display: none;"> <meta style="display:none;" name="viewport" content="width=device-width"> </head> <body style="background-color:#121212; display:block; margin:0px"> <video style="object-fit: contain; position: absolute;top: 0px;right: 0px;bottom: 0px;left: 0px;max-height: 100%;max-width: 100%;margin: auto;" controls autoplay name="media"> <source src="http://3.250.90.248/exclusive/0x0000000000000000000000000000000000000000000000000000000200000054/0x0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56/ladyk-peint.mp4" type="video/mp4"> </video> </body>'}}
                style={{ marginTop: 20, marginBottom: 20, height: 250, width: WINDOW_WIDTH, backgroundColor: webViewBackgroundColor }}
            />
            <WebView
                source={{ uri: 'http://3.250.90.248/exclusive/0x0000000000000000000000000000000000000000000000000000000200000054/0x0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56/ladyk-peint.mp4' }}
                style={{ marginTop: 20, marginBottom: 20, height: 250, width: WINDOW_WIDTH }}
            />
        </View>
   );
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor:'#121212'
    },
    img:{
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
        color:"#FFFFFF"
    },
})

export default ContentListItem;