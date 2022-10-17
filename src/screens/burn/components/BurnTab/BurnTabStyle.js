import { StyleSheet } from "react-native";
import { theme } from '../../../../utils/theme';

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
  artistAndProfileContainer: {
    display: "flex",
    flexDirection: "row",
    marginTop: 30,
    marginBottom: 10,
    marginHorizontal: 10,
    justifyContent: "space-between",
    alignItems: "center",
  },
  artistContainer: {
    display: "flex",
    flexDirection: "row",
  },
  artistInformationContainer: {
    marginLeft: 10,
  },
  artistInformationText: {
    color: theme.fontColor,
    fontWeight: "bold",
  },
  artistRarenessText: {
    color: theme.fontColor,
  },
  avatarImage: {
    width: 32,
    height: 32,
    borderRadius: 20,
  },
  profileImage: {
    width: 80,
    height: 80,
  },
});
export default style;
