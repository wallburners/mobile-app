import {useWindowDimensions, View} from "react-native";
import WebView from "react-native-webview";
import React from "react";

export default function Video({uri}) {
  const dimension = useWindowDimensions();

  return (
    <View>
      <WebView
        source={{
          html: `<video style="width : 100%" controls ><source src="${uri}" type="video/mp4"/></video>`,
        }}
        style={{
          height: 250,
          width: dimension.width,
        }}
      />
    </View>
  );
}
