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
  downloadCertificate: "View certificate",
  scanQRCode: "Scan a QR code to add a package",
  myBurns: "My packages",
  noBurnYet: "No package to display, scan a QR code to add one",
  loadingState: {
    fetching: "Validating data access",
    download: "Downloading encrypted data",
    decrypt: "Decrypting"
  },
  confirmDownload: {
    message: (size) => `You are about to download ${size}.`,
    ok: 'OK',
    cancel: 'Cancel'
  },
  noExclusiveContents: "No content to display",
  notConnected: "Waiting for internet access ...",
  noAccessToBurn: "Can't access package, please try again in 5 seconds",
  exclusiveContentError: "Error while fetching data",
  exclusiveContentMoved: "This package has been transferred to another device",
  loadError: "Can't load content",
  refetch: "Try again",
  backToHome: "Back home",
  epub: {
    bookmarkThisPage: "Bookmark this page",
    page: "Page",
  },
};
