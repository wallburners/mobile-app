import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import QRCodeScanner from "react-native-qrcode-scanner";
import burnService from "../../services/BurnService";
import DeviceInfo from "react-native-device-info";

function QRCode({ navigation }) {
  const [deviceName, setDeviceName] = useState(null);
  const dimension = useWindowDimensions();

  DeviceInfo.getDeviceName().then(deviceName => {
    setDeviceName(deviceName);
  });

  const styles = StyleSheet.create({
    sectionContainer: {
      flex: 1,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: "600",
      color: "#FFFFFF",
    },
    camera: {
      height: "100%",
    },
  });

  const onRead = async e => {
    const data = e.data.toString();
    const dataSplit = data.split("-", 3);
    const signednonce = dataSplit[0] + "-" + dataSplit[1];
    const burnId = dataSplit[2];
    console.log(signednonce, burnId);
    await burnService.burnHost(signednonce, burnId, deviceName);
    navigation.navigate("Home");
  };

  return (
    <SafeAreaView>
      <View style={styles.sectionContainer}>
        <QRCodeScanner
          onRead={onRead}
          vibrate={true}
          cameraStyle={styles.camera}
          showMarker={true}
          markerStyle={{ borderColor: "#FFFFFF" }}
          reactivate={true}
          reactivateTimeout={3500}
        />
      </View>
    </SafeAreaView>
  );
}

export default QRCode;
