import {Image} from 'react-native';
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
import burnScreen from './screens/burn/burnScreen';
import exclusiveContentScreen from './screens/exclusiveContent/exclusiveContentScreen';
import mapScreen from './screens/map/mapScreen';
import qrScreen from './screens/qr/qrScreen';
import homeScreen from './screens/home/homeScreen';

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
            initialRouteName="Home"
            screenOptions={{headerShown: true}}>
            <Stack.Screen
              name="Home"
              component={homeScreen}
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
              component={burnScreen}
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
              component={exclusiveContentScreen}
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
              component={mapScreen}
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
              component={qrScreen}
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
