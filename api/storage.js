// ============================================
// GENESIX - STORAGE
// Sauvegarde les messages en local + Firebase
// Créé par Jason Aloma 🇨🇩
// ============================================

const GENESIX_STORAGE_KEY = "GENESIX_CHATS_V1";
const GENESIX_USER_KEY = "GENESIX_USER_V1";
const GENESIX_CONTACTS_KEY = "GENESIX_CONTACTS_V1";

// ---------- UTILISATEUR ----------
function genesixGetUser() {
  try {
    let user = JSON.parse(localStorage.getItem(GENESIX_USER_KEY));
    if (!user) {
      user = {
        id: "user_" + Date.now(),
        name: "Jason Aloma",
        phone: "+243 000 000 000",
        avatar: "./assets/default-avatar.png",
        bio: "Créateur de GENESIX 🇨🇩",
        createdAt: new Date().toISOString()
      };
      localStorage.setItem(GENESIX_USER_KEY, JSON.stringify(user));
    }
    return user;
  } catch (e) { return { id: "user_local", name: "Jason Aloma" }; }
}

function genesixSaveUser(user) {
  localStorage.setItem(GENESIX_USER_KEY, JSON.stringify(user));
}

// ---------- CHATS ----------
function genesixGetAllChats() {
  try {
    return JSON.parse(localStorage.getItem(GENESIX_STORAGE_KEY)) || {};
  } catch (e) { return {}; }
}

function genesixSaveAllChats(chats) {
  localStorage.setItem(GENESIX_STORAGE_KEY, JSON.stringify(chats));
}

function genesixGetChatMessages(chatId) {
  const chats = genesixGetAllChats();
  return chats[chatId]?.messages || [];
}

function genesixSaveMessageLocal(chatId, messageObj) {
  const chats = genesixGetAllChats();
  if (!chats[chatId]) {
    chats[chatId] = {
      id: chatId,
      name: chatId,
      messages: [],
      lastMessage: "",
      lastTime: "",
      unread: 0
    };
  }
  chats[chatId].messages.push(messageObj);
  chats[chatId].lastMessage = messageObj.text || "📷 Photo";
  chats[chatId].lastTime = messageObj.time;
  genesixSaveAllChats(chats);
  return messageObj;
}

function genesixClearChat(chatId) {
  const chats = genesixGetAllChats();
  delete chats[chatId];
  genesixSaveAllChats(chats);
}

// ---------- CONTACTS ----------
function genesixGetContacts() {
  try {
    let contacts = JSON.parse(localStorage.getItem(GENESIX_CONTACTS_KEY));
    if (!contacts) {
      contacts = [
        { id: "Jason Aloma", name: "Jason Aloma 🇨🇩", phone: "+243 000 000 000", avatar: "./assets/default-avatar.png", online: true, lastSeen: "En ligne" },
        { id: "Maman", name: "Maman", phone: "+243 000 000 001", avatar: "./assets/default-avatar.png", online: false, lastSeen: "Vu à 11:45" },
        { id: "GENESIX Officiel", name: "GENESIX Officiel ✅", phone: "+243 000 000 002", avatar: "./assets/default-avatar.png", online: true, lastSeen: "En ligne" }
      ];
      localStorage.setItem(GENESIX_CONTACTS_KEY, JSON.stringify(contacts));
    }
    return contacts;
  } catch (e) { return []; }
}

function genesixAddContact(contact) {
  const contacts = genesixGetContacts();
  contacts.push(contact);
  localStorage.setItem(GENESIX_CONTACTS_KEY, JSON.stringify(contacts));
  return contacts;
}

// Export global
window.genesixGetUser = genesixGetUser;
window.genesixSaveUser = genesixSaveUser;
window.genesixGetAllChats = genesixGetAllChats;
window.genesixSaveAllChats = genesixSaveAllChats;
window.genesixGetChatMessages = genesixGetChatMessages;
window.genesixSaveMessageLocal = genesixSaveMessageLocal;
window.genesixClearChat = genesixClearChat;
window.genesixGetContacts = genesixGetContacts;
window.genesixAddContact = genesixAddContact;

console.log("✅ GENESIX Storage chargé");
