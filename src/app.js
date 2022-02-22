import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, {Component, useEffect} from 'react';
import {SafeAreaView} from 'react-native';
import Orientation from 'react-native-orientation-locker';
import {Provider} from 'react-redux';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import ButonMore from './components/ButtonMore';
import LogoWallburners from './components/LogoWallburners';
import store from './redux/store';
import BurnScreen from './screens/burn/BurnScreen';
import ExclusiveContentScreen from './screens/exclusiveContent/ExclusiveContentScreen';
import MapScreen from './screens/map/MapScreen';
import QRScreen from './screens/qr/QRScreen';
import HomeScreen from './screens/home/HomeScreen';

const Stack = createNativeStackNavigator();
const Tab = createMaterialTopTabNavigator();

export default function app({navigation}) {
  useEffect(() => {
    Orientation.lockToPortrait();
  }, []);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#121212'}}>
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Burn"
            screenOptions={{headerShown: true}}>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{
                headerTitle: ' ',
                headerBackTitleVisible: false,
                headerTintColor: '#FFFFFF',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerTitle: () => <LogoWallburners />,
              }}
            />
            <Stack.Screen
              name="Burn"
              component={BurnScreen}
              options={{
                headerTitle: ' ',
                headerBackTitleVisible: false,
                headerTintColor: '#FFFFFF',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerRight: () => <ButonMore navigation={navigation} />,
                headerTitle: () => <LogoWallburners />,
              }}
            />
            <Stack.Screen
              name="ExclusiveContent"
              component={ExclusiveContentScreen}
              options={{
                headerTitle: ' ',
                headerBackTitleVisible: false,
                headerTintColor: '#FFFFFF',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerRight: () => <ButonMore navigation={navigation} />,
                headerTitle: () => <LogoWallburners />,
              }}
            />
            <Stack.Screen
              name="Map"
              component={MapScreen}
              options={{
                headerTitle: ' ',
                headerBackTitleVisible: false,
                headerTintColor: '#FFFFFF',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerRight: () => <ButonMore navigation={navigation} />,
                headerTitle: () => <LogoWallburners />,
              }}
            />
            <Stack.Screen
              name="QR"
              component={QRScreen}
              options={{
                headerTitle: ' ',
                headerBackTitleVisible: false,
                headerTintColor: '#FFFFFF',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerTitle: () => <LogoWallburners />,
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaView>
  );
}
