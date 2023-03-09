import {StyleSheet} from "react-native";
import { theme } from "../../../../utils/theme";

const style = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: "contain",
  },
  textContainer: {
    marginLeft: 10,
    flexGrow: 1,
    width: 0,
  },
  title: {
    color: theme.fontColor,
    fontFamily: "Bebas neue",
    fontSize: 20,
  },
  name: {
    color: theme.fontColor,
    fontSize: 14,
  },
});
export default style;
