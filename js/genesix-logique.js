‎// ============================================
‎// GENESIX - LOGIQUE PRINCIPALE
‎// Créé par Jason Aloma 🇨🇩
‎// ============================================
‎
‎let currentChat = null;
‎
‎document.addEventListener("DOMContentLoaded", () => {
‎  genesixLoginAnonyme();
‎  genesixRenderChatList();
‎  setupTabs();
‎  setupComposer();
‎});
‎
‎// ONGLETS
‎function setupTabs() {
‎  document.querySelectorAll(".tab").forEach(btn => {
‎    btn.onclick = () => {
‎      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
‎      btn.classList.add("active");
‎      const tab = btn.dataset.tab;
‎      document.getElementById("chatsPage").classList.toggle("hidden", tab !== "chats");
‎      document.getElementById("statutPage").classList.toggle("hidden", tab !== "statut");
‎      document.getElementById("appelsPage").classList.toggle("hidden", tab !== "appels");
‎      document.getElementById("chatPage").classList.add("hidden");
‎    };
‎  });
‎}
‎
‎// LISTE DES DISCUSSIONS
‎function genesixRenderChatList() {
‎  const list = document.getElementById("chatList");
‎  if (!list) return;
‎  const contacts = genesixGetContacts();
‎  const chats = genesixGetAllChats();
‎  list.innerHTML = contacts.map(c => {
‎    const chat = chats[c.id];
‎    const last = chat?.lastMessage || "Clique pour discuter avec " + c.name;
‎    const time = chat?.lastTime || "";
‎    return `
‎    <div class="chat-item" onclick="openChat('${c.id}')">
‎      <img src="${c.avatar}" onerror="this.src='https://i.pravatar.cc/100?u=${c.id}'">
‎      <div><b>${genesixEscape(c.name)}</b><small>${genesixEscape(last)}</small></div>
‎      <span>${time}</span>
‎    </div>`;
‎  }).join("");
‎}
‎
‎// OUVRIR UN CHAT
‎function openChat(chatId) {
‎  currentChat = chatId;
‎  const contacts = genesixGetContacts();
‎  const contact = contacts.find(c => c.id === chatId) || { name: chatId, avatar: "" };
‎  document.getElementById("chatName").textContent = contact.name;
‎  document.getElementById("chatsPage").classList.add("hidden");
‎  document.getElementById("chatPage").classList.remove("hidden");
‎  genesixStartListening(chatId);
‎  genesixRenderMessages(chatId);
‎}
‎
‎function backToChats() {
‎  genesixStopListening();
‎  currentChat = null;
‎  document.getElementById("chatPage").classList.add("hidden");
‎  document.getElementById("chatsPage").classList.remove("hidden");
‎  genesixRenderChatList();
‎}
‎
‎// AFFICHER LES MESSAGES
‎function genesixRenderMessages(chatId) {
‎  const box = document.getElementById("messages");
‎  if (!box) return;
‎  const msgs = genesixGetChatMessages(chatId);
‎  if (msgs.length === 0) {
‎    box.innerHTML = `<div class="welcome"><h1>👋 ${genesixEscape(chatId)}</h1><p>GENESIX - Créé par Jason Aloma 🇨🇩<br>Envoie ton premier message !</p></div>`;
‎    return;
‎  }
‎  box.innerHTML = msgs.map(m => `
‎    <div class="msg ${m.sender === "me" ? "me" : "other"}">
‎      <div>${genesixEscape(m.text)}</div>
‎      <div class="meta"><span>${m.time}</span>${m.sender === "me" ? genesixCheckIcon(m.status) : ""}</div>
‎    </div>`).join("");
‎  box.scrollTop = box.scrollHeight;
‎}
‎
‎// ENVOYER
‎function setupComposer() {
‎  const input = document.getElementById("prompt");
‎  const sendBtn = document.getElementById("send");
‎  if (!input || !sendBtn) return;
‎
‎  const doSend = async () => {
‎    if (!currentChat) { alert("Choisis d'abord une discussion !"); return; }
‎    const text = input.value;
‎    input.value = "";
‎    await genesixSendMessage(currentChat, text);
‎    genesixRenderMessages(currentChat);
‎    genesixRenderChatList();
‎  };
‎
‎  sendBtn.onclick = doSend;
‎  input.addEventListener("keydown", e => {
‎    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); doSend(); }
‎  });
‎}
‎
‎function newChat() {
‎  const name = prompt("Nom du nouveau contact :");
‎  if (!name) return;
‎  genesixAddContact({ id: name, name: name, phone: "", avatar: "./assets/default-avatar.png", online: true, lastSeen: "En ligne" });
‎  genesixRenderChatList();
‎  openChat(name);
‎}
‎
‎window.openChat = openChat;
‎window.backToChats = backToChats;
‎window.newChat = newChat;
‎window.genesixRenderMessages = genesixRenderMessages;
‎window.genesixRenderChatList = genesixRenderChatList;
‎
