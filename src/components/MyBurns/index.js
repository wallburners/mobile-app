import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View,} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from '../../context/LanguageContext';
import MyBurnsItem from './MyBurnsItem';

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

const MyBurns = () => {
  const {emptyMsg} = useTranslation();
  const [burns, setBurns] = useState();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      let AScontent = await AsyncStorage.getItem('@QRcontent');
      const QRcontent = AScontent != null ? JSON.parse(AScontent) : [];
      QRcontent.forEach(element => console.log(element));
      setBurns(QRcontent)
    } catch (error) {
      console.error("Can't fetch burns from async storage", error);
    }
  }

  const _renderItem = ({item}) => {
    <MyBurnsItem item={item} />;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emptyMsg}>{emptyMsg}</Text>
      {burns && <FlatList
          showsHorizontalScrollIndicator={false}
          vertical
          data={burns}
          renderItem={_renderItem}
      />}
    </View>
  );
};

export default MyBurns;
