import React from "react";
import LottieView from "lottie-react-native";
import Open from "./open.json";
import Loader from "./loader.json";

export default function UnlockingLoader({onEnd}) {
  return <LottieView style={{flex: 1}} source={Loader} autoPlay={true} loop />;
}
