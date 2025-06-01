import { StyleSheet } from "react-native";
import { Dimensions } from "react-native";

const style = StyleSheet.create({
  fullscreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    zIndex: 999, // make sure it's above everything else
    backgroundColor: 'white',
  },
});
export default style;
