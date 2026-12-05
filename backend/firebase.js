// ============================================
// GENESIX - FIREBASE
// Créé par Jason Aloma, développeur congolais 🇨🇩
// Projet: genesix-81b12
// ============================================

const firebaseConfig = {
  apiKey: "AIzaSyC27jn9ieCDcncnhC0FTrhVpgcppGeVDPY",
  authDomain: "genesix-81b12.firebaseapp.com",
  projectId: "genesix-81b12",
  storageBucket: "genesix-81b12.firebasestorage.app",
  messagingSenderId: "510952368030",
  appId: "1:510952368030:web:f4eafb07b6504008a4588f",
  measurementId: "G-9WG19JG7RC"
};

// INITIALISATION
let genesixApp = null;
let genesixDB = null;
let genesixAuth = null;
let genesixStorage = null;

try {
  if (!firebase.apps.length) {
    genesixApp = firebase.initializeApp(firebaseConfig);
  } else {
    genesixApp = firebase.app();
  }

  genesixDB = firebase.firestore();
  genesixAuth = firebase.auth();
  genesixStorage = firebase.storage();

  console.log("✅ GENESIX Firebase connecté : genesix-81b12");

} catch (e) {
  console.error("❌ GENESIX Firebase erreur :", e);
  console.log("⚠️ Mode hors-ligne activé");
}

window.genesixApp = genesixApp;
window.genesixDB = genesixDB;
window.genesixAuth = genesixAuth;
window.genesixStorage = genesixStorage;

function isFirebaseReady() {
  return genesixDB !== null;
}

// Connexion anonyme automatique
async function genesixLoginAnonyme() {
  try {
    if (!genesixAuth) return null;
    if (genesixAuth.currentUser) return genesixAuth.currentUser;
    const result = await genesixAuth.signInAnonymously();
    console.log("✅ Connecté anonyme :", result.user.uid);
    return result.user;
  } catch (e) {
    console.log("Login anonyme échoué, mode local :", e.message);
    return null;
  }
}

// Sauvegarder un message dans Firebase
async function genesixSaveMessageToCloud(chatId, messageObj) {
  if (!isFirebaseReady()) return false;
  try {
    await genesixDB.collection("chats").doc(chatId)
      .collection("messages").add({
        ...messageObj,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        creator: "Jason Aloma"
      });
    return true;
  } catch (e) {
    console.log("Erreur cloud :", e.message);
    return false;
  }
}

// Écouter les nouveaux messages en temps réel comme WhatsApp
function genesixListenMessages(chatId, callback) {
  if (!isFirebaseReady()) return null;
  return genesixDB.collection("chats").doc(chatId)
    .collection("messages")
    .orderBy("createdAt", "asc")
    .onSnapshot((snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === "added") {
          callback(change.doc.data());
        }
      });
    });
}

window.isFirebaseReady = isFirebaseReady;
window.genesixLoginAnonyme = genesixLoginAnonyme;
window.genesixSaveMessageToCloud = genesixSaveMessageToCloud;
window.genesixListenMessages = genesixListenMessages;
