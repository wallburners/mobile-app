import {Text, TouchableOpacity, View} from "react-native";
import React, {useEffect, useState} from "react";
import {useTranslation} from "../../../../context/LanguageContext";
import style from "./TabMenuStyle";
import BurnTab from "../BurnTab/BurnTab";
import ExclusiveContentTab from "../ExclusiveContentTab/ExclusiveContentTab";
import LocationTab from "../LocationTab/LocationTab";

export default function TabMenu({onChange, showLocation, showAR}) {
  const {
    exclusiveContent,
    artworkLocation,
    augmentedReality,
    mainTab,
  } = useTranslation();
  const MENU = [
    {id: 0, label: mainTab},
    {id: 1, label: exclusiveContent},
  ];
  if (showLocation) {
    MENU.push({id: 2, label: artworkLocation});
  }
  if (showAR) {
    MENU.push({id: 3, label: augmentedReality});
  }

  const [selected, setSelected] = useState(MENU[0]);

  useEffect(() => {
    onChange(selected);
  }, [selected]);

  return (
    <View style={style.container}>
      {MENU.map(element => (
        <TouchableOpacity onPress={() => setSelected(element)} key={element.id}>
          <Text
            style={[style.text, selected.id === element.id && style.selected]}>
            {element.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
