// ===== 1. Mode sombre / clair =====
const boutonTheme = document.getElementById("bouton-theme");

boutonTheme.addEventListener("click", function () {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre")) {
    boutonTheme.textContent = "Mode clair";
  } else {
    boutonTheme.textContent = "Mode sombre";
  }
});

// ===== 2. Bouton retour en haut =====
const boutonHaut = document.getElementById("bouton-haut");

// le bouton apparaît quand on descend dans la page
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    boutonHaut.classList.remove("cache");
  } else {
    boutonHaut.classList.add("cache");
  }
});

// au clic on remonte tout en haut
boutonHaut.addEventListener("click", function () {
  window.scrollTo(0, 0);
});

// ===== 3. Barres de compétences animées =====
const barres = document.getElementsByClassName("niveau");

// quand la page est chargée, chaque barre prend sa largeur
window.addEventListener("load", function () {
  for (let i = 0; i < barres.length; i++) {
    const niveau = barres[i].getAttribute("data-niveau");
    barres[i].style.width = niveau + "%";
  }
});

// ===== 4. Vérification du formulaire de contact =====
const formulaire = document.getElementById("formulaire-contact");
const zoneMessage = document.getElementById("message-formulaire");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault(); // la page ne se recharge pas

  const nom = document.getElementById("nom").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (nom === "" || email === "" || message === "") {
    zoneMessage.textContent = "Veuillez remplir tous les champs.";
    zoneMessage.className = "erreur";
  } else if (email.includes("@") === false || email.includes(".") === false) {
    zoneMessage.textContent = "L'adresse e-mail n'est pas valide.";
    zoneMessage.className = "erreur";
  } else if (message.length < 10) {
    zoneMessage.textContent = "Le message doit contenir au moins 10 caractères.";
    zoneMessage.className = "erreur";
  } else {
    zoneMessage.textContent = "Merci " + nom + ", votre message a été envoyé !";
    zoneMessage.className = "succes";
    formulaire.reset();
  }
});
