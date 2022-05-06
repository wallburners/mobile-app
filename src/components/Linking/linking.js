const config = {
  screens: {
    Deeplink: {
      path: "deeplink/:nonce",
      parse: {
        nonce: nonce => `${nonce}`,
      },
    },
  },
};
const linking = {
  prefixes: ["wallburners://app"],
  config,
};

export default linking;
