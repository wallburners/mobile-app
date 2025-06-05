export default {
  hello: "hello",
  close: "Close",
  tabs: {
    main: "ARTWORK",
    exclusiveContent: "EXCLUSIVE CONTENT",
    artworkLocation: "LOCATION",
    augmentedReality: "AR",
    epub: "BOOK",
  },
  downloadCertificate: "Authenticity certificate",
  scanQRCode: "Scan a QR code to add an artwork",
  myBurns: "My collection",
  noBurnYet: "No artwork to display, scan a QR code to add one",
  loadingState: {
    fetching: "Validating data access",
    download: "Downloading encrypted data",
    decrypt: "Decrypting"
  },
  confirmDownload: {
    message: (size) => `You are about to download ${size}.`,
    ok: 'Dowload',
    cancel: 'Cancel'
  },
  noExclusiveContents: "No content to display",
  notConnected: "Waiting for internet access ...",
  noAccessToBurn: "Can't access artwork, please try again in 5 seconds",
  exclusiveContentError: "Error while fetching data",
  exclusiveContentMoved: "This artwork has been transferred to another device",
  loadError: "Can't load content",
  refetch: "Try again",
  backToHome: "Back home",
  epub: {
    bookmarkThisPage: "Bookmark this page",
    page: "Page",
  },
};
