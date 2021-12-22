import React from 'react'
import {View, Text, Image, StyleSheet, TouchableOpacity,Dimensions} from 'react-native'
import Lightbox from 'react-native-lightbox';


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
                //source={{ uri : item.url }}
                source={require('../../img/PARIS-SUNDAY.png')}
                style={styles.img} />
            </Lightbox>
            <Text style={styles.title}>{item.url}</Text>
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