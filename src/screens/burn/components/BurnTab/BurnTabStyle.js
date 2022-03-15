import { StyleSheet } from "react-native";

const style = StyleSheet.create({
  imageContainer: {
    backgroundColor: "#FFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  shadow: {
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    shadowColor: "black",
    shadowRadius: 4,
    shadowOffset: 5,
    shadowOpacity: 0.5,
    elevation: 8,
  },
  description: {
    marginHorizontal: 10,
  },
  artistContainer: {
    display: "flex",
    flexDirection: "row",
    marginTop: 30,
    marginBottom: 10,
    marginHorizontal: 10,
  },
  artistInformationContainer: {
    marginLeft: 10,
  },
  artistInformationText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  artistRarenessText: {
    color: "#FFF",
  },
  avatarImage: {
    width: 32,
    height: 32,
  },
});
export default style;
