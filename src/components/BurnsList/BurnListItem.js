import React, {useState} from 'react'
import {View, Text, Image, StyleSheet, TouchableOpacity,Dimensions} from 'react-native'
import Video  from 'react-native-video'


const WINDOW_WIDTH = Dimensions.get('window').width;

const BurnListItem = ({item }) => {
    const [pause, setPause] = useState(true)
    return(
        <View style={styles.container}>
        <TouchableOpacity onPress={() => setPause(!pause)}>
          <Video 
            style={{width: WINDOW_WIDTH, height: 200, marginTop: 15, marginBottom: 15}}
            paused={pause}
            repeat={true}
            source={{uri: "https://static.videezy.com/system/resources/previews/000/000/248/original/http-bing.mp4" }}
          />
        </TouchableOpacity> 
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

export default BurnListItem;