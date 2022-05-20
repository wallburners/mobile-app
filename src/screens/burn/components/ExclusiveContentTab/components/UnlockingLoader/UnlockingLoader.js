import React from "react";
import LottieView from "lottie-react-native";
import unlocking from '../../../../../../img/unlocking-lottie.json';

export default function UnlockingLoader({ onEnd = () => {} }) {
  return (
    <LottieView
      style={{ flex: 1 }}
      source={unlocking}
      autoPlay={true}
      onAnimationFinish={onEnd}
      loop={false}
    />
  );
}
