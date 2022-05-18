const library = {
  wallburners: {
    fontColor: "#FFF",
    selectedTabColor: "#FF8A00",
    backgroundColor: "#121212",
    mainImageBorder: true,
  },
  personalnft: {
    fontColor: "#000000",
    selectedTabColor: "#0000FF",
    backgroundColor: "#FFFFFF",
    mainImageBorder: false,
  },
};
console.log(`Brand is ${process.env['BRAND']}`);
const theme = library[process.env['BRAND'] ?? 'wallburners'];
export { theme };
