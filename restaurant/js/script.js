// ===== Menu hamburger (téléphone) =====
const boutonMenu = document.getElementById("bouton-menu");
const menu = document.getElementById("menu");

// clic sur le bouton Menu : on ouvre ou on ferme le menu
boutonMenu.addEventListener("click", function () {
  menu.classList.toggle("ouvert");
});

// clic sur un lien : le menu se ferme
const liens = document.querySelectorAll(".menu a");
for (let i = 0; i < liens.length; i++) {
  liens[i].addEventListener("click", function () {
    menu.classList.remove("ouvert");
  });
}

// ===== Vérification du formulaire de réservation =====
const formulaire = document.getElementById("formulaire-reservation");
const zoneMessage = document.getElementById("message-reservation");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value;
  const date = document.getElementById("date").value;
  const personnes = document.getElementById("personnes").value;

  if (nom === "") {
    zoneMessage.textContent = "Veuillez saisir votre nom.";
    zoneMessage.className = "erreur";
  } else if (date === "") {
    zoneMessage.textContent = "Veuillez choisir une date.";
    zoneMessage.className = "erreur";
  } else if (personnes === "" || personnes < 1 || personnes > 12) {
    zoneMessage.textContent = "Le nombre de personnes doit être entre 1 et 12.";
    zoneMessage.className = "erreur";
  } else {
    zoneMessage.textContent = "Merci " + nom + ", votre table est réservée pour " + personnes + " personne(s).";
    zoneMessage.className = "succes";
    formulaire.reset();
  }
});
