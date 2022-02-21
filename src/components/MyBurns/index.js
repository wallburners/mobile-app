import React, {useEffect, useState} from 'react';
import {Button, FlatList, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {getBurns} from '../../redux/selectors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from '../../context/LanguageContext';
import MyBurnsItem from './MyBurnsItem';
import {fetchBurns, fetchMyBurns} from '../../API/ApiTest';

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
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
    fetchBurns(dispatch, () => setLoading(false));
  }, []);

  async function load() {
    try {
      let AScontent = await AsyncStorage.getItem('@QRcontent');
      const QRcontent = AScontent != null ? JSON.parse(AScontent) : [];
      QRcontent.forEach(element =>
        fetchMyBurns(
          dispatch,
          element.pubkey,
          element.signedNonce,
          element.burnId,
          () => setLoading(false),
        ),
      );
      //API CALL
      console.log(QRcontent.burnID);
    } catch (error) {
      console.error("Can't fetch burns from async storage", error);
    }
  }
  const burnsList = useSelector(getBurns);
  console.log('LISTE' + JSON.stringify(burnsList.editions));

  const _renderItem = ({item}) => {
    return <MyBurnsItem item={item} />;
  };

  return (
    <View style={styles.container}>
      {!burns?.length && <Text style={styles.emptyMsg}>{emptyMsg}</Text>}
      {burns && (
        <FlatList
          showsHorizontalScrollIndicator={false}
          vertical
          data={burnsList}
          renderItem={_renderItem}
        />
      )}
      <Button
        title="RESET"
        onPress={() => {
          AsyncStorage.clear();
        }}
      />
    </View>
  );
};

export default MyBurns;
