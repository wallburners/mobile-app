import React from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import QRCode from "../../components/QRCode";
import { theme } from "../../theme";

export default function QRScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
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
