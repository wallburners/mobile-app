import React from 'react'
import {View, Text, Image, StyleSheet, TouchableOpacity,Dimensions} from 'react-native'
import Lightbox from 'react-native-lightbox';
import {WebView} from 'react-native-webview'


const WINDOW_WIDTH = Dimensions.get('window').width;

const BurnListItemImage = ({item}) => {
    return(
        <View style={styles.container}>
            <Lightbox
                springConfig={{tension: 15, friction: 7}}
                renderHeader={close => (
                <TouchableOpacity onPress={close}>
                    <Text style={styles.closeButton}>X</Text>
                </TouchableOpacity>
                )}>
            <Image 
                source={{ uri : 'http://3.250.90.248/exclusive/0x0000000000000000000000000000000000000000000000000000000200000054/0x048b3b1f2d788b04570cc22f30432b4ffc8833f6c25c89f02de66f1e4aa2a9583ee2975ebefa770fe8649870b029b72ae7192fa8c380eac09aa413676510109ba9/ladyk-v0-full.jpg' }}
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

export default BurnListItemImage;