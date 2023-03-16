import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  RefreshControl,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTranslation } from "../../context/LanguageContext";
import storageService from "../../services/StorageService";
import BurnItem from "./components/BurnItem/BurnItem";
import Loader from "../../components/Loader/Loader";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import style from "./HomeScreenStyle";
import burnService from "../../services/BurnService";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen({ route }) {
  const { myBurns, noBurnYet } = useTranslation();
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const [burns, setBurns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [firstLoad, setFirstLoad] = useState(true);

  useEffect(() => {
    if (isFocused) {
      load();
    }
  }, [isFocused]);

  async function onRefresh() {
    let burnsFromStorage = await storageService.getBurns();
    burnsFromStorage.map(async item => {
      try {
        await burnService.removeFiles(item);
      } catch (error) {
        console.error("can't remove files", error);
      }
    });
    load();
  }

  async function load() {
    setLoading(true);
    let burnsFromStorage = await storageService.getBurns();
    if (burnsFromStorage.length === 0 && firstLoad) {
      setFirstLoad(false);
      setTimeout(() => navigation.navigate("QR"), 10);
    } else {
      setBurns(burnsFromStorage);
    }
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
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
          }
          fadingEdgeLength={140}
          contentContainerStyle={{ flex: 1 }}
          style={{ flex: 1 }}
          data={burns}
          keyExtractor={item => `${item.editionId}-${item.rank}`}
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
          accessibilityLabel="QR code"
          onPress={() => { navigation.navigate("QR"); }}
        >
          <Image
            style={style.scannerButton}
            source={require("../../img/scanner.png")}
            alt="QR code"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
