import { StyleSheet } from "react-native";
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
    width: 20,
    height: 20,
    zIndex: 999,
  },
  closeButton: {
    color: "#FFF",
    fontSize: 22,
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});

export default style;
