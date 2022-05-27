import Config from '../../utils/Config';

const linking = {
  prefixes: [`${Config.brand}://`, `https://xfer.${Config.domain}/transfer/`],
  config: {
    screens: {
      Deeplink: {
        path: ":path",
      },
    },
  },
};

export default linking;
