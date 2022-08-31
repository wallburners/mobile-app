export default {
  burnHost: `/burnhost`,
  burnContent: (editionId, rank, pubKey) =>
    `/burnContent/${editionId}/${rank}/0x04${pubKey}`,
};
