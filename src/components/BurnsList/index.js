import React, {useEffect} from 'react'
import {View, Text, StyleSheet, FlatList} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { fetchBurns } from '../../API/ApiTest';

import BurnListItem from './BurnListItem'
import { getBurns } from '../../redux/selectors';

const BurnsListScreen = ({ pubKey, QRdata }) => {
    const dispatch = useDispatch();
    const burns = useSelector(getBurns);

    
    useEffect(() => {
        fetchBurns(dispatch, pubKey, QRdata);
    }, []);

    const _renderItem = ({item}) => {
        if(item.type == 'video'){
            return <BurnListItem item={item} />;
        }
        else{
            return <BurnListItem item={item} />;
        }
};

    return (
        <View style={styles.container}>
            <FlatList
                showsHorizontalScrollIndicator={false}
                vertical
                data={burns}
                renderItem={_renderItem}
            />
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
        color:'#FFFFFF',
        fontFamily: 'Bebas neue'
    },
    description:{
        fontSize: 20,
        color:'#FFFFFF',
    },
})

export default BurnsListScreen