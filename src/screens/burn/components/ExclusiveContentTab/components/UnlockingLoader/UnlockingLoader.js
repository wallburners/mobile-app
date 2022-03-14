import React from "react";
import LottieView from "lottie-react-native";
import Open from "./open.json";

export default function UnlockingLoader({ onEnd = () => {} }) {
  return (
    <LottieView
      style={{ flex: 1 }}
      source={Open}
      autoPlay={true}
      onAnimationFinish={onEnd}
      loop={false}
    />
  );
}
