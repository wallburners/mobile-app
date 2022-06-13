import Lightbox from "../../../../components/Lightbox/Lightbox";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import RenderHtml from "react-native-render-html";
import React, { useState, useCallback } from "react";
import style from "./BurnTabStyle";
import FullWidthImage from "../../../../components/FullWithImage/FullWithImage";
import { theme } from '../../../../utils/theme';

const BORDER_PADDING = theme.mainImageBorder ? 30 : 0;
const supportedURL = "https://google.com";

export default function BurnTab({ item, files }) {
  const [showLightbox, setShowLightbox] = useState(false);

  const imageUrl = files[0].path;

  return (
    <>
      {showLightbox && (
        <Lightbox url={`file://${imageUrl}`}
                  onClose={() => setShowLightbox(false)} />
      )}
      <ScrollView>
        <TouchableOpacity
          style={[style.imageContainer, { padding: BORDER_PADDING / 2 }]}
          onPress={() => setShowLightbox(true)}
        >
          <FullWidthImage url={`file://${imageUrl}`} horizontalPadding={BORDER_PADDING} />
        </TouchableOpacity>
        { item.burnInfo.artists?.[0] && (
          <View style={style.artistContainer}>
            <Image
              source={{ uri: item.burnInfo.artists[0].img }}
              style={style.avatarImage}
            />
            <View style={style.artistInformationContainer}>
              <Text style={style.artistInformationText}>
                {item.burnInfo.artists[0].name}
              </Text>
              <Text style={style.artistRarenessText}>
                {item.burnInfo.editions[0].rarenesscode}
              </Text>
            </View>
          </View>
        )}
        <View style={style.description}>
          <RenderHtml
            contentWidth={200}
            source={{ html: item.burnInfo.description }}
            tagsStyles={{ body: { color: theme.fontColor } }}
          />
        </View>
      </ScrollView>
    </>
  );
}
