import React, {useEffect, useState} from "react";
import {Image, StyleSheet, View, Text} from "react-native";
import {useRoute} from "@react-navigation/native";
import {magnetometer} from "react-native-sensors";
import GetLocation from "react-native-get-location";
import {rhumbBearing, point} from "@turf/turf";

export default function Compass({}) {
  const {params} = useRoute();
  const item = params.item;
  const [compassHeading, setCompassHeading] = useState(0);
  const [location, setLocation] = useState(null);
  const [distance, setDistance] = useState(0);
  const k = 111.12;

  const point1 = point([location.latitude, location.longitude]);
  const point2 = point([item.burnInfo.lat, item.burnInfo.long]);
  const Bearing = rhumbBearing(point1, point2);
  console.log("BEARING " + Bearing);

  const subscription = magnetometer.subscribe(({x, y, z, timestamp}) => {
    let angle = (Math.atan2(x, y) * 180) / Math.PI + (360 % 360);
    setCompassHeading(Math.round(angle));
  });

  useEffect(() => {
    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 15000,
    })
      .then(location => {
        setLocation(location);
        console.log(
          "USER LAT : " +
            location.latitude +
            " USER LONG : " +
            location.longitude,
        );

        const LAr = (Math.PI / 180) * location.latitude;
        const LBr = (Math.PI / 180) * item.burnInfo.lat;
        const x =
          (item.burnInfo.long - location.longitude) * Math.cos((LAr + LBr) / 2);
        const y = location.latitude - item.burnInfo.lat;
        const z = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2));
        const d = k * z;
        setDistance(Math.round(d));
        console.log("Distance : " + distance);
      })
      .catch(error => {
        const {code, message} = error;
        console.warn(code, message);
      });

    console.log(
      "BURN LAT : " + item.burnInfo.lat + " BURN LONG : " + item.burnInfo.long,
    );

    /*
    - récupérer la librairie sensors pour accéder au magnetometre du téléphone
    - utiliser la librarie turfjs pour calculer l'angle entre la position du burn et la position actuelle du telephone en
     fonction de l'orientation du magnetometre.
    - répercuter l'angle dans la variable compassHeading et appliquer une transformation de rotate (cf. ci dessous) pour
    faire pointer la flèche dans la bonne direction

    * */
  }, []);
  return (
    <View>
      <Image
        style={[
          styles.image,
          {transform: [{rotate: `${360 - compassHeading}deg`}]},
        ]}
        resizeMode="contain"
        source={require("../../../../../../img/compass.png")}
      />
      <Text style={{color: "red", alignSelf: "center"}}>
        DISTANCE{"\n"}
        {distance}km
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 100,
    alignSelf: "center",
  },
});
