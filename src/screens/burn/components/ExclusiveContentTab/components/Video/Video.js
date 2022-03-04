import { Image, TouchableHighlight, View } from "react-native";
import React, { useState } from "react";
import FullWidthImage from "../../../../../../components/FullWithImage/FullWithImage";
import WebView from "react-native-webview";
import PlayButton from "../../../../../../img/playbutton.png";
import style from "./VideoStyle";

export default function Video({ path, thumbUrl }) {
  const [showVideo, setShowVideo] = useState();
  const [size, setSize] = useState({});
  console.log(path);
  return (
    <>
      {showVideo ? (
        <WebView
          mixedContentMode="always"
          originWhitelist={["*"]}
          allowUniversalAccessFromFileURLs={true}
          allowFileAccessFromFileURLs={true}
          allowFileAccess={true}
          source={{
            html: `<video style="width : 100%" controls ><source src="${path}" type="video/mp4"/></video>`,
            baseUrl: "file://",
          }}
          onError={e => console.log(e)}
          style={size}
        />
      ) : (
        <TouchableHighlight onPress={() => setShowVideo(true)}>
          <FullWidthImage url={thumbUrl} onSize={setSize}>
            <Image style={style.playButton} source={PlayButton} />
          </FullWidthImage>
        </TouchableHighlight>
      )}
    </>
  );
}
