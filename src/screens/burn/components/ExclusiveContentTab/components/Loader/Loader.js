import React from "react";
import LottieView from "lottie-react-native";
import Config from '../../../../../../utils/Config';
import loader from '../../../../../../img/loader-lottie.json';

export default function Loader() {
  return (
    <LottieView style={{ flex: 1 }} source={loader}
                autoPlay={true} loop />
  );
}
