import React, {useEffect, useState} from "react";
import {Dimensions, SafeAreaView, StyleSheet, Text, View} from "react-native";
import BurnTab from "./components/BurnTab/BurnTab";
import TabMenu from "./components/TabMenu/TabMenu";
import {useRoute} from "@react-navigation/native";
import ExclusiveContentTab from "./components/ExclusiveContentTab/ExclusiveContentTab";
import LocationTab from "./components/LocationTab/LocationTab";
import burnService from "../../services/BurnService";

const WINDOW_WIDTH = Dimensions.get("window").width;
const WINDOW_HEIGHT = Dimensions.get("window").height;

export default function BurnScreen() {
  const {params} = useRoute();
  const item = params.item;
  const [activeTab, setActiveTab] = useState(0);

  function handleOnChangeMenu(selectedTab) {
    setActiveTab(selectedTab.id);
  }

  const TabComponents = {
    0: BurnTab,
    1: ExclusiveContentTab,
    2: LocationTab,
  };

  const ActiveTab = TabComponents[activeTab];

  useEffect(() => {
    return () => {
      burnService.removeDecryptedFiles(item.burnId);
    };
  }, []);

  return (
    <SafeAreaView style={{backgroundColor: "#121212", flex: 1}}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{item.burnInfo.name}</Text>
      </View>

      <TabMenu onChange={handleOnChangeMenu} />
      <ActiveTab item={item} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    padding: 10,
  },
  title: {
    fontSize: 32,
    fontFamily: "Bebas neue",
    color: "#FFFFFF",
  },
});
