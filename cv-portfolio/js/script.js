// ==========================================================
// PROJET 1 : CV / PORTFOLIO
// 1. Mode sombre / clair    2. Validation du formulaire
// ==========================================================

// ---------- 1. Mode sombre / clair ----------

const boutonTheme = document.getElementById("bouton-theme");
let theme = "clair";

// Applique le thème choisi : classe sur le body + texte du bouton
function appliquerTheme(nouveauTheme) {
  theme = nouveauTheme;

  if (theme === "sombre") {
    document.body.classList.add("sombre");
    boutonTheme.textContent = "Mode clair";
  } else {
    document.body.classList.remove("sombre");
    boutonTheme.textContent = "Mode sombre";
  }
}

// Passe d'un thème à l'autre et mémorise le choix
function changerTheme() {
  if (theme === "clair") {
    appliquerTheme("sombre");
  } else {
    appliquerTheme("clair");
  }
  localStorage.setItem("theme-cv", theme);
}

boutonTheme.addEventListener("click", changerTheme);

// Au chargement : on reprend le thème mémorisé lors de la dernière visite
if (localStorage.getItem("theme-cv") === "sombre") {
  appliquerTheme("sombre");
}

// ---------- 2. Validation du formulaire de contact ----------

const formulaire = document.getElementById("formulaire-contact");
const champNom = document.getElementById("nom");
const champEmail = document.getElementById("email");
const champMessage = document.getElementById("message");
const confirmation = document.getElementById("confirmation");

// Texte, puis @, puis texte, puis un point, puis au moins 2 caractères
const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Affiche un message d'erreur sous un champ (ou l'efface si le message est vide)
function afficherErreur(champ, message) {
  const zoneErreur = document.getElementById("erreur-" + champ.id);
  zoneErreur.textContent = message;

  if (message === "") {
    champ.classList.remove("invalide");
  } else {
    champ.classList.add("invalide");
  }
}

// Les trois fonctions suivantes renvoient true si le champ est correct
function verifierNom() {
  if (champNom.value.trim().length < 2) {
    afficherErreur(champNom, "Écrivez votre nom (2 caractères minimum).");
    return false;
  }
  afficherErreur(champNom, "");
  return true;
}

function verifierEmail() {
  if (!formatEmail.test(champEmail.value.trim())) {
    afficherErreur(champEmail, "Écrivez une adresse complète, par exemple nom@exemple.com.");
    return false;
  }
  afficherErreur(champEmail, "");
  return true;
}

function verifierMessage() {
  if (champMessage.value.trim().length < 10) {
    afficherErreur(champMessage, "Écrivez un message d'au moins 10 caractères.");
    return false;
  }
  afficherErreur(champMessage, "");
  return true;
}

formulaire.addEventListener("submit", function (event) {
  // Empêche le rechargement de la page
  event.preventDefault();

  // On appelle les trois fonctions pour afficher toutes les erreurs d'un coup
  const nomCorrect = verifierNom();
  const emailCorrect = verifierEmail();
  const messageCorrect = verifierMessage();

  if (nomCorrect && emailCorrect && messageCorrect) {
    confirmation.textContent = "Merci " + champNom.value.trim() +
      ", votre message est valide. Ce site n'a pas de serveur : le message n'est pas envoyé.";
    formulaire.reset();
  } else {
    confirmation.textContent = "";
  }
});
