import { Image, TouchableHighlight, View } from "react-native";
import React, { useState } from "react";
import FullWidthImage from "../../../../../../components/FullWithImage/FullWithImage";
import WebView from "react-native-webview";
import PlayButton from "../../../../../../img/playbutton.png";
import style from "./VideoStyle";

export default function Video({ path, thumbUrl }) {
  const [showVideo, setShowVideo] = useState();
  const [size, setSize] = useState({});
  const newPath = path.substr(1, 100000);
  console.log(newPath);

  return (
    <>
      {showVideo ? (
        <WebView
          mixedContentMode="always"
          originWhitelist={["*"]}
          allowsFullscreenVideo={true}
          allowUniversalAccessFromFileURLs={true}
          allowFileAccessFromFileURLs={true}
          source={{
            uri: path,
          }}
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
