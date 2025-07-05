import React, { useMemo, useState } from "react";
import { FlatList, View, Text } from "react-native";

const ARTab = ({ files }) => {
  const arFile = files.find((f) => f.type === 'model3d');

  return <Text>No AR in this version.</Text>;
};
ARTab.visible = ({files}) => false;

export default ARTab;
