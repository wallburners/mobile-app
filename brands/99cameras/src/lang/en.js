export default {
  hello: "Hello",
  close: "Close",
  tabs: {
    main: "ARTWORK",
    exclusiveContent: "EXCLUSIVE CONTENT",
    artworkLocation: "LOCATION",
    augmentedReality: "AR",
    epub: "BOOK",
  },
  downloadCertificate: "Authenticity certificate",
  scanQRCode: "Scan a QR code to add a collectible",
  myBurns: "My collection",
  noBurnYet: `You have no collectibles on this device yet.
              Scan QR code to add one.`,
  loadingState: {
    fetching: "Validating access",
    download: "Downloading secure data",
    decrypt: "Decrypting"
  },
  confirmDownload: {
    message: (size) => `You are about to download ${size}.`,
    ok: 'Dowload',
    cancel: 'Cancel'
  },
  noExclusiveContents: "No content to display",
  notConnected: "Waiting for connection",
  noAccessToBurn: "Unauthorized Access, try again in 5 seconds",
  exclusiveContentError: "Error while fetching data",
  exclusiveContentMoved: "This collectible was removed from this device",
  loadError: "Cannot load content",
  refetch: "Try again",
  backToHome: "Back",
  epub: {
    bookmarkThisPage: "Bookmark this page",
    page: "Page",
  },
};
