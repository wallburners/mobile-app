import React from "react";
import LottieView from "lottie-react-native";
import LoaderJson from "./loader.json";
export default function Loader() {
  return (
    <LottieView style={{ flex: 1 }} source={LoaderJson} autoPlay={true} loop />
  );
}
