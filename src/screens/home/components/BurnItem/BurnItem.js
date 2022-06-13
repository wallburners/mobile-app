import React, { useMemo } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import style from "./BurnItemStyle";
import { useNavigation } from "@react-navigation/native";

export default function BurnItem({ data }) {
  const navigation = useNavigation();

  let burnInfo = useMemo(() => {
    return data.item.burnInfo;
  }, [data]);

  function handleOnPressBurn() {
    return navigation.navigate("Burn", data.item);
  }

  return (
    <TouchableOpacity style={style.container} onPress={handleOnPressBurn}>
      <Image style={style.image} source={{ uri: burnInfo.editions[0].img }} />
      <View style={style.textContainer}>
        <Text style={style.title}>
          {burnInfo.name +
            " - " +
            burnInfo.editions[0].burns[0].rank +
            "/" +
            burnInfo.editions[0].total}
        </Text>
        <Text style={style.name}>{burnInfo.artists?.[0]?.name}</Text>
      </View>
    </TouchableOpacity>
  );
}
