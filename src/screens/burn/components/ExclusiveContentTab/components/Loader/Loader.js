import React from "react";
import LottieView from "lottie-react-native";
import Config from '../../../../../../utils/Config';

// No dynamic imports... :(
import wallburners from './wallburners.json';
import personalnft from './personalnft.json';

const loaderLib = { wallburners, personalnft };

export default function Loader() {
  console.log(loaderLib['wallburners']);
  return (
    <LottieView style={{ flex: 1 }} source={loaderLib['wallburners']}
                autoPlay={true} loop />
  );
}
