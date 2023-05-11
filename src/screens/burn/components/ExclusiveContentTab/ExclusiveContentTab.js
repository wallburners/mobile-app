import React, { useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import style from "./ExclusiveContentTabStyle";
import ImageWithLightbox from "./components/ImageWithLightbox/ImageWithLightbox";
import Video from "./components/Video/Video";
import Pdf from "./components/Pdf/Pdf";

const ExclusiveContentTab = ({ files }) => {
  const [take, setTake] = useState(5);
  const onEnd = () => {
    setTake(take + 2);
  };
  const filesWithoutFirstIndex = useMemo(() => {
    return files[0].type === "image" // API<2.14
      ? files.slice(1, take) : files;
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
    console.debug(`Render of ${file.type} file`);
    if (file.type === "image" || file.type === "img") {
      return (
        <ImageWithLightbox
          path={`file://${file.path}`}
          forceReload={() => load({ force: true })}
        />
      );
    } else if (file.type === "video") {
      return <Video path={file.path} thumbUrl={file.thumbUrl} />;
    } else if (file.type === "certificate") {
      return <Pdf path={file.path} />;
    } else if (file.type === "model3d") {
      console.debug(`${file.path} (model3d) not shown in exclusive tab`);
    } else if (file.type === "default-img") {
      console.debug(`${file.path} (default-img) not shown in exclusive tab`);
    } else {
      console.warn(`Do not know how to show: ${JSON.stringify(file)}`);
    }
    return null;
  }

  return <View style={style.container}>{renderFiles()}</View>;
};

ExclusiveContentTab.visible = ({ files }) => {
  return files.filter((f) => ['image', 'img', 'certificate', 'video'].includes(f.type)).length > 0;
};

export default ExclusiveContentTab;
