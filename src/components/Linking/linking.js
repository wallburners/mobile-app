import Config from '../../utils/Config';

const linking = {
  prefixes: [`${Config.brand}://`],
  config: {
    screens: {
      Deeplink: {
        path: ":path",
      },
    },
  },
};

export default linking;
