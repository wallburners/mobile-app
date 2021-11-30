import React, {useEffect} from 'react'
import {View, Text, StyleSheet, FlatList} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { fetchBurns } from '../../API/ApiTest';

import BurnListItem from './BurnListItem'
import { getBurns } from '../../redux/selectors';

const BurnsListScreen = () => {
    const dispatch = useDispatch();
    const burns = useSelector(getBurns);
    
    useEffect(() => {
        fetchBurns(dispatch);
    }, []);

    return (
        <View style={styles.container}>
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
})

export default BurnsListScreen