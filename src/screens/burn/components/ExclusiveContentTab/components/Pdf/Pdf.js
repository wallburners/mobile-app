import React from "react";
import WebView from "react-native-webview";
import { Share, TouchableOpacity } from "react-native";
import RNFS from "react-native-fs";

export default function Pdf({ path }) {
  async function handleDownloadPdf() {
    const certificateBase64 = await RNFS.readFile(path, "base64");
    return await Share.share({
      url: `data:application/pdf;base64,${certificateBase64}`,
    });
  }

  return (
    <TouchableOpacity style={{ marginBottom: 10 }} onPress={handleDownloadPdf}>
      <WebView
        originWhitelist={["*"]}
        allowUniversalAccessFromFileURLs={true}
        allowFileAccessFromFileURLs={true}
        allowFileAccess={true}
        containerStyle={{
          height: 300,
        }}
        source={{
          html: `<embed src="${path}" type="application/pdf" width="100%" />`,
          baseUrl: "file://",
        }}
      />
    </TouchableOpacity>
  );
}
