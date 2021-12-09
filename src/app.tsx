import React, {Component} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {Provider} from 'react-redux'
import burnScreen from './screens/burn/burnScreen';
import qrScreen from './screens/qr/qrScreen';
import store from './redux/store'
import mapScreen from './screens/map/mapScreen';
import LogoWallburners from "./components/LogoWallburners";
import ButonMore from './components/ButtonMore';
import exclusiveContentScreen from './screens/exclusiveContent/exclusiveContentScreen';

const Stack = createNativeStackNavigator();

export default class app extends Component {
  render(){
    return(
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Burn" screenOptions={{headerShown: true }}>
            <Stack.Screen name="Burn" component={burnScreen}
                    options={{
                      headerTitle:' ',
                      headerStyle: {
                        backgroundColor: '#121212',
                      },
                      
                      headerRight: () => (
                        <ButonMore/>
                      ),
                      headerLeft: () => (
                        <LogoWallburners/>
                      ),}} />
            <Stack.Screen name="ExclusiveContent" component={exclusiveContentScreen}
                    options={{
                      headerTitle:' ',
                      headerStyle: {
                        backgroundColor: '#121212',
                      },
                      headerRight: () => (
                        <ButonMore/>
                      ),
                      headerLeft: () => (
                        <LogoWallburners/>
                      ),}} />
            <Stack.Screen name="QR" component={qrScreen}
                    options={{
                      headerTitle:' ',
                      headerStyle: {
                        backgroundColor: '#121212',
                      },
                      headerRight: () => (
                        <ButonMore/>
                      ),
                      headerLeft: () => (
                        <LogoWallburners/>
                      ),}} />
            <Stack.Screen name="Map" component={mapScreen}
            options={{
                      headerTitle:' ',
                      headerStyle: {
                        backgroundColor: '#121212',
                      },
                      headerRight: () => (
                        <ButonMore/>
                      ),
                      headerLeft: () => (
                        <LogoWallburners/>
                      ),}} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    )
  }
}