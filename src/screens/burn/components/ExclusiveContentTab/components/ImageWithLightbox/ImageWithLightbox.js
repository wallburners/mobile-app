import {
  Image,
  TouchableHighlight,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import React, {useState} from "react";
import LightBox from "../../../../../../components/Lightbox/Lightbox";

export default function ImageWithLightbox({path}) {
  const dimension = useWindowDimensions();
  const [showLightbox, setShowLightbox] = useState(false);

  return (
    <>
      {showLightbox && (
        <LightBox onClose={() => setShowLightbox(false)} url={path} />
      )}
      <TouchableHighlight onPress={() => setShowLightbox(true)}>
        <Image
          resizeMode="cover"
          style={{
            width: dimension.width,
            aspectRatio: 1,
          }}
          source={{uri: path}}
        />
      </TouchableHighlight>
    </>
  );
}
