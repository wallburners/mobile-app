import React, {Component, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Provider} from 'react-redux';
import burnScreen from './screens/burn/burnScreen';
import qrScreen from './screens/qr/qrScreen';
import store from './redux/store';
import mapScreen from './screens/map/mapScreen';
import LogoWallburners from './components/LogoWallburners';
import ButonMore from './components/ButtonMore';
import exclusiveContentScreen from './screens/exclusiveContent/exclusiveContentScreen';
import {
  OrientationLocker,
  PORTRAIT,
  LANDSCAPE,
} from 'react-native-orientation-locker';
import {SafeAreaView} from 'react-native';

const Stack = createNativeStackNavigator();

export default function app({navigation}) {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#121212'}}>
      <OrientationLocker
        orientation={PORTRAIT}
        onChange={orientation => console.log('onChange', orientation)}
        onDeviceChange={orientation =>
          console.log('onDeviceChange', orientation)
        }
      />
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="QR"
            screenOptions={{headerShown: true}}>
            <Stack.Screen
              name="Burn"
              component={burnScreen}
              options={{
                headerTitle: ' ',
                headerStyle: {
                  backgroundColor: '#121212',
                },

                headerRight: () => <ButonMore navigation={navigation} />,
                headerLeft: () => <LogoWallburners />,
              }}
            />
            <Stack.Screen
              name="ExclusiveContent"
              component={exclusiveContentScreen}
              options={{
                headerTitle: ' ',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerRight: () => <ButonMore navigation={navigation} />,
                headerLeft: () => <LogoWallburners />,
              }}
            />
            <Stack.Screen
              name="QR"
              component={qrScreen}
              options={{
                headerTitle: ' ',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerLeft: () => <LogoWallburners />,
              }}
            />
            <Stack.Screen
              name="Map"
              component={mapScreen}
              options={{
                headerTitle: ' ',
                headerStyle: {
                  backgroundColor: '#121212',
                },
                headerRight: () => <ButonMore navigation={navigation} />,
                headerLeft: () => <LogoWallburners />,
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaView>
  );
}
