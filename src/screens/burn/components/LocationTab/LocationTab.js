import MapView, {Marker, PROVIDER_GOOGLE} from "react-native-maps";
import {StyleSheet, View} from "react-native";
import React from "react";
import Compass from "./components/Compass/Compass";

const LocationTab = ({item}) => {
  return (
    <View style={{flex: 1, position: "relative"}}>
      <MapView
        style={{
          flex: 1,
        }}
        provider={PROVIDER_GOOGLE}
        customMapStyle={[
          {
            featureType: "all",
            stylers: [
              {
                saturation: -100,
              },
            ],
          },
          {
            elementType: "labels.icon",
            stylers: [
              {
                visibility: "off",
              },
            ],
          },
        ]}
        initialRegion={{
          latitude: item.burnInfo.lat,
          longitude: item.burnInfo.long,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}>
        <Marker
          coordinate={{
            latitude: item.burnInfo.lat,
            longitude: item.burnInfo.long,
          }}
          image={require("../../../../img/you-are-here.png")} //PARIS-SUNDAY.png
        />
      </MapView>
      <View
        style={{
          position: "absolute",
          bottom: 5,
          height: 100,
          width: "100%",
        }}>
        <Compass />
      </View>
    </View>
  );
};
LocationTab.visible = ({item}) => item.burnInfo.lat !== undefined;

export default LocationTab;
