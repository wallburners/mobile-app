import {Image, ImageBackground, useWindowDimensions, View} from "react-native";
import React, {useEffect, useState} from "react";

export default function FullWidthImage({
  url,
  onSize = () => {},
  onError = () => {},
  children,
}) {
  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });
  const dimension = useWindowDimensions();

  useEffect(() => {
    Image.getSize(url, (width, height) => {
      const scaleFactor = width / dimension.width;
      const imageHeight = height / scaleFactor;
      setSize({width: dimension.width, height: imageHeight});
    });
  }, []);

  useEffect(() => {
    if (size.width && size.height) {
      onSize(size);
    }
  }, [size]);

  return (
    <View style={{marginBottom: 10}}>
      <ImageBackground
        style={{
          ...size,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        source={{uri: url}}
        onError={onError}>
        {children}
      </ImageBackground>
    </View>
  );
}
