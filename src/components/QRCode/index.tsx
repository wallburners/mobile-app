import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
  View,
  Text,
} from "react-native";
import QRCodeScanner from "react-native-qrcode-scanner";
import DeviceInfo from "react-native-device-info";

import { useTranslation } from "../../context/LanguageContext";
import burnService from "../../services/BurnService";
import { theme } from "../../utils/theme";

function QRCode({ navigation }) {
  const [deviceName, setDeviceName] = useState(null);
  const [error, setError] = useState(null);
  const dimension = useWindowDimensions();
  const { scanQRCode } = useTranslation();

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
    msgContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    msgText: {
      color: theme.fontColor,
    },
    msgError: {
      color: "red",
    },
  });

  const onRead = async e => {
    const data = e.data.toString().replace(/^.*\/transfer\//,'');
    const dataSplit = data.split("-", 2);
    const signednonce = dataSplit[0] + "-" + dataSplit[1];
    console.debug(`Signed nonce: ${signednonce}`);
    
    try {
      await burnService.burnHost(signednonce, deviceName);
      navigation.navigate("Home");
    } catch (err) {
      console.error(err.message);
      setError(err);
    }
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
        <View style={styles.msgContainer}>
          { error !== null && (
            <Text style={styles.msgError}>{ error.message }</Text>
          )}
        </View>
        <View style={styles.msgContainer}>
          <Text style={styles.msgText}>{ scanQRCode }</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default QRCode;
