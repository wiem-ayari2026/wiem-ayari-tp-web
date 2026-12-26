// ===== Les éléments de la page =====
const categorie = document.getElementById("categorie");
const champValeur = document.getElementById("valeur");
const uniteDepart = document.getElementById("unite-depart");
const uniteArrivee = document.getElementById("unite-arrivee");
const boutonInverser = document.getElementById("bouton-inverser");
const resultat = document.getElementById("resultat");

// ===== Valeur de chaque unité =====
// masse en grammes, volume en millilitres
const unites = {
  g: 1,
  kg: 1000,
  ml: 1,
  cl: 10,
  l: 1000
};

// ===== Remplir les listes selon la catégorie =====
function remplirUnites() {
  let options = "";

  if (categorie.value === "masse") {
    options = "<option>g</option><option>kg</option>";
  } else if (categorie.value === "volume") {
    options = "<option>ml</option><option>cl</option><option>l</option>";
  } else {
    options = "<option>°C</option><option>°F</option>";
  }

  uniteDepart.innerHTML = options;
  uniteArrivee.innerHTML = options;
  uniteArrivee.selectedIndex = 1; // deuxième unité par défaut
  convertir();
}

// ===== Faire la conversion =====
function convertir() {
  const valeur = champValeur.value.replace(",", "."); // accepte 2,5 et 2.5
  const de = uniteDepart.value;
  const vers = uniteArrivee.value;
  let reponse;

  // erreur : champ vide
  if (valeur === "") {
    resultat.textContent = "Saisissez une valeur.";
    resultat.className = "resultat";
    return;
  }

  // erreur : ce n'est pas un nombre
  if (isNaN(valeur)) {
    resultat.textContent = "Erreur : il faut écrire un nombre.";
    resultat.className = "resultat erreur";
    return;
  }

  const nombre = Number(valeur);

  if (categorie.value === "temperature") {
    if (de === vers) {
      reponse = nombre;
    } else if (de === "°C") {
      reponse = nombre * 9 / 5 + 32; // °C vers °F
    } else {
      reponse = (nombre - 32) * 5 / 9; // °F vers °C
    }
  } else {
    reponse = nombre * unites[de] / unites[vers];
  }

  // arrondi à 4 chiffres après la virgule
  reponse = Math.round(reponse * 10000) / 10000;

  resultat.textContent = nombre + " " + de + " = " + reponse + " " + vers;
  resultat.className = "resultat";
}

// ===== Inverser les deux unités =====
boutonInverser.addEventListener("click", function () {
  const temporaire = uniteDepart.value;
  uniteDepart.value = uniteArrivee.value;
  uniteArrivee.value = temporaire;
  convertir();
});

// ===== Le résultat change automatiquement =====
categorie.addEventListener("change", remplirUnites);
champValeur.addEventListener("input", convertir);
uniteDepart.addEventListener("change", convertir);
uniteArrivee.addEventListener("change", convertir);

// premier remplissage
remplirUnites();
