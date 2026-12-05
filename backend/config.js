// ============================================
// GENESIX - CONFIG PRINCIPALE
// Créé par Jason Aloma, développeur congolais 🇨🇩
// ============================================

const GENESIX_CONFIG = {
  appName: "GENESIX",
  version: "1.0.0",
  creator: "Jason Aloma",
  creatorTitle: "Développeur congolais 🇨🇩",
  country: "RDC 🇨🇩",
  language: "fr",

  // Design WhatsApp
  theme: {
    primary: "#075E54",
    primaryLight: "#128C7E",
    bubbleMe: "#DCF8C6",
    bubbleOther: "#FFFFFF",
    background: "#ECE5DD",
    header: "#075E54"
  },

  maxMessageLength: 5000,
  maxImageSize: 5 * 1024 * 1024,
  maxAudioLength: 60,

  features: {
    chat: true,
    statut: true,
    appels: true,
    vocal: true,
    image: true,
    doubleCoche: true,
    enLigne: true
  }
};

window.GENESIX_CONFIG = GENESIX_CONFIG;
console.log("✅ GENESIX Config chargé - Par Jason Aloma 🇨🇩");
