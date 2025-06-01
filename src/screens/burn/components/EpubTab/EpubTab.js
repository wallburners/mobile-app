import { useState, useEffect } from "react";
import { View } from "react-native";
import { Reader } from '@epubjs-react-native/core';
import { useFileSystem } from '@epubjs-react-native/file-system';
import { useNavigation } from "@react-navigation/native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

import style from './EpubStyle';

const EpubTab = ({ files }) => {
  const ePubFile = files.find((f) => f.type === 'epub');
  const [isFullScreen, setFullScreen] = useState(false);
  const navigation = useNavigation();
  useEffect(() => {
    navigation.setOptions({ headerShown: !isFullScreen });
  }, [isFullScreen]);

  const doubleTap = Gesture.Tap()
    .maxDuration(250)
    .numberOfTaps(2)
    .onStart(() => {
      setFullScreen((old) => !old);
    });

  return (
    <GestureDetector gesture={doubleTap}>
      <View style={[{ flex: 1 }, isFullScreen && style.fullscreen]}>
        <Reader
          src={`file://${ePubFile.path}`}
          fileSystem={useFileSystem}
        />
      </View>
    </GestureDetector>
  );
};

EpubTab.visible = ({ files }) => files.some((f) => f.type === 'epub');

export default EpubTab;