import { AppState, SafeAreaView, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useEffect } from "react";
import Orientation from "react-native-orientation-locker";
import Logo from "./components/Logo";
import burnScreen from "./screens/burn/BurnScreen";
import qrScreen from "./screens/qr/QRScreen";
import homeScreen from "./screens/home/HomeScreen";
import deeplinkScreen from "./screens/home/deeplinkScreen/DeeplinkScreen";
import modalScreen from "./screens/modal/ModalScreen";
import storageService from "./services/StorageService";
import useAppState from "./hooks/useAppState";
import burnService from "./services/BurnService";
import linking from "./components/Linking/linking";
import { theme } from "./utils/theme";
import { LanguageContextProvider } from "./context/LanguageContext";
import BackgroundTimer from 'react-native-background-timer';
import { ReaderProvider } from '@epubjs-react-native/core';
import { GestureHandlerRootView } from "react-native-gesture-handler";

const Stack = createNativeStackNavigator();

let inactiveSince = Date.now();
// Check every 2 minutes and wait for 3 min of background to delete files.
BackgroundTimer.runBackgroundTimer(async () => {
  const inactivity = (Date.now() - inactiveSince)/1000;
  console.log(`state : ${AppState.currentState}, bg for: ${inactivity}s`);
  if (AppState.currentState === "background" && inactivity > 180) { // 3 min
    console.log('Deleting files.');
    try {
      let storedBurns = await storageService.getBurns();
      if (storedBurns?.length) {
        for (let i = 0; i < storedBurns.length; i++) {
          await burnService.removeDecryptedFiles(storedBurns[i]);
        }
      }
      //  Not a good idea: BackgroundTimer.stopBackgroundTimer();
      //  If user reactivates app and goes to burn, it gets decrypted again but
      // never cleared (got rid of timer).
    } catch (error) {
      console.error("Can't delete decrypted files", error);
    }
  }
}, 2 * 60 * 1000); // 2 min

function App(): React.JSX.Element {
  const appState = useAppState();

  useEffect(() => {
    let count = 0;
    Orientation.lockToPortrait();
  }, []);

  useEffect(() => {
    console.log(`App transitioned to state ${appState}`);
    if (appState === "background") {
      inactiveSince = Date.now();

      (async function () {
      })();
    }
  }, [appState]);

  const commonOptions = {
    headerBackTitleVisible: false,
    headerTintColor: theme.fontColor,
    headerStyle: {
      backgroundColor: theme.backgroundColor,
    },
    headerTitle: () => <Logo />,
  };

  return (
    <LanguageContextProvider>
    <GestureHandlerRootView>
      <ReaderProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.backgroundColor }}>
          <StatusBar
            backgroundColor={theme.backgroundColor}
            barStyle='light-content'
          />
          <NavigationContainer linking={linking}>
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
                })}
              />
              <Stack.Screen
                name="QR"
                component={qrScreen}
                options={commonOptions}
              />
              <Stack.Screen
                name="Modal"
                component={modalScreen}
                options={{ headerShown: false }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaView>
    </ReaderProvider>
    </GestureHandlerRootView></LanguageContextProvider>
  );
}

export default App;
