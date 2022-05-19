import {StyleSheet} from "react-native";
import { theme } from '../../../../utils/theme';

const style = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: theme.backgroundColor,
  },
  text: {
    fontFamily: "Bebas neue",
    color: theme.fontColor,
    fontSize: 18,
  },
  selected: {
    color: theme.selectedTabColor,
    textDecorationLine: "underline",
  },
});
export default style;
