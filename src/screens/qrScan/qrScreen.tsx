import React from "react";
import{
    Stylesheet,
    Text,
    View,
} from 'react-native';
import QRCode from "../../components/QRCode"
import Compass from "../../components/Compass"

function qrScreen() {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <QRCode/>
      </View>
    );
}
export default qrScreen;