import {StyleSheet} from "react-native";
import { theme } from '../../../../../../utils/theme';

const style = StyleSheet.create({
  errorContainer: {
    flex: 1,
    flexDirection: "column",
    alignSelf: "center",
    marginVertical: 40,
  },
  errorText: {
    color: theme.fontColor,
    fontSize: 16,
    fontFamily: "Bebas Neue",
    textAlign: "center",
  },
  errorButton: {
    borderColor: theme.fontColor,
    borderStyle: "solid",
    borderWidth: 1,
    paddingVertical: 5,
    marginTop: 5,
  },
  errorButtonText: {
    color: theme.fontColor,
    fontFamily: "Bebas Neue",
    textAlign: "center",
  },
});
export default style;
