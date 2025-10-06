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
  downloadCertificate: "Voir le certificat",
  scanQRCode: `Vous avez acheté un livre sur Papier3.be ?
Scannez le QR code de votre NFTBook pour l’ajouter à votre liseuse.

Il permet de vérifier votre propriété et d’accéder au livre en toute sécurité.`,
  myBurns: "Ma bibliothèque",
  noBurnYet: `Vous avez acheté un livre sur Papier3.be ?
Scannez le QR code de votre NFTBook pour l’ajouter à votre liseuse.

Il permet de vérifier votre propriété et d’accéder au livre en toute sécurité.`,
  loadingState: {
    fetching: "Vérification des droits",
    download: "Téléchargement du livre chiffré",
    decrypt: "Déchiffrement"
  },
  confirmDownload: {
    message: (size) => `Vous allez télécharger ${size}.`,
    ok: 'Télécharger',
    cancel: 'Annuler'
  },
  noExclusiveContents: "Il n'y a pas de contenu à afficher",
  notConnected: "Merci de vous connecter à internet pour continuer...",
  noAccessToBurn: "Pas d'accès pour le moment, veuillez réessayer dans 5 secondes",
  exclusiveContentError: "Une erreur est survenue",
  exclusiveContentMoved: "Ce livre a été transféré sur un autre device",
  loadError: "Impossible de charger le livre",
  refetch: "Réessayer",
  backToHome: "Retour à l'accueil",
  epub: {
    bookmarkThisPage: "Ajouter un signet",
    page: "Page"
  },
};
