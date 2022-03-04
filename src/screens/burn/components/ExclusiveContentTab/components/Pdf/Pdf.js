import React from "react";
import { Share, View } from "react-native";
import RNFS from "react-native-fs";
import Button from "../../../../../../components/Button/Button";
import { useTranslation } from "../../../../../../context/LanguageContext";
import style from "./PdfStyle";

export default function Pdf({ path }) {
  const translation = useTranslation();

  async function handleDownloadPdf() {
    const certificateBase64 = await RNFS.readFile(path, "base64");
    return await Share.share({
      url: `data:application/pdf;base64,${certificateBase64}`,
    });
  }

  return (
    <View style={style.buttonContainer}>
      <Button
        label={translation.downloadCertificate}
        onPress={handleDownloadPdf}
      />
    </View>
  );
}
