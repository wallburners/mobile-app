import {useEffect, useState} from 'react';
import {Dimensions} from 'react-native';
import Orientation, {
  useDeviceOrientationChange,
} from 'react-native-orientation-locker';

export function useDimension() {
  const [orientation, setOrientation] = useState<String>(
    Orientation.getInitialOrientation(),
  );
  const [dimension, setDimension] = useState(computeDimensions(orientation));

  useEffect(() => {
    Orientation.getDeviceOrientation(o => {
      setOrientation(o);
    });
  }, []);

  function computeDimensions(orientation) {
    return {
      width:
        orientation == 'PORTAIT'
          ? Dimensions.get('window').width
          : Dimensions.get('window').height,
      height:
        orientation == 'PORTAIT'
          ? Dimensions.get('window').height
          : Dimensions.get('window').width,
    };
  }

  function unlockOrientation() {
    Orientation.unlockAllOrientations();
  }

  function lockToPortrait() {
    Orientation.lockToPortrait();
  }

  useDeviceOrientationChange(_orientation => {
    setOrientation(_orientation);
    setDimension(computeDimensions(_orientation));
  });

  return {dimension, orientation, unlockOrientation, lockToPortrait};
}
