import React, { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTranslation } from "../../context/LanguageContext";
import burnService from "../../services/BurnService";
import storageService from "../../services/StorageService";
import BurnItem from "./components/BurnItem/BurnItem";
import Loader from "../../components/Loader/Loader";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import style from "./HomeScreenStyle";

export default function HomeScreen() {
  const { myBurns, noBurnYet } = useTranslation();
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const [burns, setBurns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isFocused) {
      load();
    }
  }, [isFocused]);

  async function load() {
    setLoading(true);
    let burnsFromStorage = await storageService.getBurns();
    setBurns(burnsFromStorage);
    setLoading(false);
  }

  function renderLoading() {
    if (loading) {
      return <Loader size="large" />;
    }
  }

  function renderEmpty() {
    if (!loading && !burns.length) {
      return (
        <View style={style.errorContainer}>
          <Text style={style.errorText}>{noBurnYet}</Text>
        </View>
      );
    }
  }

  function renderList() {
    if (!loading && burns.length) {
      return (
        <FlatList
          fadingEdgeLength={140}
          contentContainerStyle={{ flex: 1 }}
          style={{ flex: 1 }}
          data={burns}
          keyExtractor={item => item.burnId}
          renderItem={data => <BurnItem data={data} />}
        />
      );
    }
  }

  return (
    <View style={style.container}>
      <StatusBar barStyle="light-content" />
      <View style={style.listContainer}>
        <Text style={style.title}>{myBurns}</Text>
        {renderLoading()}
        {renderList()}
        {renderEmpty()}
      </View>
      <View style={style.scannerButtonContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("QR");
          }}
        >
          <Image
            style={style.scannerButton}
            source={require("../../img/Group_105.png")}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
