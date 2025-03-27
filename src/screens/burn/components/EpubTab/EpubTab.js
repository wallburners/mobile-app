import React, { useRef, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { Reader, useReader } from '@epubjs-react-native/core';
import { useFileSystem } from '@epubjs-react-native/file-system';


const EpubTab = ({ files }) => {
  const ePubFile = files.find((f) => f.type === 'epub');

  return (
    <View style={{flex: 1}}>
      <Reader
        src={`file://${ePubFile.path}`}
        fileSystem={useFileSystem}
      />
    </View>
  );
};

EpubTab.visible = ({files}) => files.some((f) => f.type === 'epub');

export default EpubTab;