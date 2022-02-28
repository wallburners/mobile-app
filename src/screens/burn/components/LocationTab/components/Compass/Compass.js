import React, {useEffect, useState} from "react";
import {Image, StyleSheet} from "react-native";
import {magnetometer} from "react-native-sensors";
import GetLocation from "react-native-get-location";

export default function Compass({item}) {
  const [compassHeading, setCompassHeading] = useState(0);
  const [location, setLocation] = useState(null);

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
        console.log(location.altitude);
      })
      .catch(error => {
        const {code, message} = error;
        console.warn(code, message);
      });
    /*
    - récupérer la librairie sensors pour accéder au magnetometre du téléphone
    - utiliser la librarie turfjs pour calculer l'angle entre la position du burn et la position actuelle du telephone en
     fonction de l'orientation du magnetometre.
    - répercuter l'angle dans la variable compassHeading et appliquer une transformation de rotate (cf. ci dessous) pour
    faire pointer la flèche dans la bonne direction

    * */
  }, []);
  return (
    <Image
      style={[
        styles.image,
        {transform: [{rotate: `${360 - compassHeading}deg`}]},
      ]}
      resizeMode="contain"
      source={require("../../../../../../img/compass.png")}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: 100,
    alignSelf: "center",
  },
});
