import { StyleSheet } from "react-native";

const style = StyleSheet.create({
  imageContainer: {
    backgroundColor: "#FFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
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
    borderRadius: 20,
  },
});
export default style;
