import {SafeAreaView} from "react-native";
import {NavigationContainer} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import React, {useEffect} from "react";
import Orientation from "react-native-orientation-locker";
import ButtonMore from "./components/ButtonMore";
import LogoWallburners from "./components/LogoWallburners";
import burnScreen from "./screens/burn/BurnScreen";
import qrScreen from "./screens/qr/QRScreen";
import homeScreen from "./screens/home/HomeScreen";
import storageService from "./services/StorageService";

const Stack = createNativeStackNavigator();

export default function app({navigation}) {
  //TODO Remove after test
  storageService.clearStorage();

  useEffect(() => {
    Orientation.lockToPortrait();
  }, []);

  const commonOptions = {
    headerBackTitleVisible: false,
    headerTintColor: "#FFFFFF",
    headerStyle: {
      backgroundColor: "#121212",
    },
    headerTitle: () => <LogoWallburners />,
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#121212"}}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{headerShown: true}}>
          <Stack.Screen
            name="Home"
            component={homeScreen}
            options={commonOptions}
          />
          <Stack.Screen
            name="Burn"
            component={burnScreen}
            options={{
              ...commonOptions,
              headerRight: () => <ButtonMore navigation={navigation} />,
            }}
          />
          <Stack.Screen
            name="QR"
            component={qrScreen}
            options={commonOptions}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}
