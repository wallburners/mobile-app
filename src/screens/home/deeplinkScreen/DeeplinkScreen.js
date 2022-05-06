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
  const nonce = route.params.nonce;
  const burnId = route.params.nonce;
  const [deviceName, setDeviceName] = useState(null);

  DeviceInfo.getDeviceName().then(deviceName => {
    setDeviceName(deviceName);
  });

  useEffect(() => {
    BurnService.burnHost(nonce, burnId, deviceName);
    navigation.navigate("Home");
  });

  return (
    <View style={style.container}>
      <View style={style.listContainer}>
        <Text style={style.title}>{nonce}</Text>
      </View>
    </View>
  );
}
