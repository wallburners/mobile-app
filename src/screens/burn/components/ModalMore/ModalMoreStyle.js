import {StyleSheet} from "react-native";
import { theme } from "../../../../theme.js";

const style = StyleSheet.create({
  modalContainer: {
    flex: 1,

    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  moreText: {
    color: theme.fontColor,
    fontSize: 32,
  },
  closeContainer: {
    flex: 1,
  },
  innerContainer: {
    backgroundColor: "#242525",
    padding: 20,
  },
  buttonContainer: {},
  button: {
    backgroundColor: "#2C2C2E",
    padding: 15,
    borderRadius: 4,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  text: {
    color: theme.fontColor,
    fontSize: 18,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
export default style;
