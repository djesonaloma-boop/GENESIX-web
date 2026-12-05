// ============================================
// GENESIX - CONFIG API
// Créé par Jason Aloma 🇨🇩
// ============================================

const GENESIX_API = {
  baseURL: "https://genesix-81b12.firebaseapp.com/api",

  endpoints: {
    sendMessage: "/messages/send",
    getMessages: "/messages/get",
    getChats: "/chats/list",
    uploadImage: "/upload/image",
    uploadVoice: "/upload/voice",
    getContacts: "/contacts/list",
    updateStatus: "/status/update"
  },

  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "X-GENESIX-App": "GENESIX-1.0",
    "X-GENESIX-Creator": "Jason Aloma"
  },

  timeout: 10000
};

window.GENESIX_API = GENESIX_API;
console.log("✅ GENESIX API Config chargé");
