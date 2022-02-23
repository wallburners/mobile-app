import React, {useState} from "react";
import {
  Linking,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {useTranslation} from "../../context/LanguageContext";
import {useNavigation} from "@react-navigation/native";

function ButtonMore() {
  const [isModalVisible, setModalVisible] = useState(false);
  const {manageBurn, downloadCertificate} = useTranslation();
  const navigation = useNavigation();

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  return (
    <SafeAreaView>
      <TouchableOpacity onPress={toggleModal}>
        <Text style={styles.logo}>...</Text>
      </TouchableOpacity>
      <Modal visible={isModalVisible} style={styles.modal}>
        <View style={styles.content}>
          <TouchableOpacity
            onPress={() => {
              Linking.openURL("http://int.wallburners.art/me");
            }}>
            <Text style={styles.modalText}>{manageBurn}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.modalText}>{downloadCertificate}</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 125,
    top: -20,
    right: -100,
    fontSize: 50,
    color: "#FFFFFF",
  },
  modal: {
    flex: 1,
    justifyContent: "flex-end",
  },
  content: {
    backgroundColor: "#121212",
    padding: 22,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
    borderColor: "rgba(0, 0, 0, 0.1)",
  },
  modalText: {
    fontSize: 20,
    marginBottom: 12,
    color: "#FFFFFF",
  },
});

export default ButtonMore;
