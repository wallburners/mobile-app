import React, {Component} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {Provider} from 'react-redux'
import homeScreen from './screens/home/homeScreen';
import qrScreen from './screens/qrScan/qrScreen';
import store from './redux/store'
import mapScreen from './screens/map/mapScreen';

const Stack = createNativeStackNavigator();

export default class app extends Component {
  render(){
    return(
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home" screenOptions={{headerShown: false}}>
            <Stack.Screen name="Home" component={homeScreen} />
            <Stack.Screen name="QR" component={qrScreen} />
            <Stack.Screen name="Map" component={mapScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    )
  }
}