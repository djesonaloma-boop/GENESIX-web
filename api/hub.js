// ============================================
// GENESIX - HUB
// Envoie, reçoit, double coche, temps réel
// Créé par Jason Aloma 🇨🇩
// ============================================

let genesixCurrentChatId = null;
let genesixUnsubscribe = null;

// Créer un message format WhatsApp
function genesixCreateMessage(text, type = "text", sender = "me") {
  const now = new Date();
  return {
    id: "msg_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    text: text,
    type: type, // text, image, voice
    sender: sender, // me ou other
    time: now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0"),
    timestamp: now.getTime(),
    status: sender === "me" ? "sent" : "read", // sent, delivered, read
    creator: "Jason Aloma"
  };
}

// ENVOYER un message
async function genesixSendMessage(chatId, text) {
  if (!text || !text.trim()) return null;
  if (text.length > GENESIX_CONFIG.maxMessageLength) text = text.slice(0, GENESIX_CONFIG.maxMessageLength);

  const msg = genesixCreateMessage(text.trim(), "text", "me");

  // 1. Sauvegarde locale
  genesixSaveMessageLocal(chatId, msg);

  // 2. Envoie vers Firebase (Cloud)
  if (typeof genesixSaveMessageToCloud === "function") {
    await genesixSaveMessageToCloud(chatId, msg);
  }

  // 3. Simule double coche après 1 sec
  setTimeout(() => {
    genesixUpdateMessageStatus(chatId, msg.id, "delivered");
    if (typeof genesixRenderMessages === "function") genesixRenderMessages(chatId);
  }, 800);

  // 4. Simule lecture + réponse auto si c'est GENESIX Officiel
  if (chatId === "GENESIX Officiel") {
    setTimeout(() => {
      genesixUpdateMessageStatus(chatId, msg.id, "read");
      const reply = genesixCreateMessage("Salut Patron 👋 Je suis GENESIX, créé par Jason Aloma 🇨🇩. Ton message est bien reçu !", "text", "other");
      genesixSaveMessageLocal(chatId, reply);
      if (typeof genesixRenderMessages === "function") genesixRenderMessages(chatId);
      if (typeof genesixRenderChatList === "function") genesixRenderChatList();
    }, 1500);
  }

  return msg;
}

// Mettre à jour le statut : sent -> delivered -> read (✓✓ bleu)
function genesixUpdateMessageStatus(chatId, msgId, newStatus) {
  const chats = genesixGetAllChats();
  if (!chats[chatId]) return;
  const msg = chats[chatId].messages.find(m => m.id === msgId);
  if (msg) {
    msg.status = newStatus;
    genesixSaveAllChats(chats);
  }
}

// RECEVOIR / ÉCOUTER en temps réel
function genesixStartListening(chatId) {
  genesixCurrentChatId = chatId;

  // Arrête l'ancien écouteur
  if (genesixUnsubscribe) genesixUnsubscribe();

  // Écoute Firebase
  if (typeof genesixListenMessages === "function" && typeof isFirebaseReady === "function" && isFirebaseReady()) {
    genesixUnsubscribe = genesixListenMessages(chatId, (cloudMsg) => {
      // Évite les doublons
      const localMsgs = genesixGetChatMessages(chatId);
      const exists = localMsgs.some(m => m.id === cloudMsg.id);
      if (!exists && cloudMsg.sender !== "me") {
        genesixSaveMessageLocal(chatId, cloudMsg);
        if (typeof genesixRenderMessages === "function") genesixRenderMessages(chatId);
      }
    });
    console.log("✅ GENESIX écoute en temps réel :", chatId);
  }
}

function genesixStopListening() {
  if (genesixUnsubscribe) genesixUnsubscribe();
  genesixUnsubscribe = null;
}

window.genesixCreateMessage = genesixCreateMessage;
window.genesixSendMessage = genesixSendMessage;
window.genesixUpdateMessageStatus = genesixUpdateMessageStatus;
window.genesixStartListening = genesixStartListening;
window.genesixStopListening = genesixStopListening;

console.log("✅ GENESIX Hub chargé - Prêt à envoyer comme WhatsApp");
