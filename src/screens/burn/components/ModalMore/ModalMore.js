import React from "react";
import {
  Image,
  Linking,
  Modal,
  SafeAreaView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import {useState} from "react";
import style from "./ModalMoreStyle";
import {useTranslation} from "../../../../context/LanguageContext";
import Manage from "../../../../img/external-link.png";
import Download from "../../../../img/download.png";
import burnService from "../../../../services/BurnService";
import RNFS from "react-native-fs";
import WebView from "react-native-webview";

export default function ModalMore({item}) {
  const [showModal, setShowModal] = useState(false);
  const {manageBurn, downloadCertificate} = useTranslation();

  async function handleOnPressManageBurn() {
    await Linking.openURL("https://int.wallburners.art/");
  }

  async function handleOnPressDownloadCertificate() {
    let certificate = await burnService.getCertificateFile(
      item.burnId,
      item.pubKey,
    );
    console.log(certificate);
  }

  return (
    <>
      <TouchableOpacity onPress={() => setShowModal(true)}>
        <Text style={style.moreText}>...</Text>
      </TouchableOpacity>
      {showModal && (
        <SafeAreaView style={{flex: 1}}>
          <Modal transparent statusBarTranslucent>
            <View style={style.modalContainer}>
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                style={style.closeContainer}>
                <></>
              </TouchableOpacity>
              <View style={style.innerContainer}>
                <View style={style.buttonContainer}>
                  <TouchableOpacity
                    onPress={handleOnPressManageBurn}
                    style={style.button}>
                    <Text style={style.text}>{manageBurn}</Text>
                    <Image style={style.icon} source={Manage} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleOnPressDownloadCertificate}
                    style={style.button}>
                    <Text style={style.text}>{downloadCertificate}</Text>
                    <Image style={style.icon} source={Download} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </SafeAreaView>
      )}
    </>
  );
}
