import {useWindowDimensions, View} from "react-native";
import WebView from "react-native-webview";
import React, {useEffect, useState} from "react";
import RNFS from "react-native-fs";

export default function Video({path}) {
  const dimension = useWindowDimensions();

  const [videoBase64, setVideoBase64] = useState();

  useEffect(() => {
    (async function () {
      try {
        let base64 = await RNFS.readFile(path, "base64");
        setVideoBase64(base64);
      } catch (error) {
        console.log("video error", error);
      }
    })();
  }, []);

  return (
    <View>
      {videoBase64 && (
        <WebView
          source={{
            html: `<video style="width : 100%" controls ><source src="data:video/mp4;base64,${videoBase64}" type="video/mp4"/></video>`,
          }}
          style={{
            height: 250,
            width: dimension.width,
          }}
        />
      )}
    </View>
  );
}
