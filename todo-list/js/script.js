// PROJET 3 : TO-DO LIST


const CLE_STOCKAGE = "taches-islem";

const formulaire = document.getElementById("formulaire-tache");
const champTache = document.getElementById("nouvelle-tache");
const zoneErreur = document.getElementById("erreur-tache");
const listeTaches = document.getElementById("liste-taches");
const messageVide = document.getElementById("message-vide");
const nombreRestant = document.getElementById("nombre-restant");
const texteRestant = document.getElementById("texte-restant");

const boutonsFiltres = {
  toutes: document.getElementById("filtre-toutes"),
  actives: document.getElementById("filtre-actives"),
  terminees: document.getElementById("filtre-terminees")
};

let taches = chargerTaches();
let filtreActuel = "toutes";


function chargerTaches() {
  try {
    const texte = localStorage.getItem(CLE_STOCKAGE);
    if (texte === null) {
      return [];
    }
    return JSON.parse(texte);
  } catch (erreur) {
    console.error("Impossible de lire les tâches enregistrées :", erreur);
    return [];
  }
}

function sauvegarderTaches() {
  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(taches));
}


function creerIdentifiant() {
  const plusGrand = taches.reduce(function (maximum, tache) {
    return Math.max(maximum, tache.id);
  }, 0);
  return plusGrand + 1;
}

function ajouterTache(texte) {
  taches.push({ id: creerIdentifiant(), texte: texte, terminee: false });
  mettreAJour();
}

function basculerTache(id) {
  const tache = taches.find(function (element) {
    return element.id === id;
  });
  tache.terminee = !tache.terminee;
  mettreAJour();
}

function supprimerTache(id) {
  taches = taches.filter(function (tache) {
    return tache.id !== id;
  });
  mettreAJour();
}

function filtrerTaches() {
  if (filtreActuel === "actives") {
    return taches.filter(function (tache) {
      return !tache.terminee;
    });
  }
  if (filtreActuel === "terminees") {
    return taches.filter(function (tache) {
      return tache.terminee;
    });
  }
  return taches;
}


function creerElementTache(tache) {
  const ligne = document.createElement("li");
  ligne.classList.add("tache");
  if (tache.terminee) {
    ligne.classList.add("terminee");
  }

  const etiquette = document.createElement("label");

  const caseACocher = document.createElement("input");
  caseACocher.type = "checkbox";
  caseACocher.checked = tache.terminee;
  caseACocher.addEventListener("change", function () {
    basculerTache(tache.id);
  });

  const texte = document.createElement("span");
  texte.classList.add("texte-tache");
  texte.textContent = tache.texte;

  const boutonSupprimer = document.createElement("button");
  boutonSupprimer.type = "button";
  boutonSupprimer.classList.add("supprimer");
  boutonSupprimer.textContent = "Supprimer";
  boutonSupprimer.ariaLabel = "Supprimer la tâche : " + tache.texte;
  boutonSupprimer.addEventListener("click", function () {
    supprimerTache(tache.id);
  });

  etiquette.appendChild(caseACocher);
  etiquette.appendChild(texte);
  ligne.appendChild(etiquette);
  ligne.appendChild(boutonSupprimer);
  return ligne;
}

function afficherMessageVide(nombreAffiche) {
  if (nombreAffiche > 0) {
    messageVide.textContent = "";
  } else if (filtreActuel === "actives") {
    messageVide.textContent = "Aucune tâche active.";
  } else if (filtreActuel === "terminees") {
    messageVide.textContent = "Aucune tâche terminée. Cochez une tâche pour la retrouver ici.";
  } else {
    messageVide.textContent = "La liste est vide. Écrivez une première tâche ci-dessus.";
  }
}

function afficherCompteur() {
  const restantes = taches.filter(function (tache) {
    return !tache.terminee;
  }).length;

  nombreRestant.textContent = restantes;
  if (restantes > 1) {
    texteRestant.textContent = "tâches restantes";
  } else {
    texteRestant.textContent = "tâche restante";
  }
}

function afficherTaches() {
  const tachesAffichees = filtrerTaches();

  listeTaches.innerHTML = "";
  tachesAffichees.forEach(function (tache) {
    listeTaches.appendChild(creerElementTache(tache));
  });

  afficherMessageVide(tachesAffichees.length);
  afficherCompteur();
}

function mettreAJour() {
  sauvegarderTaches();
  afficherTaches();
}


formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  const texte = champTache.value.trim();

  if (texte === "") {
    zoneErreur.textContent = "Écrivez une tâche avant de l'ajouter.";
    champTache.classList.add("invalide");
    return;
  }

  ajouterTache(texte);
  champTache.value = "";
});

champTache.addEventListener("input", function () {
  zoneErreur.textContent = "";
  champTache.classList.remove("invalide");
});

function choisirFiltre(nomFiltre) {
  filtreActuel = nomFiltre;

  Object.values(boutonsFiltres).forEach(function (bouton) {
    bouton.classList.remove("actif");
    bouton.ariaPressed = "false";
  });
  boutonsFiltres[nomFiltre].classList.add("actif");
  boutonsFiltres[nomFiltre].ariaPressed = "true";

  afficherTaches();
}

Object.keys(boutonsFiltres).forEach(function (nomFiltre) {
  boutonsFiltres[nomFiltre].addEventListener("click", function () {
    choisirFiltre(nomFiltre);
  });
});


afficherTaches();
