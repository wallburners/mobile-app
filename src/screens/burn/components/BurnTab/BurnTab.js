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
import React, { useMemo, useState } from "react";
import style from "./BurnTabStyle";
import Avatar from "../../../../img/avatar_big.png";
import { TYPES } from "../ExclusiveContentTab/ExclusiveContentTab";
import FullWidthImage from "../../../../components/FullWithImage/FullWithImage";

const BORDER_PADDING = 30;

export default function BurnTab({ item, files }) {
  const [showLightbox, setShowLightbox] = useState(false);

  const imageUrl = files[0].path;

  return (
    <>
      {showLightbox && (
        <Lightbox url={imageUrl} onClose={() => setShowLightbox(false)} />
      )}
      <ScrollView>
<<<<<<< HEAD
        <TouchableOpacity onPress={() => setShowLightbox(true)}>
          <Image source={{ uri: imageUrl }} style={style.image} />
=======
        <TouchableOpacity
          style={[style.imageContainer, { padding: BORDER_PADDING / 2 }]}
          onPress={() => setShowLightbox(true)}
        >
          <FullWidthImage url={imageUrl} horizontalPadding={BORDER_PADDING} />
>>>>>>> 9c144eeb5accb5ad1ad9a16596345f15fa0ca9a1
        </TouchableOpacity>
        <View style={style.artistContainer}>
          <Image source={Avatar} style={style.avatarImage} />
          <View style={style.artistInformationContainer}>
            <Text style={style.artistInformationText}>
              {item.burnInfo.artists[0].name}
            </Text>
            <Text style={style.artistRarenessText}>
              {item.burnInfo.editions[0].rarenesscode}
            </Text>
          </View>
        </View>
        <View style={style.description}>
          <RenderHtml
            contentWidth={200}
            source={{ html: item.burnInfo.description }}
            tagsStyles={{ body: { color: "#FFF" } }}
          />
        </View>
      </ScrollView>
    </>
  );
}
