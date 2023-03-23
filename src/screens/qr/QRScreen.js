import React from "react";
import { StyleSheet, View } from "react-native";
import QRCode from "../../components/QRCode";
import { theme } from "../../utils/theme";

export default function QRScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.test}>
        <QRCode navigation={navigation} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.backgroundColor,
  },
  test: {
    bottom: 180,
  },
});
