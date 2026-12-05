// ============================================
// GENESIX - api/auth.js
// Créé par Jason Aloma 🇨🇩 - Kinshasa
// Firebase: genesix-81b12
// Chemin: api/auth.js
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// --- CONFIG GENESIX - genesix-81b12 ---
const firebaseConfig = {
  apiKey: "AIzaSyC27jn9ieCDcncnhC0FTrhVpgcppGeVDPY",
  authDomain: "genesix-81b12.firebaseapp.com",
  projectId: "genesix-81b12",
  storageBucket: "genesix-81b12.firebasestorage.app",
  messagingSenderId: "510952368030",
  appId: "1:510952368030:web:f4eafb07b6504008a4588f",
  measurementId: "G-9WG19JG7RC"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- LOCAL STORAGE ---
const LS_KEY = "GENESIX_USER_V1";

function saveLocal(userObj) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(userObj)); } catch(e) {}
  return userObj;
}

function getLocalUser() {
  try {
    const u = localStorage.getItem(LS_KEY);
    return u ? JSON.parse(u) : null;
  } catch(e) { return null; }
}

function clearLocal() {
  localStorage.removeItem(LS_KEY);
  sessionStorage.removeItem("genesix_just_logged_out");
}

// --- ERREURS EN FRANÇAIS ---
function friendlyError(err) {
  const code = err.code || "";
  if (code.includes("email-already-in-use")) return "Cet email est déjà utilisé. Connecte-toi.";
  if (code.includes("user-not-found")) return "Aucun compte avec cet email. Crée un compte.";
  if (code.includes("wrong-password") || code.includes("invalid-credential")) return "Email ou mot de passe incorrect.";
  if (code.includes("invalid-email")) return "Email invalide.";
  if (code.includes("weak-password")) return "Mot de passe trop faible. Mets au moins 8 caractères.";
  if (code.includes("too-many-requests")) return "Trop de tentatives. Attends 1 minute.";
  if (code.includes("network")) return "Pas de connexion internet.";
  return err.message || "Erreur inconnue.";
}

// --- CRÉER UN COMPTE ---
async function register({ firstName, lastName, email, password, phone = "", country = "RDC", city = "", gender = "", birthDate = "", countryCode = "+243" }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;
  const fullName = (firstName + " " + lastName).trim() || email.split("@")[0];

  try { await updateProfile(cred.user, { displayName: fullName }); } catch(e) {}

  const username = fullName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"_") + Math.floor(100 + Math.random()*900);

  await setDoc(doc(db, "users", uid), {
    firstName: firstName || "",
    lastName: lastName || "",
    name: fullName,
    username,
    usernameDisplay: fullName,
    email,
    phone: phone ? (countryCode + phone) : "",
    countryCode,
    birthDate,
    gender,
    country,
    city,
    photoURL: "",
    bio: "Salut ! Je suis sur GENESIX 💬",
    points: 100,
    online: true,
    lastSeen: serverTimestamp(),
    lastLogin: serverTimestamp(),
    createdAt: serverTimestamp(),
    creator: "Jason Aloma"
  });

  return saveLocal({ id: uid, name: fullName, email, phone, city, country, username });
}

// --- SE CONNECTER ---
async function login(email, password, remember = true) {
  await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
  const cred = await signInWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;

  let userData = { id: uid, name: email.split("@")[0], email };
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (snap.exists()) {
      const d = snap.data();
      await updateDoc(doc(db, "users", uid), { online: true, lastSeen: serverTimestamp(), lastLogin: serverTimestamp() });
      userData = { id: uid, name: d.name || d.firstName || userData.name, email: d.email || email, phone: d.phone || "", city: d.city || "", country: d.country || "", username: d.username || "" };
    }
  } catch(e) { console.log("Firestore:", e); }

  sessionStorage.removeItem("genesix_just_logged_out");
  return saveLocal(userData);
}

// --- MOT DE PASSE OUBLIÉ ---
async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

// --- SE DÉCONNECTER ---
async function logout() {
  try {
    const u = auth.currentUser;
    if (u) await updateDoc(doc(db, "users", u.uid), { online: false, lastSeen: serverTimestamp() });
  } catch(e) {}
  sessionStorage.setItem("genesix_just_logged_out", "1");
  clearLocal();
  await signOut(auth);
  location.href = "login.html";
}

// --- VÉRIFIER SI CONNECTÉ ---
function isLoggedIn() {
  return !!getLocalUser();
}

// --- PROTÉGER UNE PAGE ---
function requireAuth() {
  onAuthStateChanged(auth, (user) => {
    if (!user && !getLocalUser()) {
      location.replace("login.html");
    }
  });
}

// --- ÉCOUTER L'ÉTAT ---
function onUserChanged(callback) {
  onAuthStateChanged(auth, callback);
}

// --- RÉCUPÉRER TOUS LES UTILISATEURS ---
async function getAllUsers() {
  const snap = await getDocs(collection(db, "users"));
  const users = {};
  snap.forEach(d => { users[d.id] = d.data(); });
  return users;
}

// --- EXPORT ---
export { auth, db, app, register, login, logout, resetPassword, getLocalUser, isLoggedIn, requireAuth, onUserChanged, friendlyError, saveLocal, clearLocal, getAllUsers };

window.GENESIX_AUTH = { auth, db, register, login, logout, resetPassword, getLocalUser, isLoggedIn, requireAuth, onUserChanged, friendlyError, getAllUsers };
