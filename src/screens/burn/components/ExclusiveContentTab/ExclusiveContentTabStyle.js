import { StyleSheet } from "react-native";
import { theme } from '../../../../utils/theme';

const style = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  statusContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 2,
  },
  statusText: {
    fontFamily: "Bebas neue",
    color: theme.fontColor,
    fontSize: 22,
    marginBottom: 10,
  },
});
export default style;
