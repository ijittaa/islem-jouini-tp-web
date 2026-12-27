// PROJET 2 : RESTAURANT LA KHABIA
// 1. Menu hamburger    2. Validation de la réservation

// ---------- 1. menu hamburger ----------

const boutonMenu = document.getElementById("bouton-menu");
const navigation = document.getElementById("navigation");
const liensMenu = document.querySelectorAll("#navigation a");
let menuOuvert = false;

function ouvrirMenu() {
  menuOuvert = true;
  navigation.classList.add("ouvert");
  boutonMenu.classList.add("ouvert");
  // informations lues par les lecteurs d'écran
  boutonMenu.ariaExpanded = "true";
  boutonMenu.ariaLabel = "Fermer le menu";
}

function fermerMenu() {
  menuOuvert = false;
  navigation.classList.remove("ouvert");
  boutonMenu.classList.remove("ouvert");
  boutonMenu.ariaExpanded = "false";
  boutonMenu.ariaLabel = "Ouvrir le menu";
}

boutonMenu.addEventListener("click", function () {
  if (menuOuvert) {
    fermerMenu();
  } else {
    ouvrirMenu();
  }
});

liensMenu.forEach(function (lien) {
  lien.addEventListener("click", fermerMenu);
});


document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    fermerMenu();
  }
});

// ---------- 2.validation de la réservation ----------

const formulaire = document.getElementById("formulaire-reservation");
const champNom = document.getElementById("nom");
const champDate = document.getElementById("date");
const champPersonnes = document.getElementById("personnes");
const confirmation = document.getElementById("confirmation");

const PERSONNES_MAX = 12;
const LUNDI = 1;

function afficherErreur(champ, message) {
  const zoneErreur = document.getElementById("erreur-" + champ.id);
  zoneErreur.textContent = message;

  if (message === "") {
    champ.classList.remove("invalide");
  } else {
    champ.classList.add("invalide");
  }
}


function creerDate(texte) {
  const morceaux = texte.split("-");
  return new Date(Number(morceaux[0]), Number(morceaux[1]) - 1, Number(morceaux[2]));
}

function verifierNom() {
  const nom = champNom.value.trim();
  const contientUnChiffre = /[0-9]/;

  if (nom.length < 2) {
    afficherErreur(champNom, "Écrivez votre nom (2 caractères minimum).");
    return false;
  }
  if (contientUnChiffre.test(nom)) {
    afficherErreur(champNom, "Le nom ne doit pas contenir de chiffres.");
    return false;
  }
  afficherErreur(champNom, "");
  return true;
}

function verifierDate() {
  if (champDate.value === "") {
    afficherErreur(champDate, "Choisissez une date.");
    return false;
  }

  const dateChoisie = creerDate(champDate.value);
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0); 

  if (dateChoisie < aujourdhui) {
    afficherErreur(champDate, "Cette date est passée. Choisissez aujourd'hui ou un jour suivant.");
    return false;
  }
  if (dateChoisie.getDay() === LUNDI) {
    afficherErreur(champDate, "Le restaurant est fermé le lundi. Choisissez un autre jour.");
    return false;
  }
  afficherErreur(champDate, "");
  return true;
}

function verifierPersonnes() {
  const nombre = Number(champPersonnes.value);
  const estEntier = Math.floor(nombre) === nombre;

  if (nombre < 1 || nombre > PERSONNES_MAX || !estEntier) {
    afficherErreur(champPersonnes, "Indiquez un nombre entier entre 1 et " + PERSONNES_MAX + ".");
    return false;
  }
  afficherErreur(champPersonnes, "");
  return true;
}

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nomCorrect = verifierNom();
  const dateCorrecte = verifierDate();
  const personnesCorrectes = verifierPersonnes();

  if (nomCorrect && dateCorrecte && personnesCorrectes) {
    const morceaux = champDate.value.split("-");
    const dateLisible = morceaux[2] + "/" + morceaux[1] + "/" + morceaux[0];

    confirmation.textContent = "Merci " + champNom.value.trim() + ", votre demande est valide : " +
      "table pour " + Number(champPersonnes.value) + " le " + dateLisible +
      ". Restaurant fictif : aucune réservation n'est enregistrée.";
    formulaire.reset();
  } else {
    confirmation.textContent = "";
  }
});
