// ===== Les éléments de la page =====
const formulaire = document.getElementById("formulaire-tache");
const champ = document.getElementById("nouvelle-tache");
const liste = document.getElementById("liste-taches");
const compteur = document.getElementById("compteur");
const erreur = document.getElementById("message-erreur");

// ===== Le tableau des tâches =====
// une tâche = { texte: "...", terminee: true ou false }
let taches = [];

// si des tâches sont déjà enregistrées, on les récupère
if (localStorage.getItem("taches") !== null) {
  taches = JSON.parse(localStorage.getItem("taches"));
}

// ===== Enregistrer dans localStorage =====
function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// ===== Afficher les tâches =====
function afficher() {
  liste.innerHTML = "";
  let restantes = 0;

  for (let i = 0; i < taches.length; i++) {
    const li = document.createElement("li");

    // case à cocher + texte
    const label = document.createElement("label");
    const caseCocher = document.createElement("input");
    caseCocher.type = "checkbox";
    caseCocher.checked = taches[i].terminee;
    const texte = document.createElement("span");
    texte.textContent = taches[i].texte;
    label.appendChild(caseCocher);
    label.appendChild(texte);

    // bouton supprimer
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.className = "bouton-supprimer";

    // tâche terminée : texte barré, sinon on la compte
    if (taches[i].terminee) {
      li.className = "terminee";
    } else {
      restantes++;
    }

    // cocher / décocher
    caseCocher.addEventListener("change", function () {
      taches[i].terminee = caseCocher.checked;
      sauvegarder();
      afficher();
    });

    // supprimer la tâche
    boutonSupprimer.addEventListener("click", function () {
      taches.splice(i, 1);
      sauvegarder();
      afficher();
    });

    li.appendChild(label);
    li.appendChild(boutonSupprimer);
    liste.appendChild(li);
  }

  compteur.textContent = "Tâches restantes : " + restantes;
}

// ===== Ajouter une tâche (bouton ou touche Entrée) =====
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  if (champ.value.trim() === "") {
    erreur.textContent = "La tâche ne peut pas être vide.";
  } else {
    erreur.textContent = "";
    taches.push({ texte: champ.value, terminee: false });
    sauvegarder();
    afficher();
    champ.value = "";
  }
});

// premier affichage
afficher();
