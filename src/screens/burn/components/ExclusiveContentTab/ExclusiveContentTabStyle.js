import {Dimensions, StyleSheet} from "react-native";

const style = StyleSheet.create({
  statusContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  statusText: {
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
