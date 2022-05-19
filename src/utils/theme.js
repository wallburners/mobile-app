import Config from './Config';

const library = {
  wallburners: {
    fontColor: "#FFF",
    selectedTabColor: "#FF8A00",
    backgroundColor: "#121212",
    mainImageBorder: true,
  },
  personalnft: {
    fontColor: "#000000",
    selectedTabColor: "#000000",
    backgroundColor: "#FFFFFF",
    mainImageBorder: false,
  },
};
console.log(`Theme from brand ${Config.brand}`);
const theme = library[Config.brand];
export { theme };
