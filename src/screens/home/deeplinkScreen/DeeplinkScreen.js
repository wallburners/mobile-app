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
  console.log('ABO');
  const cleanpath = decodeURIComponent(route.params.path);
  const [nonce, signature, burnId] = cleanpath.split('-');
  console.debug(`Opening with ${nonce}-${signature} for ${burnId}`);
  const [deviceName, setDeviceName] = useState(null);

  DeviceInfo.getDeviceName().then(deviceName => {
    BurnService.burnHost(
      `${nonce}-${signature}`,
      deviceName,
    ).then(() => {
      navigation.navigate("Home");
    });
  });

  useEffect(() => {});

  return (
    <View style={style.container}>
      <Text>Just a moment please</Text>
    </View>
  );
}
