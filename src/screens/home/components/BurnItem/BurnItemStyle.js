import {StyleSheet} from "react-native";

const style = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
  textContainer: {
    marginLeft: 10,
    flexWrap: "wrap",
  },
  title: {
    color: "#FFF",
    fontFamily: "Bebas neue",
    fontSize: 20,
  },
  name: {
    color: "#FFF",
    fontSize: 14,
  },
});
export default style;
