import {
  Button,
  Image,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import style from "./ImageWithLightboxStyle";
import { useTranslation } from "../../../../../../context/LanguageContext";
import FullWidthImage from "../../../../../../components/FullWithImage/FullWithImage";

export default function ImageWithLightbox({ path, forceReload }) {
  const dimension = useWindowDimensions();
  const navigation = useNavigation();
  const { loadError, refetch } = useTranslation();
  const [error, setError] = useState(false);

  function renderImage() {
    if (!error) {
      return (
        <TouchableHighlight onPress={() => navigation.navigate(
          'ImageView',
          { path },
        )}>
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
      {renderImage()}
      {renderError()}
    </>
  );
}
