import { Image, TouchableHighlight } from "react-native";
import { useNavigation } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import FullWidthImage from "../../../../../../components/FullWithImage/FullWithImage";
import PlayButton from "../../../../../../img/playbutton.png";
import style from "./VideoStyle";

export default function Video({ path, thumbUrl }) {
  const navigation = useNavigation();

  return (
    <TouchableHighlight
      onPress={() => navigation.navigate(
        'Modal',
        { path, type: 'video'},
      )}
    >
      <FullWidthImage url={thumbUrl} />
    </TouchableHighlight>
  );
}
