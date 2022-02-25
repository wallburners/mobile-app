import {StyleSheet} from "react-native";

const style = StyleSheet.create({
  errorContainer: {
    flex: 1,
    flexDirection: "column",
    alignSelf: "center",
    marginVertical: 40,
  },
  errorText: {
    color: "#FFF",
    fontSize: 16,
    fontFamily: "Bebas Neue",
    textAlign: "center",
  },
  errorButton: {
    borderColor: "#FFF",
    borderStyle: "solid",
    borderWidth: 1,
    paddingVertical: 5,
    marginTop: 5,
  },
  errorButtonText: {
    color: "#FFF",
    fontFamily: "Bebas Neue",
    textAlign: "center",
  },
});
export default style;
