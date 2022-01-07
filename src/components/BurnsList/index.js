import React, {useEffect, useState} from 'react'
import {View, Text, StyleSheet, FlatList, Image, Dimensions, ActivityIndicator, ScrollView } from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { fetchBurns } from '../../API/ApiTest';
import { getBurns } from '../../redux/selectors';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const BurnsListScreen = () => {
    const [loading, setLoading] = useState(true);
    
    const dispatch = useDispatch();
    const burns = useSelector(getBurns);

    
    useEffect(() => {
        fetchBurns(dispatch, () => setLoading(false));
    }, []);


    return (
        <View style={{flex: 1}} >
        { loading ? (
            <ActivityIndicator style={styles.activityIndicator} size='large' color='#FFFFFF' />
            ) : (
        <View style={styles.container} >

            <Image 
                source={{ uri : "http://3.250.90.248/img/edition/3.jpg" }}
                style={styles.img} />
            <Image 
                source={{ uri : "http://3.250.90.248/img/edition/3-ladyk-arrow.jpg" }}
                style={styles.thumb} />
            <Text style={styles.name}>{burns.name}</Text>
            <Image 
                source={require("../../img/Vector.png")}
                style={styles.logoGroup} />
            <Text style={styles.group}>Rare</Text>
            <Text style={styles.description}>{burns.description}</Text>

        </View>
            )}
        </View>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    nameContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'right',
    },
    descriptionContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'right',
    },
    name:{
        position:'absolute',
        fontSize: 30,
        color:'#FFFFFF',
        top: WINDOW_HEIGHT/3.3,
        left: WINDOW_WIDTH/3.7,
        fontFamily: 'Bebas neue'
    },
    group:{
        position:'absolute',
        fontSize: 20,
        color:'#FF8A00',
        top: WINDOW_HEIGHT/2.85,
        left: WINDOW_WIDTH/2.9,
    },
    logoGroup:{
        resizeMode: 'stretch',
        position: 'absolute',
        width: WINDOW_WIDTH/25,
        height: WINDOW_HEIGHT/40,
        left: WINDOW_WIDTH/3.6,
        top: WINDOW_WIDTH/1.33,
      },
    description:{
        position:'absolute',
        fontSize: 20,
        color:'#FFFFFF',
        top: WINDOW_HEIGHT/2.6,
        left: WINDOW_WIDTH/3.7,
        width: WINDOW_WIDTH/1.5
    },
    img:{
        resizeMode: 'cover',
        position: 'absolute',
        width: WINDOW_WIDTH,
        height: WINDOW_HEIGHT/3.5,
        left: 0,
        top: 0
      },
      thumb:{
        borderRadius: 50,
        position: 'absolute',
        width: WINDOW_WIDTH/6.8,
        height: WINDOW_HEIGHT/14.8,
        left: WINDOW_WIDTH/15,
        top: WINDOW_WIDTH/1.5
      },
      activityIndicator:{
        marginTop: WINDOW_HEIGHT/4,
    },
})

export default BurnsListScreen