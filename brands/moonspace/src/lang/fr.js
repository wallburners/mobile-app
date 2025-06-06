export default {
  hello: "Salut",
  close: "Fermer",
  tabs: {
    main: "OEUVRE",
    exclusiveContent: "CONTENU EXCLUSIF",
    artworkLocation: "EMPLACEMENT",
    augmentedReality: "AR",
    epub: "LIVRE",
  },
  downloadCertificate: "Voir le certificat d'authenticité",
  scanQRCode: "Scanner un QR code pour ajouter une oeuvre",
  myBurns: "Ma collection",
  noBurnYet: "Aucune oeuvre à afficher, scanner un QR code pour en ajouter une",
  loadingState: {
    fetching: "Vérification des droits",
    download: "Téléchargement du contenu chiffré",
    decrypt: "Déchiffrement"
  },
  confirmDownload: {
    message: (size) => `L'oeuvre  que vous allez télécharger fait ${size}.`,
    ok: 'Télécharger',
    cancel: 'Annuler'
  },
  noExclusiveContents: "Il n'y a pas de contenu à afficher",
  notConnected: "Attente de connexion internet ...",
  noAccessToBurn: "Pas d'accès pour le moment, veuillez réessayer dans 5 secondes",
  exclusiveContentError: "Une erreur est survenue",
  exclusiveContentMoved: "Cette oeuvre a été transférée sur un autre device",
  loadError: "Impossible de charger le contenu",
  refetch: "Réessayer",
  backToHome: "Retour à l'accueil",
  epub: {
    bookmarkThisPage: "Ajouter un signet",
    page: "Page",
  },
};
