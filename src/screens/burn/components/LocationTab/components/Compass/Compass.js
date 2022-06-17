import React, { useEffect, useState } from "react";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";
import { useRoute } from "@react-navigation/native";
import GetLocation from "react-native-get-location";
import rhumbBearing from "@turf/rhumb-bearing";
import { point } from "@turf/helpers";
import CompassHeading from "react-native-compass-heading";

export default function Compass({}) {
  const { params: item } = useRoute();
  const [compassHeading, setCompassHeading] = useState(0);
  const [location, setLocation] = useState(null);
  const [distance, setDistance] = useState(0);
  const [angle, setAngle] = useState(0);
  let burnAngle = 0;
  let bearing = 0;
  const k = 111.12;
  const degree_update_rate = 3;

  useEffect(() => {
    let isMounted = true;
    CompassHeading.start(degree_update_rate, degree => {
      setCompassHeading(degree.heading - bearing);
    });

    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 15000,
    }).then(location => {
      if (isMounted) {
        setLocation(location);

        const LAr = (Math.PI / 180) * location.latitude;
        const LBr = (Math.PI / 180) * item.burnInfo.lat;
        const x =
          (item.burnInfo.long - location.longitude) * Math.cos((LAr + LBr) / 2);
        const y = location.latitude - item.burnInfo.lat;
        const z = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2));
        const d = k * z;
        setDistance(Math.round(d * 100) / 100);

        const point1 = point([location.longitude, location.latitude]);
        const point2 = point([item.burnInfo.long, item.burnInfo.lat]);
        bearing = rhumbBearing(point1, point2);
        burnAngle = angle - bearing;
      }
    }).catch(error => {
      const { code, message } = error;
      // CANCELLED happens when you switch out of tab too fast
      if (code !== 'CANCELLED') {
        console.warn(code, message);
      }
    });
    /*
            - récupérer la librairie sensors pour accéder au magnetometre du téléphone
            - utiliser la librarie turfjs pour calculer l'angle entre la position du burn et la position actuelle du telephone en
             fonction de l'orientation du magnetometre.
            - répercuter l'angle dans la variable compassHeading et appliquer une transformation de rotate (cf. ci dessous) pour
            faire pointer la flèche dans la bonne direction
        
            * */
    return () => {
      isMounted = false;
      CompassHeading.stop();
    };
  }, []);
  return (
    <View>
      <ImageBackground
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        resizeMode="contain"
        source={require("../../../../../../img/Ellipse.png")}
      >
        <Image
          style={[
            styles.image,
            { transform: [{ rotate: `${360 - compassHeading}deg` }] },
          ]}
          resizeMode="contain"
          source={require("../../../../../../img/compass.png")}
        />
        <Text style={styles.text}>DISTANCE</Text>
        <Text style={styles.text}>{distance} km</Text>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 50,
    alignSelf: "center",
  },
  text: {
    fontFamily: "Bebas neue",
    alignSelf: "center",
    bottom: 10,
    fontSize: 18,
  },
});
