import React from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Button from "../../../../../../components/Button/Button";
import { useTranslation } from "../../../../../../context/LanguageContext";
import style from "./PdfStyle";

export default function Pdf({ path }) {
  const translation = useTranslation();
  const navigation = useNavigation();

  return (

    <View style={style.buttonContainer}>
      <Button
        label={translation.downloadCertificate}
        onPress={() => navigation.navigate(
          'Modal',
          {path, type: 'pdf'},
        )}
      />
    </View>
  );
}
