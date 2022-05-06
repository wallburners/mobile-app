import { StyleSheet } from "react-native";

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 10,
  },
  listContainer: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    color: "#FFF",
  },
  scannerButtonContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  scannerButton: {
    resizeMode: "contain",
    width: 100,
    height: 100,
  },
  title: {
    color: "#FF8A00",
    fontFamily: "Bebas neue",
    fontSize: 40,
  },
});

export default style;
