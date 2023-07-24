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
  const [errMsg, setErrMsg] = useState();

  DeviceInfo.getDeviceName().then(deviceName => {
    console.debug(`Device is ${deviceName}`);
    BurnService.burnHost(signednonce, deviceName).then(() => {
      navigation.reset({ index: 0, routes: [{ name: "Home" }]});
    }, (err) => {
      console.error(err);
      console.error(err.stack);
      if (err.message) {
        setErrMsg(err.message);
      } else {
        setErrMsg('Unexpected error on bunrHost.');
      }
    });
  });

  useEffect(() => {});

  return (
    <View style={style.container}>
      <Text>Just a moment please</Text>
      { errMsg && <Text style={{color:"red"}}>{errMsg}</Text> }
    </View>
  );
}
