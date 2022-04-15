import { StyleSheet } from "react-native";

const style = StyleSheet.create({
  titleContainer: {
    padding: 10,
  },
  title: {
    fontSize: 32,
    fontFamily: "Bebas neue",
    color: "#FFFFFF",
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
    textAlign: "center",
    fontFamily: "Bebas neue",
    color: "#FFF",
    fontSize: 22,
    marginBottom: 10,
  },
  selected: {
    color: "#FF8A00",
    textDecorationLine: "underline",
  },
});

export default style;
