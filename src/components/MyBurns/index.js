import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDimension} from '../Dimensions';
import {useTranslation} from '../../context/LanguageContext';
import {useDispatch, useSelector} from 'react-redux';
import {fetchBurns} from '../../API/ApiTest';
import {getBurns} from '../../redux/selectors';
import MyBurnsItem from './MyBurnsItem';

const MyBurns = () => {
  const {emptyMsg} = useTranslation();
  const {dimension, orientation, unlockOrientation, lockToPortrait} =
    useDimension();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      left: 16,
      top: 20,
    },
    emptyMsg: {
      color: '#FFFFFF',
      fontFamily: 'Bebas neue',
      fontSize: 22,
    },
  });

  console.log('E1 ');
  const listQr = async () => {
    try {
      let AScontent = await AsyncStorage.getItem('@QRcontent');
      const QRcontent = AScontent != null ? JSON.parse(AScontent) : [];
      console.log('E2 ');
      QRcontent.forEach(element => console.log(element));
      return QRcontent;
    } catch (e) {
      console.log(e);
    }
  };
  //const value = AsyncStorage.getItem('@QRcontent');

  const dispatch = useDispatch();
  const burns = listQr();

  console.log('E3 ');
  console.log('LISTE ' + JSON.stringify(listQr));

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBurns(dispatch, () => setLoading(false));
  }, []);

  const _renderItem = ({item}) => {
    <MyBurnsItem item={item} />;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emptyMsg}>{emptyMsg}</Text>
      <FlatList
        showsHorizontalScrollIndicator={false}
        vertical
        data={burns}
        renderItem={_renderItem}
      />
    </View>
  );
};

export default MyBurns;
