import Config from '../../utils/Config';

const linking = {
  prefixes: [`${Config.scheme ?? Config.brand}://`, `https://xfer.${Config.domain}/transfer/`],
  config: {
    screens: {
      Deeplink: {
        path: ":path",
      },
    },
  },
};
console.debug('Linking config', linking);

export default linking;
