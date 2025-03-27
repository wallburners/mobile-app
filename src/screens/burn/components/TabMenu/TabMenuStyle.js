import {StyleSheet} from "react-native";
import { theme } from '../../../../utils/theme';

const style = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: theme.backgroundColor,
  },
  text: {
    fontFamily: "Bebas neue",
    color: theme.fontColor,
    fontSize: 18,
    padding: 10,
  },
  selected: {
    color: theme.selectedTabColor,
    textDecorationLine: "underline",
  },
});
export default style;
