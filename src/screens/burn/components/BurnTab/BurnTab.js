import Lightbox from "../../../../components/Lightbox/Lightbox";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Button,
  Linking,
} from "react-native";
import RenderHtml from "react-native-render-html";
import React, { useState, useCallback } from "react";
import style from "./BurnTabStyle";
import Avatar from "../../../../img/avatar_big.png";
import FullWidthImage from "../../../../components/FullWithImage/FullWithImage";

const BORDER_PADDING = 30;
const supportedURL = "https://google.com";

const OpenURLButton = ({ url, children }) => {
  const handlePress = useCallback(async () => {
    // Checking if the link is supported for links with custom URL scheme.
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      // Opening the link with some app, if the URL scheme is "http" the web link should be opened
      // by some browser in the mobile
      await Linking.openURL(url);
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`);
    }
  }, [url]);

  return <Button title={children} onPress={handlePress} />;
};

export default function BurnTab({ item, files }) {
  const [showLightbox, setShowLightbox] = useState(false);

  const imageUrl = files[0].path;
  console.log(item.burnInfo.img);

  return (
    <>
      {showLightbox && (
        <Lightbox url={imageUrl} onClose={() => setShowLightbox(false)} />
      )}
      <ScrollView>
        <OpenURLButton url={supportedURL}>Open Supported URL</OpenURLButton>
        <TouchableOpacity
          style={[style.imageContainer, { padding: BORDER_PADDING / 2 }]}
          onPress={() => setShowLightbox(true)}
        >
          <FullWidthImage url={imageUrl} horizontalPadding={BORDER_PADDING} />
        </TouchableOpacity>
        <View style={style.artistContainer}>
          <Image
            source={{ uri: item.burnInfo.img }}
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
