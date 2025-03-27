import {Text, TouchableOpacity, View, ScrollView} from "react-native";
import React, {useEffect, useState} from "react";
import {useTranslation} from "../../../../context/LanguageContext";
import style from "./TabMenuStyle";
import BurnTab from "../BurnTab/BurnTab";
import LocationTab from "../LocationTab/LocationTab";
import ARTab from "../ARTab/ARTab";
import EpubTab from "../EpubTab/EpubTab";
import ExclusiveContentTab from "../ExclusiveContentTab/ExclusiveContentTab";

export default function TabMenu({item, files}) {
  const {
    exclusiveContent,
    artworkLocation,
    augmentedReality,
    mainTab,
    epub,
  } = useTranslation();
  const MENU = [
    {id: 0, label: mainTab, tab: BurnTab},
    {id: 1, label: exclusiveContent, tab: ExclusiveContentTab},
    {id: 2, label: artworkLocation, tab: LocationTab},
    {id: 3, label: augmentedReality, tab: ARTab},
    {id: 4, label: epub, tab: EpubTab},
  ].filter((e) => e.tab.visible === undefined || e.tab.visible({item, files}));
  const [selected, setSelected] = useState(MENU[0]);
  const ActiveTab = selected.tab;

  return (<>
    <View>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={style.container}>
        {MENU.map(element => (
          <TouchableOpacity onPress={() => setSelected(element)} key={element.id}>
            <Text
              style={[style.text, selected.id === element.id && style.selected]}>
              {element.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
    <ActiveTab item={item} files={files} />
  </>);
}
