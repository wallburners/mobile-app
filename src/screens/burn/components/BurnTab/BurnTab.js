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
import React, {useState} from "react";
import style from "./BurnTabStyle";
import Avatar from "../../../../img/avatar_big.png";

export default function BurnTab({item}) {
  const [showLightbox, setShowLightbox] = useState(false);
  const imageUrl = item.burnInfo.editions[0].img;

  return (
    <>
      {showLightbox && (
        <Lightbox url={imageUrl} onClose={() => setShowLightbox(false)} />
      )}
      <ScrollView>
        <TouchableOpacity onPress={() => setShowLightbox(true)}>
          <ImageBackground
            source={{uri: imageUrl}}
            resizeMode="cover"
            style={style.imageContainer}
            blurRadius={10}>
            <Image source={{uri: imageUrl}} style={style.image} />
          </ImageBackground>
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
            source={{html: item.burnInfo.description}}
            tagsStyles={{body: {color: "#FFF"}}}
          />
        </View>
      </ScrollView>
    </>
  );
}
