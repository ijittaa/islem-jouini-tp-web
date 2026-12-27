// 
// PROJET 4 : CONVERTISSEUR
// longueur et masse : chaque unité a un facteur vers l'unité
// de base (mètre ou kilogramme).
// température : on passe toujours par les degrés Celsius.
// 

const categories = {
  longueur: [
    { code: "m", nom: "Mètre (m)", facteur: 1 },
    { code: "km", nom: "Kilomètre (km)", facteur: 1000 },
    { code: "cm", nom: "Centimètre (cm)", facteur: 0.01 }
  ],
  masse: [
    { code: "kg", nom: "Kilogramme (kg)", facteur: 1 },
    { code: "g", nom: "Gramme (g)", facteur: 0.001 },
    { code: "t", nom: "Tonne (t)", facteur: 1000 }
  ],
  temperature: [
    { code: "°C", nom: "Celsius (°C)" },
    { code: "°F", nom: "Fahrenheit (°F)" },
    { code: "K", nom: "Kelvin (K)" }
  ]
};

const VALEUR_MAX = 1000000000000; 
const ZERO_ABSOLU = -273.15;      
const PRECISION = 1000000;        

const boutonsCategorie = document.querySelectorAll("input[name='categorie']");
const champValeur = document.getElementById("valeur");
const listeDepart = document.getElementById("unite-depart");
const listeArrivee = document.getElementById("unite-arrivee");
const boutonInverser = document.getElementById("bouton-inverser");
const zoneResultat = document.getElementById("resultat");
const zoneMessage = document.getElementById("message");
const zoneRepere = document.getElementById("repere");

let categorieActuelle = "longueur";

// --listes déroulantes ----------

function remplirListe(liste, unites) {
  liste.innerHTML = "";
  unites.forEach(function (unite) {
    const option = document.createElement("option");
    option.value = unite.code;
    option.textContent = unite.nom;
    liste.appendChild(option);
  });
}

function changerCategorie(nouvelleCategorie) {
  categorieActuelle = nouvelleCategorie;
  const unites = categories[categorieActuelle];

  remplirListe(listeDepart, unites);
  remplirListe(listeArrivee, unites);

  listeDepart.value = unites[0].code;
  listeArrivee.value = unites[1].code;
  afficherResultat();
}

// --- calculs -----

function versCelsius(valeur, unite) {
  if (unite === "°F") {
    return (valeur - 32) * 5 / 9;
  }
  if (unite === "K") {
    return valeur - 273.15;
  }
  return valeur;
}

function depuisCelsius(celsius, unite) {
  if (unite === "°F") {
    return celsius * 9 / 5 + 32;
  }
  if (unite === "K") {
    return celsius + 273.15;
  }
  return celsius;
}

function trouverFacteur(code) {
  const unite = categories[categorieActuelle].find(function (element) {
    return element.code === code;
  });
  return unite.facteur;
}

function convertir(valeur, depart, arrivee) {
  if (depart === arrivee) {
    return valeur;
  }
  if (categorieActuelle === "temperature") {
    return depuisCelsius(versCelsius(valeur, depart), arrivee);
  }
  return valeur * trouverFacteur(depart) / trouverFacteur(arrivee);
}

// ---- validation et affichage ------

function chercherErreur(texte) {
  const formatNombre = /^-?[0-9]+([.,][0-9]+)?$/;

  if (texte === "") {
    return "Écrivez une valeur à convertir.";
  }
  if (!formatNombre.test(texte)) {
    return "Écrivez un nombre, par exemple 12 ou 3,5.";
  }

  const valeur = Number(texte.replace(",", "."));

  if (valeur > VALEUR_MAX) {
    return "Écrivez une valeur plus petite (mille milliards au maximum).";
  }
  if (categorieActuelle === "temperature") {
    if (versCelsius(valeur, listeDepart.value) < ZERO_ABSOLU) {
      return "Cette température est sous le zéro absolu (-273,15 °C).";
    }
  } else if (valeur < 0) {
    return "Une longueur ou une masse ne peut pas être négative.";
  }
  return "";
}

function formaterNombre(nombre) {
  if (nombre > 0 && nombre < 1 / PRECISION) {
    return "moins de 0,000001";
  }

  let arrondi = Math.round(nombre * PRECISION) / PRECISION;
  let signe = "";

  if (arrondi < 0) {
    signe = "-";
    arrondi = -arrondi;
  }

  const morceaux = String(arrondi).split(".");
  let entier = morceaux[0];
  let entierEspace = "";

  while (entier.length > 3) {
    entierEspace = " " + entier.slice(-3) + entierEspace;
    entier = entier.slice(0, -3);
  }
  entierEspace = signe + entier + entierEspace;

  if (morceaux.length === 2) {
    return entierEspace + "," + morceaux[1];
  }
  return entierEspace;
}

function afficherResultat() {
  const texte = champValeur.value.trim();
  const depart = listeDepart.value;
  const arrivee = listeArrivee.value;
  const erreur = chercherErreur(texte);

  zoneMessage.textContent = erreur;
  zoneRepere.textContent = "Repère : 1 " + depart + " = " +
    formaterNombre(convertir(1, depart, arrivee)) + " " + arrivee;

  if (erreur !== "") {
    champValeur.classList.add("invalide");
    zoneResultat.textContent = "";
    return;
  }

  champValeur.classList.remove("invalide");
  const valeur = Number(texte.replace(",", "."));
  zoneResultat.textContent = formaterNombre(convertir(valeur, depart, arrivee)) + " " + arrivee;
}

function inverserUnites() {
  const ancienDepart = listeDepart.value;
  listeDepart.value = listeArrivee.value;
  listeArrivee.value = ancienDepart;
  afficherResultat();
}

// evénements ----------

boutonsCategorie.forEach(function (bouton) {
  bouton.addEventListener("change", function () {
    changerCategorie(bouton.value);
  });
});

champValeur.addEventListener("input", afficherResultat);
listeDepart.addEventListener("change", afficherResultat);
listeArrivee.addEventListener("change", afficherResultat);
boutonInverser.addEventListener("click", inverserUnites);

// -----démarrage ----------

// Après une actualisation, le navigateur peut garder l'ancien choix :
// on lit donc la catégorie réellement cochée.
changerCategorie(document.querySelector("input[name='categorie']:checked").value);
