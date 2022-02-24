import React, {useEffect, useState} from "react";
import {ScrollView, Text, View} from "react-native";
import burnService from "../../../../services/BurnService";
import {useTranslation} from "../../../../context/LanguageContext";
import style from "./ExclusiveContentTabStyle";
import ImageWithLightbox from "./components/ImageWithLightbox/ImageWithLightbox";
import Video from "./components/Video/Video";
import UnlockingLoader from "./components/UnlockingLoader/UnlockingLoader";
import {useNetInfo} from "@react-native-community/netinfo";

const TYPES = {
  IMAGE: "image",
  VIDEO: "video",
};

const STATES = {
  IDLE: {
    loading: false,
    error: false,
  },
  LOADING: {
    loading: true,
    error: false,
  },
  ERROR: {
    loading: false,
    error: true,
  },
};

export default function ExclusiveContentTab({item}) {
  const translation = useTranslation();
  const {isConnected} = useNetInfo();

  const [pageState, setPageState] = useState(STATES.IDLE);

  const [files, setFiles] = useState([]);

  useEffect(() => {
    console.log("icsonn", isConnected);
    if (isConnected) {
      load();
    } else {
      burnService.removeDecryptedFiles(item.burnId);
    }
  }, [isConnected]);

  async function load() {
    try {
      await burnService.removeFiles(item.burnId);
    } catch (e) {
      console.error(e);
    }
    setPageState(STATES.LOADING);
    console.log("loading");
    let burnContent;

    try {
      burnContent = await burnService.burnContent(item.burnId, item.pubKey);
    } catch (error) {
      await burnService.removeFiles(item.burnId);
      return setPageState(STATE.ERROR);
    }
    let _files = [];

    for (let i = 0; i < burnContent.exclusivecontents.length; i++) {
      await burnService.downloadFile(
        item.burnId,
        burnContent.exclusivecontents[i],
        true,
      );
    }

    for (let i = 0; i < burnContent.exclusivecontents.length; i++) {
      let file = await burnService.decryptFile(
        item.burnId,
        burnContent.exclusivecontents[i],
        burnContent,
        item.pubKey,
        item.privRep,
      );
      _files.push(file);
    }

    setPageState(STATES.IDLE);
    setFiles(_files);
  }

  function renderLoading() {
    if (pageState === STATES.LOADING) {
      return (
        <View style={style.statusContainer}>
          <UnlockingLoader />
        </View>
      );
    }
  }

  function renderError() {
    if (pageState === STATES.ERROR) {
      return (
        <View style={style.statusContainer}>
          <Text style={style.statusText}>
            {translation.exclusiveContentError}
          </Text>
        </View>
      );
    }
  }

  function renderEmpty() {
    if (pageState === STATES.IDLE && !files.length) {
      return (
        <View style={style.statusContainer}>
          <Text style={style.statusText}>
            {translation.noExclusiveContents}
          </Text>
        </View>
      );
    }
  }

  function renderFiles() {
    if (pageState === STATES.IDLE && files.length) {
      return files.map(file => {
        return <View style={{marginBottom: 10}}>{renderFileByType(file)}</View>;
      });
    }
  }

  function renderFileByType(file) {
    if (file.type === TYPES.IMAGE) {
      return <ImageWithLightbox path={file.path} />;
    } else if (file.type === TYPES.VIDEO) {
      return <Video uri={`data:video/mp4;base64,${file.base64}`} />;
    }
  }

  function render() {
    if (!isConnected) {
      return <Text style={style.statusText}>{translation.notConnected}</Text>;
    }
    return (
      <>
        {renderLoading()}
        {renderEmpty()}
        {renderError()}
        {!!files.length && <ScrollView>{renderFiles()}</ScrollView>}
      </>
    );
  }

  return <View style={{flex: 1}}>{render()}</View>;
}
