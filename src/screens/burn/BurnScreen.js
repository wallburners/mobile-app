import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, View, Modal } from "react-native";
import LottieView from 'lottie-react-native';
import BurnTab from "./components/BurnTab/BurnTab";
import TabMenu from "./components/TabMenu/TabMenu";
import { useNavigation, useRoute } from "@react-navigation/native";
import ExclusiveContentTab from "./components/ExclusiveContentTab/ExclusiveContentTab";
import LocationTab from "./components/LocationTab/LocationTab";
import ARTab from "./components/ARTab/ARTab";
import burnService from "../../services/BurnService";
import useAppState from "../../hooks/useAppState";
import { useNetInfo } from "@react-native-community/netinfo";
import { useTranslation } from "../../context/LanguageContext";
import style from "./BurnScreenStyle";
import Button from "../../components/Button/Button";
import navigationContainer from "@react-navigation/native/src/NavigationContainer";
import storageService from "../../services/StorageService";
import { theme } from "../../utils/theme";
import Config from "../../utils/Config";

import locked from '../../img/locked-lottie.json';
import unlocking from '../../img/unlocking-lottie.json';

const TabComponents = {
  0: BurnTab,
  1: ExclusiveContentTab,
  2: LocationTab,
  3: ARTab,
};

const STATES = {
  IDLE: 0,
  LOADING: 1,
  UNLOCKING: 2,
  ERROR: 3,
  MOVED: 4,
  FINISHED: 5,
  NOACCESS: 6,
  CONFIRM_DOWNLOAD: 7,
};

export default function BurnScreen() {
  const { params: item } = useRoute();
  const { isConnected } = useNetInfo();
  const translation = useTranslation();
  const navigation = useNavigation();

  const [activeTab, setActiveTab] = useState(0);
  const [pageState, setPageState] = useState(STATES.LOADING);
  const [files, setFiles] = useState([]);
  const [loaderText, setLoaderText] = useState('');
  const [downloadSize, setDownloadSize] = useState(0);
  const [toDownload, setToDownload] = useState(0);
  const [burnContent, setBurnContent] = useState([]);

  function handleOnChangeMenu(selectedTab) {
    setActiveTab(selectedTab.id);
  }

  const ActiveTab = TabComponents[activeTab];

  useEffect(() => {
    if (isConnected) {
      load();
    }
    if (isConnected === false) {
      burnService.removeDecryptedFiles(item);
    }
  }, [isConnected]);

  useEffect(() => {
    async function mayMigrate() {
      await burnService.migrateIfNeeded(item);
    }
    mayMigrate();
  }, []);

  async function load({ force } = { force: false }) {
    setPageState(STATES.LOADING);
    setLoaderText(translation.loadingState.fetching);

    if (force) {
      await burnService.removeFiles(item);
    }

    let bc;
    try {
      bc = await burnService.burnContent(item);
      //Test to avoid fetching files without accessible status
      if (bc.exclusivecontents[0].status != "accessible") {
        setPageState(STATES.NOACCESS);
      } else {
        setBurnContent(bc);
      }
    } catch (error) {
      console.info(`Problem trying to get burncontent`, error);
      if (error.response.status === 404) {
        try {
          await burnService.removeFiles(item);
        } catch (error) {
          console.error("Can't remove burn files", error);
        }
        await storageService.removeBurn(item);
        return setPageState(STATES.MOVED);
      }

      return setPageState(STATES.ERROR);
    }
    const toDL = await burnService.downloadList(
      item,
      bc.exclusivecontents,
    );
    if (toDL.length === 0) {
      await decrypt(bc);
    } else if (Config.confirmDownload) {
      const dlSize = toDL.reduce(
        (prev, content) => {
          console.log(content.size);
          return prev + content.size;
        },
        0,
      );
      console.log(`Total: ${dlSize}`);
      setDownloadSize(dlSize);
      setPageState(STATES.CONFIRM_DOWNLOAD);
      setToDownload(toDL);
    } else {
      await downloadAndDecrypt(toDL, bc);
    }
  }

  async function downloadAndDecrypt(toDL, bc) {
    setPageState(STATES.LOADING);
    const download = toDL ?? toDownload;
    const start = Date.now();
    const total = download.length;
    for (let i = 0; i < total; i++) {
      setLoaderText(`${translation.loadingState.download} ${i+1}/${total}`);
      await burnService.downloadFile(
        item,
        download[i],
      );
    }
    console.log(`Downloaded in ${Date.now() - start}ms`);
    await decrypt(bc);
  }

  async function decrypt(bc) {
    const burnC = bc ?? burnContent;
    let _files = [];
    const total = burnC.exclusivecontents.length;
    const start = Date.now();
    for (let i = 0; i < total; i++) {
      setLoaderText(`${translation.loadingState.decrypt} ${i+1}/${total}`);
      let file = await burnService.decryptFile(
        item,
        burnC.exclusivecontents[i],
        burnC,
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
          <TabMenu onChange={handleOnChangeMenu}
                   showLocation={item.burnInfo.lat !== undefined}
                   showAR={files.some((f) => f.type === 'model3d')} />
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

  function renderConfirmDownload() {
    if (pageState === STATES.CONFIRM_DOWNLOAD) {
      const sizeBytes = downloadSize.toString();
      let digitsToShow = sizeBytes.length % 3;
      let unitIdx = (sizeBytes.length / 3) >> 0;
      if (digitsToShow === 0) {
        digitsToShow = 3;
        unitIdx -= 1;
      }
      console.log(unitIdx);
      const unit = ['B', 'KB', 'MB', 'GB'][unitIdx];
      const size = `${sizeBytes.slice(0, digitsToShow)} ${unit}`;
      return (
        <SafeAreaView style={{ backgroundColor: theme.backgroundColor, flex: 1 }}>
          <View style={style.statusContainer}>
            <Text style={style.statusText}>
              {translation.confirmDownload.message(size)}
            </Text>
            <View style={style.buttonContainer}>
              <Button
                label={translation.confirmDownload.ok}
                onPress={() => downloadAndDecrypt()}
              />
              <Button
                label={translation.confirmDownload.cancel}
                onPress={() => navigation.goBack()}
              />
            </View>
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
        {renderConfirmDownload()}
      </>
    );
  }

  return render();
}
