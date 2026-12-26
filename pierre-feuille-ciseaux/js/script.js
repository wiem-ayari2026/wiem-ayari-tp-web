// ===== Les scores =====
let scoreJoueur = 0;
let scoreOrdinateur = 0;

// ===== Les éléments de la page =====
const boutonPierre = document.getElementById("pierre");
const boutonFeuille = document.getElementById("feuille");
const boutonCiseaux = document.getElementById("ciseaux");
const boutonRejouer = document.getElementById("bouton-rejouer");
const affichageJoueur = document.getElementById("score-joueur");
const affichageOrdinateur = document.getElementById("score-ordinateur");
const detail = document.getElementById("detail-manche");
const resultat = document.getElementById("resultat-manche");

// ===== Choix de l'ordinateur au hasard =====
function choixOrdinateur() {
  const nombre = Math.floor(Math.random() * 3); // 0, 1 ou 2

  if (nombre === 0) {
    return "pierre";
  } else if (nombre === 1) {
    return "feuille";
  } else {
    return "ciseaux";
  }
}

// ===== Jouer une manche =====
function jouer(choixJoueur) {
  const choixOrdi = choixOrdinateur();
  detail.textContent = "Vous : " + choixJoueur + " – Ordinateur : " + choixOrdi;

  if (choixJoueur === choixOrdi) {
    resultat.textContent = "Égalité !";
    resultat.className = "egalite";
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "feuille" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "feuille")
  ) {
    resultat.textContent = "Gagné !";
    resultat.className = "gagne";
    scoreJoueur++;
  } else {
    resultat.textContent = "Perdu !";
    resultat.className = "perdu";
    scoreOrdinateur++;
  }

  affichageJoueur.textContent = scoreJoueur;
  affichageOrdinateur.textContent = scoreOrdinateur;
}

// ===== Les clics sur les boutons =====
boutonPierre.addEventListener("click", function () {
  jouer("pierre");
});

boutonFeuille.addEventListener("click", function () {
  jouer("feuille");
});

boutonCiseaux.addEventListener("click", function () {
  jouer("ciseaux");
});

// ===== Rejouer : tout remettre à zéro =====
boutonRejouer.addEventListener("click", function () {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  affichageJoueur.textContent = 0;
  affichageOrdinateur.textContent = 0;
  detail.textContent = "Choisissez un coup.";
  resultat.textContent = "";
});
