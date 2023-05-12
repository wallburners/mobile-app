import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  RefreshControl,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BurnService from "../../../services/BurnService";
import DeviceInfo from "react-native-device-info";
import style from "./DeeplinkScreenStyle";

export default function DeeplinkScreen({ route, navigation }) {
  const signednonce = decodeURIComponent(route.params.path);
  console.debug(`Opening with ${signednonce}`);
  const [deviceName, setDeviceName] = useState(null);

  DeviceInfo.getDeviceName().then(deviceName => {
    BurnService.burnHost(signednonce, deviceName).then(() => {
      navigation.reset({ index: 0, routes: [{ name: "Home" }]});
    });
  });

  useEffect(() => {});

  return (
    <View style={style.container}>
      <Text>Just a moment please</Text>
    </View>
  );
}
