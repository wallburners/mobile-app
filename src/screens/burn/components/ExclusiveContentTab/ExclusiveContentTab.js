import React, { useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import style from "./ExclusiveContentTabStyle";
import ImageWithLightbox from "./components/ImageWithLightbox/ImageWithLightbox";
import Video from "./components/Video/Video";
import Pdf from "./components/Pdf/Pdf";

export const TYPES = {
  IMAGE: "image",
  VIDEO: "video",
  CERT: "certificate",
};

export default function ExclusiveContentTab({ files }) {
  const [take, setTake] = useState(5);
  const onEnd = () => {
    setTake(take + 2);
  };
  const filesWithoutFirstIndex = useMemo(() => {
    return files.slice(1, take);
  }, [files, take]);

  function renderFiles() {
    if (filesWithoutFirstIndex.length) {
      return (
        <FlatList
          data={filesWithoutFirstIndex}
          renderItem={data => renderFileByType(data.item)}
          onEndReached={onEnd}
          onEndReachedThreshold={0.2}
        />
      );
    }
  }

  function renderFileByType(file) {
    if (file.type === TYPES.IMAGE) {
      return (
        <ImageWithLightbox
          path={`file://${file.path}`}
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
