import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
  View,
  Text,
} from "react-native";
import {
  useCameraDevices,
  useFrameProcessor,
  Camera,
} from 'react-native-vision-camera';
import { runOnJS } from 'react-native-reanimated';
import { scanBarcodes, BarcodeFormat } from 'vision-camera-code-scanner';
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
  const { back: camera } = useCameraDevices();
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

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === 'authorized');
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
    const data = readData.toString().replace(/^.*\/transfer\//,'');
    // TODO: simplify after v2.11 of API in production.
    const split = data.split('-');
    const two0x = split[split.length - 1].startsWith('0x')
      && split[split.length - 2].startsWith('0x');
    const signednonce = two0x ? split.slice(0, -1).join('-') : data;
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

  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    const code = scanBarcodes(
      frame,
      [BarcodeFormat.QR_CODE],
      { checkInverted: true },
    );
    const data = code[0]?.content?.data;
    if (data) {
      runOnJS(onBarCode)(data);
    }
  }, []);

  return ( camera != null && hasPermission && (
    <SafeAreaView>
      <View style={styles.sectionContainer}>
        <Camera
          style={styles.camera}
          device={camera}
          isActive={!processing}
          frameProcessor={frameProcessor}
          frameProcessorFps={5}
        />
        <View style={styles.frame} />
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
