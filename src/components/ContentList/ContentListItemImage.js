import React from 'react'
import {View, Text, Image, StyleSheet, TouchableOpacity,Dimensions} from 'react-native'
import Lightbox from 'react-native-lightbox-v2';
import {WebView} from 'react-native-webview'


const WINDOW_WIDTH = Dimensions.get('window').width;

const ContentListItemImage = ({item}) => {
    return(
        <View style={styles.container}>
            <Lightbox
                doubleTapZoomToCenter={true}
                springConfig={{tension: 15, friction: 7}}
                renderHeader={close => (
                <TouchableOpacity onPress={close}>
                    <Text style={styles.closeButton}>X</Text>
                </TouchableOpacity>
                )}>
            <Image 
                source={{ uri : 'http://int.wallburners.art/exclusive/0x0000000000000000000000000000000000000000000000000000000200000054/0x0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56/ladyk-v0-full.jpg' }}
                style={styles.img} />
            </Lightbox>
        </View>
   );
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        height: WINDOW_WIDTH*2,
        flexDirection: 'column',
        backgroundColor:'#121212',
    },
    img:{
        position: 'absolute',
        width: WINDOW_WIDTH,
        height: 250,
        left: 0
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
        fontSize: 25
      },
})

export default ContentListItemImage;