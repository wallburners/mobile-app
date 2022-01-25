import React, {Component, useState, useEffect} from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {fetchBurns} from '../../API/ApiTest';
import {getBurns} from '../../redux/selectors';
import MapView, {Marker} from 'react-native-maps';

function Maps() {
  const burns = useSelector(getBurns);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchBurns(dispatch);
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        style={{
          ...StyleSheet.absoluteFillObject,
        }}
        initialRegion={{
          latitude: burns.lat,
          longitude: burns.long,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}>
        <Marker
          coordinate={{latitude: burns.lat, longitude: burns.long}}
          image={require('../../img/Subtract.png')} //PARIS-SUNDAY.png
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 400,
    width: 420,
  },
  title: {
    fontSize: 50,
    color: 'white',
  },
});

export default Maps;
