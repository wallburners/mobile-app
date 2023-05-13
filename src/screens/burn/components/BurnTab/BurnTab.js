import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import RenderHtml from "react-native-render-html";
import { useNavigation } from "@react-navigation/native";
import React, { useState, useCallback } from "react";
import style from "./BurnTabStyle";
import FullWidthImage from "../../../../components/FullWithImage/FullWithImage";
import { theme } from '../../../../utils/theme';

const BORDER_PADDING = theme.mainImageBorder ? 30 : 0;

const BurnTab = ({ item, files }) => {
  const navigation = useNavigation();
  const mainFile = files.filter((f) => f.type === 'default-img')[0] ?? files[0];
  const imageUrl = mainFile.path;

  return (
    <>
      <ScrollView>
        <TouchableOpacity
          style={[style.imageContainer, { padding: BORDER_PADDING / 2 }]}
          onPress={() => navigation.navigate(
            'Modal',
            {path: `file://${imageUrl}`},
          )}
        >
          <FullWidthImage url={`file://${imageUrl}`} horizontalPadding={BORDER_PADDING} />
        </TouchableOpacity>
        <View style={style.artistAndProfileContainer}>
          <View style={style.artistContainer}>
            { item.burnInfo.artists?.[0] && (
              <Image
                source={{ uri: item.burnInfo.artists[0].img }}
                style={style.avatarImage}
              />
            )}
            <View style={style.artistInformationContainer}>
              { item.burnInfo.artists?.[0] && (
                <Text style={style.artistInformationText}>
                  {item.burnInfo.artists[0].name}
                </Text>
              )}
              <Text style={style.artistRarenessText}>
                {item.burnInfo.editions[0].rarenesscode}
              </Text>
            </View>
          </View>
          { item.burnInfo.editions[0].profileimg ? (
            <View style={style.profileContainer}>
              <Image
                source={{ uri: item.burnInfo.editions[0].profileimg }}
                style={style.profileImage}
              />
            </View>
          ) : null}
        </View>
        <View style={style.description}>
          <RenderHtml
            contentWidth={200}
            source={{ html: item.burnInfo.description }}
            tagsStyles={{
              body: { color: theme.fontColor },
              a: {
                color: theme.selectedTabColor,
                textDecorationColor: theme.selectedTabColor,
              }
            }}
          />
        </View>
      </ScrollView>
    </>
  );
}
BurnTab.visible = ({ item, files }) => {
  return true;
}

export default BurnTab;
