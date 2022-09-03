import {StyleSheet} from "react-native";
import { theme } from "../../utils/theme";

const style = StyleSheet.create({
  container: {
    backgroundColor: "#121212",
    flex: 1,
    position: "relative"
  },
  buttonContainer: {
    position: "absolute",
    top: 60,
    left: 50,
    zIndex: 999,
  },
  closeButton: {
    color: "#FFF",
    fontSize: 22,
  },
});

export default style;
