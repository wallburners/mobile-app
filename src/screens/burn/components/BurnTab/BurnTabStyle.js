import { StyleSheet } from "react-native";

const style = StyleSheet.create({
  imageContainer: {
<<<<<<< HEAD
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
=======
    backgroundColor: "#FFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
>>>>>>> 9c144eeb5accb5ad1ad9a16596345f15fa0ca9a1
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
