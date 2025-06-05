export default {
  hello: "Salut",
  close: "Fermer",
  tabs: {
    main: "BURN",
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
    message: (size) => `Le burn que vous allez télécharger fait ${size}.`,
    ok: 'Télécharger',
    cancel: 'Annuler'
  },
  noExclusiveContents: "Il n'y a pas de contenu à afficher",
  notConnected: "Attente de connexion internet ...",
  noAccessToBurn: "Pas d'accès pour le moment, veuillez réessayer dans 5 secondes",
  exclusiveContentError: "Une erreur est survenue",
  exclusiveContentMoved: "Ce burn a été transféré sur un autre device",
  loadError: "Impossible de charger le contenu",
  refetch: "Réessayer",
  backToHome: "Retour à l'accueil",
  epub: {
    bookmarkThisPage: "Ajouter un signet",
    page: "Page"
  },
};
