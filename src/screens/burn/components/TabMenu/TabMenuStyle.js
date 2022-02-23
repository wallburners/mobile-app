import {StyleSheet} from "react-native";

const style = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#121212",
  },
  text: {
    fontFamily: "Bebas neue",
    color: "#FFF",
    fontSize: 18,
  },
  selected: {
    color: "#FF8A00",
    textDecorationLine: "underline",
  },
});
export default style;
