import React, {useEffect, useState} from "react";
import {Image, Text, View} from "react-native";
import burnService from "../../../../services/BurnService";
import {useTranslation} from "../../../../context/LanguageContext";
import Loader from "../../../../components/Loader/Loader";
import style from "./ExclusiveContentTabStyle";

const TYPES = {
  IMAGE: "image",
};

export default function ExclusiveContentTab({item}) {
  const translation = useTranslation();

  const [loadingState, setLoadingState] = useState({
    status: "IDLE",
    message: "",
  });
  const [files, setFiles] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoadingState({
      status: "FETCH",
      message: translation.loadingState.fetching,
    });
    let burnContent = await burnService.burnContent(item.burnId, item.pubKey);
    let _files = [];

    for (let i = 0; i < burnContent.exclusivecontents.length; i++) {
      setLoadingState({
        status: "DOWNLOAD",
        message: `${translation.loadingState.download}, ${i + 1} / ${
          burnContent.exclusivecontents.length
        }`,
      });
      await burnService.downloadFile(
        item.burnId,
        burnContent.exclusivecontents[i],
      );
    }

    for (let i = 0; i < burnContent.exclusivecontents.length; i++) {
      setLoadingState({
        status: "DECRYPT",
        message: `${translation.loadingState.decrypt}, ${i + 1} / ${
          burnContent.exclusivecontents.length
        }`,
      });
      let file = await burnService.decryptFile(
        item.burnId,
        burnContent.exclusivecontents[i],
        burnContent,
        item.pubKey,
        item.privRep,
      );
      console.log(file);
      _files.push(file);
    }

    setLoadingState({
      status: "IDLE",
      message: "",
    });
    setFiles(_files);
  }

  function renderLoading() {
    if (loadingState.status !== "IDLE") {
      return (
        <View style={style.statusContainer}>
          <Text style={style.statusText}>{loadingState.message}</Text>
          <Loader size="large" color="#FFF" />
        </View>
      );
    }
  }

  function renderFiles() {
    if (loadingState.status === "IDLE" && files.length) {
      return files.map(file => {
        if (file.type === TYPES.IMAGE) {
          return (
            <>
              <Text>{file.type}</Text>
              <Image
                style={{width: 100, height: 100, resizeMode: "contain"}}
                source={{uri: `data:image/png;base64,${file.base64}`}}
              />
            </>
          );
        }
      });
    }
  }

  function renderEmpty() {
    if (loadingState.status === "IDLE" && !files.length) {
      return (
        <View style={style.statusContainer}>
          <Text style={style.statusText}>
            {translation.noExclusiveContents}
          </Text>
        </View>
      );
    }
  }

  return (
    <View style={{flex: 1}}>
      {renderLoading()}
      {renderEmpty()}
      {renderFiles()}
    </View>
  );
}
