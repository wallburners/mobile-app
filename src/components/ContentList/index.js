import React, {useEffect} from 'react'
import {
        View,
        Text,
        StyleSheet,
        FlatList,
        } from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { fetchContents } from '../../API/ApiTest';
import ContentListItem from './ContentListItem'
import ContentListItemImage from './ContentListItemImage'
import { getContents } from '../../redux/selectors';

const ContentListScreen = ({ pubKey, signednonce, burnId }) => {
    const dispatch = useDispatch();
    const contents = useSelector(getContents);
    
    useEffect(() => {
        fetchContents(dispatch, pubKey, signednonce, burnId);
    }, []);

    const _renderItem = ({item}) => {
        if(item.type == 'video'){
            return <ContentListItem item={item} />;
        }
        else{
            return <ContentListItemImage item={item} />;
        }
    };

    return (
        <View style={styles.container}>
            <FlatList
                showsHorizontalScrollIndicator={false}
                vertical
                data={contents}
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

export default ContentListScreen;