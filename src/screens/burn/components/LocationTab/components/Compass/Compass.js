import React, {useEffect, useState} from "react";
import {Image, StyleSheet} from "react-native";

export default function Compass() {
  const [compassHeading, setCompassHeading] = useState(0);

  useEffect(() => {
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
