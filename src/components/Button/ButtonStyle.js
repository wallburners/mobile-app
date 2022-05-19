import { StyleSheet } from "react-native";
import { theme } from "../../utils/theme";

const style = StyleSheet.create({
  button: {
    borderColor: theme.fontColor,
    borderStyle: "solid",
    borderWidth: 1,
    padding: 15,
  },
  text: {
    color: theme.fontColor,
    fontFamily: "Bebas Neue",
    textAlign: "center",
  },
});

export default style;
