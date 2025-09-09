import {StyleSheet} from "react-native";
import { theme } from "../../utils/theme";

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.backgroundColor,
    padding: 10,
  },
  listContainer: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    color: theme.fontColor,
    textAlign: "center",
  },
  scannerButtonContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  scannerButton: {
    resizeMode: "contain",
    width: 100,
    height: 100,
  },
  title: {
    color: theme.selectedTabColor,
    fontFamily: "Bebas neue",
    fontSize: 20,
  },
});

export default style;
