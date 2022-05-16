import {
  Image,
  ImageBackground,
  useWindowDimensions,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";

export default function FullWidthImage({
  url,
  onSize = () => {},
  onError = () => {},
  horizontalPadding = 0,
  children,
}) {
  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });
  const dimension = useWindowDimensions();

  useEffect(() => {
    let subscribed = true;
    Image.getSize(url, (width, height) => {
      const scaleFactor = width / (dimension.width - horizontalPadding);
      const imageHeight = height / scaleFactor;
      if (subscribed) {
        setSize({
          width: dimension.width - horizontalPadding,
          height: imageHeight,
        });
      }
    });
    return () => ( subscribed = false );
  }, []);

  useEffect(() => {
    if (size.width && size.height) {
      onSize(size);
    }
  }, [size]);

  return (
    <ImageBackground
      style={{
        ...size,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
      }}
      source={{ uri: url }}
      onError={onError}
    >
      {children}
    </ImageBackground>
  );
}
