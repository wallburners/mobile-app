import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "../../context/LanguageContext";
import { theme } from "../../utils/theme";
import { useNavigation } from "@react-navigation/native";
import style from "./ImageScreenStyle";
import ImageZoom from "react-native-image-pan-zoom";
import Orientation from "react-native-orientation-locker";

export default function ImageScreen({ route, navigation }) {
  const { path: url } = route.params;
  const { myBurns, noBurnYet } = useTranslation();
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
    </SafeAreaView>
  );
}
