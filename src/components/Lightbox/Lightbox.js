import React, {useEffect} from "react";
import {
  Image,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import ImageZoom from "react-native-image-pan-zoom";
import Orientation from "react-native-orientation-locker";

export default function LightBox({url, onClose}) {
  const dimension = useWindowDimensions();

  useEffect(() => {
    Orientation.unlockAllOrientations();
  }, []);

  const style = StyleSheet.create({
    container: {backgroundColor: "#121212", flex: 1, position: "relative"},
    buttonContainer: {
      position: "absolute",
      top: 60,
      left: 50,
      zIndex: 999,
    },
    closeButton: {
      color: "#FFF",
      fontSize: 22,
    },
  });

  return (
    <SafeAreaView style={{flex: 1}}>
      <Modal
        statusBarTranslucent
        supportedOrientations={["portrait", "landscape"]}>
        <View style={style.container}>
          <TouchableOpacity
            style={style.buttonContainer}
            onPress={() => {
              Orientation.lockToPortrait();
              onClose();
            }}>
            <Text style={style.closeButton}>X</Text>
          </TouchableOpacity>
          <ImageZoom
            style={{flex: 1}}
            cropWidth={dimension.width}
            cropHeight={dimension.height}
            imageWidth={dimension.width}
            imageHeight={dimension.height}>
            <Image
              source={{uri: url}}
              style={{
                width: dimension.width,
                height: "100%",
                resizeMode: "contain",
              }}
            />
          </ImageZoom>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
