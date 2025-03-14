import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

const AR = (props) => {
  return (
    <>
      <View style={props.style}>
        <View style={{flex: 1}}>
          <Text>Version built without AR to test on iOS simulator.
            See https://github.com/BabylonJS/BabylonReactNative/issues/451.
          </Text>
        </View>
      </View>
    </>
  );
};

export default AR;
