import React from 'react'
import {View, Text, Image, StyleSheet, TouchableOpacity,Dimensions} from 'react-native'


const WINDOW_WIDTH = Dimensions.get('window').width;

const BurnListItemImage = ({item }) => {
    return(
        <View style={styles.container}>      
            <Image source={{ uri : item.url }} style={styles.img} />
        </View>
   );
};

const styles = StyleSheet.create({

    container: {
        flexDirection: 'row',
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
},
})

export default BurnListItemImage;