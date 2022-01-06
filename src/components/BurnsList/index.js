import React, {useEffect} from 'react'
import {View, Text, StyleSheet, FlatList, Image, Dimensions} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { fetchBurns } from '../../API/ApiTest';
import BurnListItem from './BurnListItem'
import { getBurns } from '../../redux/selectors';

const WINDOW_WIDTH = Dimensions.get('window').width;

const BurnsListScreen = () => {
    const dispatch = useDispatch();
    const burns = useSelector(getBurns);
    
    useEffect(() => {
        fetchBurns(dispatch);
    }, []);

    return (
        <View style={styles.container}>
            <Image 
                source={{ uri : "http://3.250.90.248/img/edition/3.jpg" }}
                style={styles.img} />
            <Text style={styles.name}>{burns.name}</Text>
            <Text style={styles.description}>{burns.description}</Text>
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
        fontSize: 30,
        color:'#FFFFFF'
    },
    description:{
        fontSize: 20,
        color:'#FFFFFF', 
    },
    img:{
        position: 'absolute',
        width: WINDOW_WIDTH,
        height: 250,
        left: 0,
        top: -225
      },
})

export default BurnsListScreen