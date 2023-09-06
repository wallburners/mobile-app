import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import style from "./ModalScreenStyle";
import { theme } from "../../utils/theme";
import ImageZoom from "react-native-image-pan-zoom";
import Video from "react-native-video";
import Pdf from "react-native-pdf";
import Orientation from "react-native-orientation-locker";

export default function ModalScreen({ route, navigation }) {
  const { path: url, type } = route.params;
  const dimension = useWindowDimensions();

  useEffect(() => {
    Orientation.unlockAllOrientations();
  }, []);

  return (
    <SafeAreaView style={{backgroundColor: theme.backgroundColor, flex: 1}}>
      <View style={style.container}>
        <TouchableOpacity
          style={style.buttonContainer}
          onPress={() => {
            Orientation.lockToPortrait();
            navigation.goBack();
          }}>
          <Image source={require("../../img/close.png")}
                 style={style.closeButton} />
        </TouchableOpacity>
        { type === 'video' ? (
          <Video source={{ uri: url }}
                 resizeMode='contain'
                 controls={true}
                 repeat={true}
                 style={style.video}
          />
        ) : type === 'pdf' ? (
          <Pdf source={{uri: url}}
               style={{
                 width: dimension.width,
                 height: dimension.height,
                 flex: 1,
               }}
          />
        ) : (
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
        ) }
      </View>
    </SafeAreaView>
  );
}
