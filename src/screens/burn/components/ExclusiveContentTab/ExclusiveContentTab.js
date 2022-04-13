import React, { useMemo, useState } from "react";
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
  const [take, setTake] = useState(5);
  //decalrer variable pagination avec int = 5 pour afficher 5 premier elmt du tableau onReachEnd(passer de 5 a 10 incrementer de 5 a chaque fois) param pour file without index
  //return files.filter.split(0, take)((obj, index) => index > 0);   }, [files,take]);
  const filesWithoutFirstIndex = useMemo(() => {
    return files.filter((obj, index) => index > 0);
  }, [files]);

  function renderFiles() {
    if (filesWithoutFirstIndex.length) {
      return (
        <FlatList
          data={filesWithoutFirstIndex}
          renderItem={data => renderFileByType(data.item)}
          //onEndReached={setTake(take + 5)}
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
