// ============================================
// GENESIX - FONCTIONS GÉNÉRALES
// Créé par Jason Aloma 🇨🇩
// ============================================

// Échapper HTML pour éviter les bugs
function genesixEscape(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Formater l'heure : 12:05
function genesixFormatTime(timestamp) {
  const d = new Date(timestamp);
  return d.getHours().toString().padStart(2,"0") + ":" + d.getMinutes().toString().padStart(2,"0");
}

// Coche WhatsApp : ✓ / ✓✓ / ✓✓ bleu
function genesixCheckIcon(status) {
  if (status === "read") return '<span style="color:#53BDEB">✓✓</span>';
  if (status === "delivered") return '<span>✓✓</span>';
  return '<span>✓</span>';
}

// Date du jour : Aujourd'hui, Hier
function genesixDateLabel(timestamp) {
  const today = new Date(); today.setHours(0,0,0,0);
  const d = new Date(timestamp); const day = new Date(d); day.setHours(0,0,0,0);
  const diff = (today - day) / (1000*60*60*24);
  if (diff === 0) return "Aujourd'hui";
  if (diff === 1) return "Hier";
  return d.toLocaleDateString("fr-FR");
}

// Vibration + Son quand message reçu
function genesixNotify() {
  if (navigator.vibrate) navigator.vibrate(80);
}

// Générer ID unique
function genesixUID() {
  return "id_" + Date.now() + "_" + Math.floor(Math.random()*9999);
}

window.genesixEscape = genesixEscape;
window.genesixFormatTime = genesixFormatTime;
window.genesixCheckIcon = genesixCheckIcon;
window.genesixDateLabel = genesixDateLabel;
window.genesixNotify = genesixNotify;
window.genesixUID = genesixUID;
console.log("✅ GENESIX Lib chargée");
