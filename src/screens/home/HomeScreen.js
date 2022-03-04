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
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
  const { myBurns, noBurnYet } = useTranslation();
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const [burns, setBurns] = useState([]);
  const [loading, setLoading] = useState(true);

  async function testBurnHost() {
    await burnService.burnHost(
      "Merci de signer cette chaine unique pour prouver que vous êtes bien le propriétaire de ce burn et valider le transfert px3R8qRDcWP4u6Hhj4f7/okUQ7GRZ1iYGT1QEqGbbFxbOxenfWNdg/syvbweMnvbv2zBx05oUwGe+r8hcWbMpE8wO5QHqe/9SGcuZj7CBNgDNc8OnVkaGwYx78ASm+Xh-0x72e88df8fde6cb966f15ce1786f5da0493c0aa9a828c97c5750237f80e1ed7e9428ae61eae6416db1a26b7dafb894f7f0ef24b6b8b3a924702a5fbb8225878ce1b",
      "0x0000000000000000000000000000000000000000000000000000000100000001",
    );
    await load();
  }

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
        <Button title="BURNHOST" onPress={testBurnHost} />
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
