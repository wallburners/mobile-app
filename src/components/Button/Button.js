import React from "react";
import { Image, Text, TouchableOpacity } from "react-native";
import style from "./ButtonStyle";

export default function Button({ onPress, label, source, imgStyle, buttonStyle }) {
  return (
    <TouchableOpacity style={{...style.button, ...buttonStyle}} onPress={onPress}>
      { source && (
        <Image
          source={source}
          style={imgStyle} />
      )}
      {label && (
        <Text style={style.text}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}
