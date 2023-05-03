import {Text, TouchableOpacity, View} from "react-native";
import React, {useEffect, useState} from "react";
import {useTranslation} from "../../../../context/LanguageContext";
import style from "./TabMenuStyle";
import BurnTab from "../BurnTab/BurnTab";
import LocationTab from "../LocationTab/LocationTab";
import ARTab from "../ARTab/ARTab";
import ExclusiveContentTab from "../ExclusiveContentTab/ExclusiveContentTab";

export default function TabMenu({item, files}) {
  const {
    exclusiveContent,
    artworkLocation,
    augmentedReality,
    mainTab,
  } = useTranslation();
  const MENU = [
    {id: 0, label: mainTab, tab: BurnTab},
    {id: 1, label: exclusiveContent, tab: ExclusiveContentTab},
    {id: 2, label: artworkLocation, tab: LocationTab},
    {id: 3, label: augmentedReality, tab: ARTab},
  ].filter((e) => e.tab.visible === undefined || e.tab.visible({item, files}));

  const [selected, setSelected] = useState(MENU[0]);
  const ActiveTab = selected.tab;

  return (<>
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
    <ActiveTab item={item} files={files} />
  </>);
}
