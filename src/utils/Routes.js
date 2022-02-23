export default {
  burn: burnId => `/burn/${burnId}`,
  burnHost: burnId => `/burnhost/${burnId}`,
  burnContent: (burnId, pubKey) => `/burnContent/${burnId}/0x04${pubKey}`,
};
