import { SafeAreaView } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useEffect } from "react";
import Orientation from "react-native-orientation-locker";
import LogoWallburners from "./components/LogoWallburners";
import burnScreen from "./screens/burn/BurnScreen";
import qrScreen from "./screens/qr/QRScreen";
import homeScreen from "./screens/home/HomeScreen";
import deeplinkScreen from "./screens/home/deeplinkScreen/DeeplinkScreen";
import storageService from "./services/StorageService";
import useAppState from "./hooks/useAppState";
import burnService from "./services/BurnService";
import ModalMore from "./screens/burn/components/ModalMore/ModalMore";
<<<<<<< HEAD
import linking from "./components/Linking/linking";
=======
import { theme } from "./theme";
>>>>>>> 0aeeb987e69cf8b925fc2d99a52b206e52bb60b3

const Stack = createNativeStackNavigator();

export default function app({ navigation }) {
  useEffect(() => {
    Orientation.lockToPortrait();
  }, []);

  const appState = useAppState();

  useEffect(() => {
    if (appState !== "active") {
      (async function () {
        try {
          let storedBurns = await storageService.getBurns();
          if (storedBurns?.length) {
            for (let i = 0; i < storedBurns.length; i++) {
              await burnService.removeDecryptedFiles(storedBurns[i].burnId);
            }
          }
        } catch (error) {
          console.error("Can't delete decrypted files", error);
        }
      })();
    }
  }, [appState]);

  const commonOptions = {
    headerBackTitleVisible: false,
    headerTintColor: theme.fontColor,
    headerStyle: {
      backgroundColor: theme.backgroundColor,
    },
    headerTitle: () => <LogoWallburners />,
  };

  return (
<<<<<<< HEAD
    <SafeAreaView style={{ flex: 1, backgroundColor: "#121212" }}>
      <NavigationContainer linking={linking}>
=======
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.backgroundColor }}>
      <NavigationContainer>
>>>>>>> 0aeeb987e69cf8b925fc2d99a52b206e52bb60b3
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{ headerShown: true }}
        >
          <Stack.Screen
            name="Home"
            component={homeScreen}
            options={commonOptions}
          />
          <Stack.Screen
            name="Deeplink"
            component={deeplinkScreen}
            options={commonOptions}
          />
          <Stack.Screen
            name="Burn"
            component={burnScreen}
            options={({ route }) => ({
              ...commonOptions,
              headerTitleAlign: "center",
              headerRight: () => <ModalMore item={route.params.item} />,
            })}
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
