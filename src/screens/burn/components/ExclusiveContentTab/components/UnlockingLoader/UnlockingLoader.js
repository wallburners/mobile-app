import React from "react";
import LottieView from "lottie-react-native";
import Config from '../../../../../../utils/Config';

import wallburners from './wallburners.json';
import personalnft from './personalnft.json';

const unlocking = { wallburners, personalnft }[Config.brand];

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
