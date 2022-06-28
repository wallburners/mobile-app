import { StyleSheet } from "react-native";
import { theme } from '../../utils/theme';

const style = StyleSheet.create({
  titleContainer: {
    padding: 10,
  },
  title: {
    fontSize: 32,
    fontFamily: "Bebas neue",
    color: theme.fontColor,
  },
  loader: {
    fontSize: 16,
    fontFamily: "Bebas neue",
    color: theme.fontColor,
  },
  statusContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  buttonContainer: {
    justifyContent: "space-between",
    marginTop: 30,
    flexDirection: 'row',
    width: "70%",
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
    textAlign: "center",
    fontFamily: "Bebas neue",
    color: theme.fontColor,
    fontSize: 22,
    marginBottom: 10,
  },
  selected: {
    color: theme.selectedTabColor,
    textDecorationLine: "underline",
  },
});

export default style;
