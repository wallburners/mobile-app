import React from "react";
import { Text, TouchableOpacity } from "react-native";
import style from "./ButtonStyle";

export default function Button({ onPress, label }) {
  return (
    <TouchableOpacity style={style.button} onPress={onPress}>
      <Text style={style.text}>{label}</Text>
    </TouchableOpacity>
  );
}
