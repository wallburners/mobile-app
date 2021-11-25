import React from 'react'
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native'


const BurnListItem = ({item }) => {
    return(
        <View style={styles.container}>
            <Text style={styles.title}>{item.name}</Text>
        </View>
   );
};

const styles = StyleSheet.create({

    container: {
        flexDirection: 'row',
        backgroundColor: 'white',
    },

image: {
    width: 100,
    height: 100,
},
title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginLeft: 25,
    marginTop: 10,
},
})

export default BurnListItem