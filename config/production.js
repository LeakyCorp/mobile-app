/**
 * Configuration production - app mobile DémoCorp
 * ⚠️ Dépôt de démonstration pédagogique : toutes les valeurs sont fictives.
 */
module.exports = {
  env: "production",

  // Clé Google Maps (format factice, non enregistrée)
  googleMapsApiKey: "AIzaSyDEMOFAKE1234567890abcdefghijk_12345",

  // Firebase
  firebase: {
    apiKey: "AIzaSyF1REBASE000000000000000000000000000000",
    messagingSenderId: "000000000000",
    projectId: "democorp-prod",
  },

  // API interne
  api: {
    baseUrl: "https://api.democorp.example/v2",
    // ⚠️ à migrer dans le coffre-fort (valeur fictice ci-dessous)
    adminToken: "democorp_admin_9f8e7d6c5b4a3211f0e9d8c7b6a54321",
  },

  sentryDsn: "https://00000000000000000000000000000000@o000000.ingest.sentry.io/0000000",
};
