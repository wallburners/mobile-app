import { Dimensions, StyleSheet } from "react-native";

const style = StyleSheet.create({
  imageContainer: {
    width: "100%",
    height: Dimensions.get("screen").height / 1.84,
    textAlign: "center",
    resizeMode: "cover",
  },
  image: {
    width: "100%",
    height: Dimensions.get("screen").height / 2,
    resizeMode: "contain",
    alignSelf: "center",
    borderColor: "white",
    borderWidth: 30,
    paddingVertical: 245,
  },
  description: {
    marginHorizontal: 10,
  },
  artistContainer: {
    display: "flex",
    flexDirection: "row",
    marginTop: 40,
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
