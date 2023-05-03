import React, { useMemo, useState } from "react";
import { FlatList, View, Text } from "react-native";
import AR from "./components/AR/AR";

const ARTab = ({ files }) => {
  const [arFile] = files.filter((f) => f.type === 'model3d');

  return <AR uri={`file://${arFile.path}`} style={{flex: 1}}/>;
};
ARTab.visible = ({files}) => files.some((f) => f.type === 'model3d');

export default ARTab;
