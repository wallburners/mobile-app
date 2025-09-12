import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
  View,
  Text,
} from "react-native";
import {
  useCameraDevice,
  useCodeScanner,
  Camera,
} from 'react-native-vision-camera';
import DeviceInfo from "react-native-device-info";

import Loader from '../../components/Loader/Loader';
import { useTranslation } from "../../context/LanguageContext";
import burnService from "../../services/BurnService";
import { theme } from "../../utils/theme";

function QRCode({ navigation }) {
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const dimension = useWindowDimensions();
  const { scanQRCode } = useTranslation();
  const [hasPermission, setHasPermission] = React.useState(false);
  const camera = useCameraDevice('back');
  let deviceName;
  let locked = false;

  DeviceInfo.getDeviceName().then(name => {
    deviceName = name;
  });

  const styles = StyleSheet.create({
    sectionContainer: {
      display: "flex",
    },
    camera: {
      height: dimension.width,
      width: dimension.width,
    },
    frame: {
      position: 'absolute',
      width: 300,
      height: 300,
      top: (dimension.width - 300 ) / 2,
      left: (dimension.width - 300 ) / 2,
      borderWidth: 3,
      borderStyle: 'solid',
      borderColor: 'white',
    },
    msgContainer: {
      top: 50,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    msgText: {
      color: theme.fontColor,
      textAlign: "center",
    },
    msgError: {
      color: "red",
    },
  });

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === 'granted');
    })();
    return (() => { locked = false; });
  }, []);

  const onBarCode = (readData) => {
    // avoid processing on each frame
    if (processing || locked) {
      console.debug(`Already processing (${processing}/${locked}). Ignored ${readData}`);
      return;
    } else {
      locked = true;
      setProcessing(true);
    }
    console.debug(readData);
    const payload = readData.url ?? readData.toString();
    const signednonce = payload.replace(/^.*\/transfer\//,'');
    console.debug(`Signed nonce: ${signednonce}`);
    
    (async () => {
      try {
        await burnService.burnHost(signednonce, deviceName);
        navigation.navigate("Home");
      } catch (err) {
        setError(err);
        setProcessing(false);
        locked = false;
      }
    })();
  }

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: ([code]) => onBarCode(code.value),
  });

  return ( camera != null && hasPermission && (
    <SafeAreaView>
      <View style={styles.sectionContainer}>
        <View>
          <Camera
            style={styles.camera}
            device={camera}
            isActive={!processing}
            codeScanner={codeScanner}
          />
          <View style={styles.frame} />
        </View>
        <View style={styles.msgContainer}>
          { error !== null && (
            <Text style={styles.msgError}>{ error.message }</Text>
          )}
        </View>
        <View style={styles.msgContainer}>
          <Text style={styles.msgText}>{ scanQRCode }</Text>
        </View>
        { processing && (
          <View style={styles.msgContainer}>
            <Loader size='large' />
          </View>
        )}
      </View>
    </SafeAreaView>
  ));
}

export default QRCode;
