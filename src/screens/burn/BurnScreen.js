import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, View, Modal } from "react-native";
import LottieView from 'lottie-react-native';
import BurnTab from "./components/BurnTab/BurnTab";
import TabMenu from "./components/TabMenu/TabMenu";
import { useNavigation, useRoute } from "@react-navigation/native";
import ExclusiveContentTab from "./components/ExclusiveContentTab/ExclusiveContentTab";
import LocationTab from "./components/LocationTab/LocationTab";
import burnService from "../../services/BurnService";
import useAppState from "../../hooks/useAppState";
import { useNetInfo } from "@react-native-community/netinfo";
import { useTranslation } from "../../context/LanguageContext";
import style from "./BurnScreenStyle";
import Button from "../../components/Button/Button";
import navigationContainer from "@react-navigation/native/src/NavigationContainer";
import storageService from "../../services/StorageService";
import { theme } from "../../utils/theme";

import locked from '../../img/locked-lottie.json';
import unlocking from '../../img/unlocking-lottie.json';

const TabComponents = {
  0: BurnTab,
  1: ExclusiveContentTab,
  2: LocationTab,
};

const STATES = {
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
  UNLOCKING: {
    message: "Unlocking",
    loading: true,
    error: false,
  },
  ERROR: {
    message: "Error",
    loading: false,
    error: true,
  },
  MOVED: {
    message: "Burn moved",
    loading: false,
    error: true,
  },
  FINISHED: {
    message: "Finished",
    loading: true,
    error: false,
  },
  NOACCESS: {
    message: "No access to burn",
    loading: false,
    error: false,
  },
};

export default function BurnScreen() {
  const { params: item } = useRoute();
  const appState = useAppState();
  const { isConnected } = useNetInfo();
  const translation = useTranslation();
  const navigation = useNavigation();

  const [activeTab, setActiveTab] = useState(0);
  const [pageState, setPageState] = useState(STATES.LOADING);
  const [files, setFiles] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [loaderText, setLoaderText] = useState('');

  function handleOnChangeMenu(selectedTab) {
    setActiveTab(selectedTab.id);
  }

  const ActiveTab = TabComponents[activeTab];

  useEffect(() => {
    if (isConnected) {
      load();
    }
    if (isConnected === false) {
      burnService.removeDecryptedFiles(item.burnId);
    }
  }, [isConnected, appState]);

  useEffect(() => {
    async function mayMigrate() {
      await burnService.migrateIfNeeded(item.burnId);
    }
    mayMigrate();
  }, []);

  async function load({ force } = { force: false }) {
    let burnContent;
    setPageState(STATES.LOADING);
    setLoaderText(translation.loadingState.fetching);


    if (force) {
      await burnService.removeFiles(item.burnId);
    }

    try {
      const acces = await burnService.burnContent(item.burnId, item.pubKey);
      //Test to avoid fetching files without accessible status
      if (acces.exclusivecontents[0].status != "accessible") {
        setPageState(STATES.NOACCESS);
      } else {
        burnContent = acces;
      }
    } catch (error) {
      console.info(`Problem trying to get burncontent`, error);
      if (error.response.status === 404) {
        try {
          await burnService.removeFiles(item.burnId);
        } catch (error) {
          console.error("Can't remove burn files", error);
        }
        await storageService.removeBurn(item.burnId);
        return setPageState(STATES.MOVED);
      }

      return setPageState(STATES.ERROR);
    }
    let _files = [];

    const start = Date.now();
    const total = burnContent.exclusivecontents.length; 
    for (let i = 0; i < total; i++) {
      setLoaderText(`${translation.loadingState.download} ${i+1}/${total}`);
      await burnService.downloadFile(
        item.burnId,
        burnContent.exclusivecontents[i],
      );
    }
    console.log(`Downloaded in ${Date.now() - start}ms`);

    for (let i = 0; i < burnContent.exclusivecontents.length; i++) {
      setLoaderText(`${translation.loadingState.decrypt} ${i+1}/${total}`);
      let file = await burnService.decryptFile(
        item.burnId,
        burnContent.exclusivecontents[i],
        burnContent,
        item.pubKey,
        item.privRep,
      );
      _files.push(file);
    }
    console.log(`Downloaded+decrypted in ${Date.now() - start}ms`);

    setFiles(_files);
    setPageState(STATES.UNLOCKING);
  }

  function renderLoading() {
    if (pageState === STATES.LOADING) {
      return (
        <View style={style.loadingContainer}>
          <LottieView source={locked} autoPlay={true} loop={true}
                      resizeMode="cover" />
          <View style={{
            width: '100%',
            height: '100%',
            flexDirection: 'column-reverse',
            alignItems: 'center',
          }}>
            <Text style={style.loader}>{loaderText}</Text>
          </View>
        </View>
      );
    }
  }

  function renderPage() {
    if (pageState === STATES.UNLOCKING || pageState === STATES.FINISHED) {
      return  (
        <SafeAreaView style={{ backgroundColor: theme.backgroundColor, flex: 1 }}>
          { pageState === STATES.UNLOCKING && (
            <View style={style.loadingContainer}>
              <LottieView source={unlocking} autoPlay={true} loop={false}
                          resizeMode="cover"
                          onAnimationFinish={ () => {
                            setPageState(STATES.FINISHED);
                          }} />
            </View>
          )}
          <View style={style.titleContainer}>
            <Text style={style.title}>{item.burnInfo.name}</Text>
          </View>
          <TabMenu onChange={handleOnChangeMenu} />
          <ActiveTab item={item} files={files} />
        </SafeAreaView>
      );
    }
  }

  function renderMoved() {
    if (pageState === STATES.MOVED) {
      return (
        <SafeAreaView style={{ backgroundColor: theme.backgroundColor, flex: 1 }}>
          <View style={style.statusContainer}>
            <Text style={style.statusText}>
              {translation.exclusiveContentMoved}
            </Text>
            <Button
              label={translation.backToHome}
              onPress={() => navigation.goBack()}
            />
          </View>
        </SafeAreaView>
      );
    }
  }

  function renderError() {
    if (pageState === STATES.ERROR) {
      return (
        <SafeAreaView style={{ backgroundColor: theme.backgroundColor, flex: 1 }}>
          <View style={style.statusContainer}>
            <Text style={style.statusText}>
              {translation.exclusiveContentError}
            </Text>
          </View>
        </SafeAreaView>
      );
    }
  }

  function renderNoAccess() {
    if (pageState === STATES.NOACCESS) {
      return (
        <SafeAreaView style={{ backgroundColor: theme.backgroundColor, flex: 1 }}>
          <View style={style.statusContainer}>
            <Text style={style.statusText}>{translation.noAccessToBurn}</Text>
            <Button
              label={translation.backToHome}
              onPress={() => navigation.goBack()}
            />
          </View>
        </SafeAreaView>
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
        {renderError()}
        {renderMoved()}
        {renderPage()}
        {renderNoAccess()}
      </>
    );
  }

  return render();
}
