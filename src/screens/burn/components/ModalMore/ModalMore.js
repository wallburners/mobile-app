import React, { useState } from "react";
import {
  Image,
  Linking,
  Modal,
  SafeAreaView,
  Share,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import style from "./ModalMoreStyle";
import { useTranslation } from "../../../../context/LanguageContext";
import Manage from "../../../../img/external-link.png";
import Download from "../../../../img/download.png";
import burnService from "../../../../services/BurnService";
import RNFS from "react-native-fs";
import More from "../../../../img/more.png";

export default function ModalMore({ item }) {
  const [showModal, setShowModal] = useState(false);
  const { manageBurn, downloadCertificate } = useTranslation();

  async function handleOnPressManageBurn() {
    await Linking.openURL("https://wallburners.art/");
  }

  async function handleOnPressDownloadCertificate() {
    let certificate = await burnService.getCertificateFile(
      item.burnId,
      item.pubKey,
    );
    const certificateBase64 = await RNFS.readFile(certificate.path, "base64");
    return await Share.share({
      url: `data:application/pdf;base64,${certificateBase64}`,
    });
  }

  return (
    <>
      <TouchableOpacity onPress={() => setShowModal(true)}>
        <Image source={More} style={{ width: 24, height: 24 }} />
      </TouchableOpacity>

      {showModal && (
        <SafeAreaView style={{ flex: 1, position: "absolute" }}>
          <Modal transparent statusBarTranslucent>
            <View style={style.modalContainer}>
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                style={style.closeContainer}
              >
                <></>
              </TouchableOpacity>
              <View style={style.innerContainer}>
                <View style={style.buttonContainer}>
                  {/* manage my burn out in purpose to push the app on store
                  <TouchableOpacity
                    onPress={handleOnPressManageBurn}
                    style={style.button}
                  >
                    <Text style={style.text}>{manageBurn}</Text>
                    <Image style={style.icon} source={Manage} />
                  </TouchableOpacity>
                  */}
                  <TouchableOpacity
                    onPress={handleOnPressDownloadCertificate}
                    style={style.button}
                  >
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
