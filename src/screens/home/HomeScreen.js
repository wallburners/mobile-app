import React, {useEffect, useState} from "react";
import {
  Button,
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {useTranslation} from "../../context/LanguageContext";
import {decrypt} from "../../API/ApiTest";
import burnService from "../../services/BurnService";
import storageService from "../../services/StorageService";
import BurnItem from "./components/BurnItem/BurnItem";
import Loader from "../../components/Loader/Loader";
import {useIsFocused, useNavigation} from "@react-navigation/native";
import style from "./HomeScreenStyle";

export default function HomeScreen() {
  const {myBurns, noBurnYet} = useTranslation();
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const [burns, setBurns] = useState([]);
  const [loading, setLoading] = useState(true);

  async function testBurnHost() {
    await burnService.burnHost(
      "Merci de signer cette chaine unique pour prouver que vous êtes bien le propriétaire de ce burn et valider le transfert NBy2sxBucDPC7defdZbOZJ+th0pazVy8A4OVhmE2DaaayUowscmeWR6QZh5wOJXtDW7DYfIDA7BEjUlalGYJ/50Sdv47oPt0p0mJWpn7bSCkn9MYT+3kYjtxomrwLfYf-0x98f562c02e5144496cccfa216922f8c2e58596426d67a86a588516c9c84b669c0aeee1bc24ebf30e16ed4c8d3daf94edb36a24c7d647e62ca1d4827c79d8e1d31b",
      "0x0000000000000000000000000000000000000000000000000000000400000001",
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
    console.log(burnsFromStorage);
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
          contentContainerStyle={{flex: 1}}
          style={{flex: 1}}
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
          }}>
          <Image
            style={style.scannerButton}
            source={require("../../img/Group_105.png")}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
