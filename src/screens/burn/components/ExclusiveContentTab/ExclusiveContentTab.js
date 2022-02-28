import React, {useEffect, useState} from "react";
import {FlatList, ScrollView, Text, View} from "react-native";
import burnService from "../../../../services/BurnService";
import {useTranslation} from "../../../../context/LanguageContext";
import style from "./ExclusiveContentTabStyle";
import ImageWithLightbox from "./components/ImageWithLightbox/ImageWithLightbox";
import Video from "./components/Video/Video";
import UnlockingLoader from "./components/UnlockingLoader/UnlockingLoader";
import {useNetInfo} from "@react-native-community/netinfo";
import Loader from "./components/Loader/Loader";
import useAppState from "../../../../hooks/useAppState";
import WebView from "react-native-webview";

const TYPES = {
  IMAGE: "image",
  VIDEO: "video",
  CERT: "certificate",
};

export const STATES = {
  IDLE: {
    message: "Waiting",
    loading: false,
    error: false,
  },
  LOADING: {
    message: "Loading",
    loading: true,
    error: false,
  },
  ERROR: {
    message: "Error",
    loading: false,
    error: true,
  },
  FINISHED: {
    message: "Finished",
    loading: true,
    error: false,
  },
};

export default function ExclusiveContentTab({item}) {
  const translation = useTranslation();
  const {isConnected} = useNetInfo();
  const appState = useAppState();
  const [pageState, setPageState] = useState(STATES.LOADING);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (isConnected) {
      load();
    }
    if (isConnected === false) {
      burnService.removeDecryptedFiles(item.burnId);
    }
  }, [isConnected, appState]);

  async function load({force} = {force: false}) {
    setPageState(STATES.LOADING);
    let burnContent;

    if (force) {
      await burnService.removeFiles(item.burnId);
    }

    try {
      burnContent = await burnService.burnContent(item.burnId, item.pubKey);
    } catch (error) {
      await burnService.removeFiles(item.burnId);
      return setPageState(STATES.ERROR);
    }
    let _files = [];

    for (let i = 0; i < burnContent.exclusivecontents.length; i++) {
      await burnService.downloadFile(
        item.burnId,
        burnContent.exclusivecontents[i],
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
    setFiles(_files);
    setPageState(STATES.IDLE);
  }

  function renderLoading() {
    if (pageState === STATES.LOADING) {
      return (
        <View style={style.loadingContainer}>
          <Loader />
        </View>
      );
    } /*else if (pageState === STATES.FINISHED) {
      return (
        <View style={style.loadingContainer}>
          <UnlockingLoader onEnd={() => setPageState(STATES.IDLE)} />
        </View>
      );
    }*/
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
      return (
        <FlatList
          data={files}
          renderItem={data => renderFileByType(data.item)}
        />
      );
    }
  }

  function renderFileByType(file) {
    if (file.type === TYPES.IMAGE) {
      return (
        <ImageWithLightbox
          path={file.path}
          forceReload={() => load({force: true})}
        />
      );
    } else if (file.type === TYPES.VIDEO) {
      return <Video path={file.path} thumbUrl={file.thumbUrl} />;
    } else if (file.type === TYPES.CERT) {
      return (
        <WebView
          originWhitelist={["*"]}
          allowUniversalAccessFromFileURLs={true}
          allowFileAccessFromFileURLs={true}
          allowFileAccess={true}
          containerStyle={{
            height: 300,
          }}
          source={{
            html: `<embed src="${file.path}" type="application/pdf" width="100%" />`,
            baseUrl: "file://",
          }}
        />
      );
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
        {!!files.length && renderFiles()}
      </>
    );
  }

  return <View style={style.container}>{render()}</View>;
}
