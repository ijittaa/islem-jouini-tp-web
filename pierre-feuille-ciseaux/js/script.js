
// PROJET 5 : PIERRE-FEUILLE-CISEAUX


const POINTS_POUR_GAGNER = 5;
const nomsDesCoups = ["pierre", "feuille", "ciseaux"];

const coups = {
  pierre: { nom: "Pierre", bat: "ciseaux", phrase: "La pierre casse les ciseaux." },
  feuille: { nom: "Feuille", bat: "pierre", phrase: "La feuille enveloppe la pierre." },
  ciseaux: { nom: "Ciseaux", bat: "feuille", phrase: "Les ciseaux coupent la feuille." }
};


let scoreJoueur = 0;
let scoreOrdinateur = 0;
let historique = [];


const carteJoueur = document.getElementById("carte-joueur");
const carteOrdinateur = document.getElementById("carte-ordinateur");
const zoneResultat = document.getElementById("resultat");
const zoneScoreJoueur = document.getElementById("score-joueur");
const zoneScoreOrdinateur = document.getElementById("score-ordinateur");
const pointsJoueur = document.querySelectorAll("#points-joueur span");
const pointsOrdinateur = document.querySelectorAll("#points-ordinateur span");
const boutonsCoups = document.querySelectorAll(".coup");
const boutonRecommencer = document.getElementById("bouton-recommencer");
const listeHistorique = document.getElementById("liste-historique");
const historiqueVide = document.getElementById("historique-vide");

function choisirCoupOrdinateur() {
  const position = Math.floor(Math.random() * nomsDesCoups.length);
  return nomsDesCoups[position];
}

function trouverGagnant(coupJoueur, coupOrdinateur) {
  if (coupJoueur === coupOrdinateur) {
    return "egalite";
  }
  if (coups[coupJoueur].bat === coupOrdinateur) {
    return "joueur";
  }
  return "ordinateur";
}

function partieTerminee() {
  return scoreJoueur === POINTS_POUR_GAGNER || scoreOrdinateur === POINTS_POUR_GAGNER;
}

function jouerManche(coupJoueur) {
  const coupOrdinateur = choisirCoupOrdinateur();
  const gagnant = trouverGagnant(coupJoueur, coupOrdinateur);

  if (gagnant === "joueur") {
    scoreJoueur = scoreJoueur + 1;
  } else if (gagnant === "ordinateur") {
    scoreOrdinateur = scoreOrdinateur + 1;
  }

  historique.unshift({
    numero: historique.length + 1,
    joueur: coupJoueur,
    ordinateur: coupOrdinateur,
    gagnant: gagnant
  });

  afficherCoups(coupJoueur, coupOrdinateur, gagnant);
  afficherResultat(coupJoueur, coupOrdinateur, gagnant);
  afficherScores();
  afficherHistorique();

  if (partieTerminee()) {
    terminerPartie();
  }
}


function afficherCoups(coupJoueur, coupOrdinateur, gagnant) {
  carteJoueur.innerHTML = document.getElementById("dessin-" + coupJoueur).innerHTML;
  carteOrdinateur.innerHTML = document.getElementById("dessin-" + coupOrdinateur).innerHTML;

  carteJoueur.classList.remove("gagnante");
  carteOrdinateur.classList.remove("gagnante");
  if (gagnant === "joueur") {
    carteJoueur.classList.add("gagnante");
  } else if (gagnant === "ordinateur") {
    carteOrdinateur.classList.add("gagnante");
  }
}

function afficherResultat(coupJoueur, coupOrdinateur, gagnant) {
  if (gagnant === "egalite") {
    zoneResultat.textContent = "Égalité : " + coups[coupJoueur].nom + " des deux côtés.";
  } else if (gagnant === "joueur") {
    zoneResultat.textContent = coups[coupJoueur].phrase + " Vous gagnez la manche.";
  } else {
    zoneResultat.textContent = coups[coupOrdinateur].phrase + " L'ordinateur gagne la manche.";
  }
}

function remplirPoints(cases, score) {
  cases.forEach(function (casePoint, index) {
    if (index < score) {
      casePoint.classList.add("gagne");
    } else {
      casePoint.classList.remove("gagne");
    }
  });
}

function afficherScores() {
  zoneScoreJoueur.textContent = scoreJoueur;
  zoneScoreOrdinateur.textContent = scoreOrdinateur;
  remplirPoints(pointsJoueur, scoreJoueur);
  remplirPoints(pointsOrdinateur, scoreOrdinateur);
}

function creerLigneHistorique(manche) {
  const ligne = document.createElement("li");
  const detail = document.createElement("span");
  const issue = document.createElement("span");

  detail.textContent = "Manche " + manche.numero + " : " +
    coups[manche.joueur].nom + " contre " + coups[manche.ordinateur].nom;

  issue.classList.add("issue");
  if (manche.gagnant === "joueur") {
    issue.textContent = "Gagnée";
  } else if (manche.gagnant === "ordinateur") {
    issue.textContent = "Perdue";
  } else {
    issue.textContent = "Égalité";
  }

  ligne.appendChild(detail);
  ligne.appendChild(issue);
  return ligne;
}

function afficherHistorique() {
  listeHistorique.innerHTML = "";
  historique.forEach(function (manche) {
    listeHistorique.appendChild(creerLigneHistorique(manche));
  });

  if (historique.length === 0) {
    historiqueVide.classList.remove("cache");
  } else {
    historiqueVide.classList.add("cache");
  }
}


function activerCoups(actif) {
  boutonsCoups.forEach(function (bouton) {
    bouton.disabled = !actif;
  });
}

function terminerPartie() {
  activerCoups(false);

  if (scoreJoueur > scoreOrdinateur) {
    zoneResultat.textContent = "Vous gagnez la partie " + scoreJoueur + " à " + scoreOrdinateur + ".";
  } else {
    zoneResultat.textContent = "L'ordinateur gagne la partie " + scoreOrdinateur + " à " + scoreJoueur + ".";
  }
}

function recommencer() {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  historique = [];

  carteJoueur.innerHTML = "";
  carteOrdinateur.innerHTML = "";
  carteJoueur.classList.remove("gagnante");
  carteOrdinateur.classList.remove("gagnante");
  zoneResultat.textContent = "Choisissez votre coup.";

  activerCoups(true);
  afficherScores();
  afficherHistorique();
}


nomsDesCoups.forEach(function (nomCoup) {
  document.getElementById("bouton-" + nomCoup).addEventListener("click", function () {
    jouerManche(nomCoup);
  });
});

boutonRecommencer.addEventListener("click", recommencer);
