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
            <Text style={{color:'red', fontSize:50}}>{burns.name}</Text>
            <Text style={{color:'red', fontSize:25}}>{burns.description}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      },
    separator: {
        height: 1,
        backgroundColor: 'grey',
    }

})

export default BurnsListScreen