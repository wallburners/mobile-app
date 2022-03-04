import React, { useMemo } from "react";
import { FlatList, View } from "react-native";
import style from "./ExclusiveContentTabStyle";
import ImageWithLightbox from "./components/ImageWithLightbox/ImageWithLightbox";
import Video from "./components/Video/Video";
import WebView from "react-native-webview";
import Pdf from "./components/Pdf/Pdf";

export const TYPES = {
  IMAGE: "image",
  VIDEO: "video",
  CERT: "certificate",
};

export default function ExclusiveContentTab({ files }) {
  const filesWithoutFirstIndex = useMemo(() => {
    return files.filter((obj, index) => index > 0);
  }, [files]);

  function renderFiles() {
    if (filesWithoutFirstIndex.length) {
      return (
        <FlatList
          data={filesWithoutFirstIndex}
          renderItem={data => renderFileByType(data.item)}
        />
      );
    }
  }

  function renderFileByType(file) {
    if (file.type === TYPES.IMAGE) {
      return (
        <ImageWithLightbox
          path={file.path}
          forceReload={() => load({ force: true })}
        />
      );
    } else if (file.type === TYPES.VIDEO) {
      return <Video path={file.path} thumbUrl={file.thumbUrl} />;
    } else if (file.type === TYPES.CERT) {
      return <Pdf path={file.path} />;
    }
  }

  return <View style={style.container}>{renderFiles()}</View>;
}
