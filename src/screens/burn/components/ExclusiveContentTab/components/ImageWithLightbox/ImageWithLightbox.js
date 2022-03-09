import {
  Button,
  Image,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import React, { useState } from "react";
import LightBox from "../../../../../../components/Lightbox/Lightbox";
import style from "./ImageWithLightboxStyle";
import { useTranslation } from "../../../../../../context/LanguageContext";
import FullWidthImage from "../../../../../../components/FullWithImage/FullWithImage";

export default function ImageWithLightbox({ path, forceReload }) {
  const dimension = useWindowDimensions();
  const { loadError, refetch } = useTranslation();
  const [showLightbox, setShowLightbox] = useState(false);
  const [error, setError] = useState(false);

  function renderImage() {
    if (!error) {
      return (
        <TouchableHighlight onPress={() => setShowLightbox(true)}>
          <FullWidthImage url={path} onError={() => setError(true)} />
        </TouchableHighlight>
      );
    }
  }

  function renderError() {
    if (error) {
      return (
        <View style={style.errorContainer}>
          <Text style={style.errorText}>{loadError}</Text>
          <TouchableOpacity style={style.errorButton} onPress={forceReload}>
            <Text style={style.errorButtonText}>{refetch}</Text>
          </TouchableOpacity>
        </View>
      );
    }
  }

  return (
    <>
      {showLightbox && (
        <LightBox onClose={() => setShowLightbox(false)} url={path} />
      )}
      {renderImage()}
      {renderError()}
    </>
  );
}
