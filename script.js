const imageAccueil = document.querySelector(".intro-image");
const texteAccueil = document.querySelector(".intro-texte");
const titreApropos = document.querySelector("section.apropos h2");

window.addEventListener("load", () => {
  texteAccueil.classList.add("anime-gauche");
  imageAccueil.classList.add("anime-droite");
  titreApropos.classList.add("animation-h2");
});

document.addEventListener("DOMContentLoaded", function () {
  // Vérifie que l'élément map existe avant d'initialiser Leaflet
  var map = L.map("map").setView([0.3901, 9.4544], 12);

  // Ajout des tuiles OpenStreetMap
  L.tileLayer("https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  // Ajout d'un marqueur
  L.marker([0.3901, 9.4544]).addTo(map).bindPopup("Je suis ici !");
});

// Vérifier si le navigateur prend en charge la géolocalisation
if (navigator.geolocation) {
  navigator.geolocation.watchPosition(
    (position) => {
      var lat = position.coords.latitude;
      var lon = position.coords.longitude;

      // Ajouter un marqueur à ta position actuelle
      var userMarker = L.marker([lat, lon])
        .addTo(map)
        .bindPopup("Tu es ici !")
        .openPopup();

      // Centrer la carte sur la position de l'utilisateur
      map.setView([lat, lon], 14);
    },
    (error) => {
      console.error("Erreur de géolocalisation :", error.message);
    }
  );
} else {
  alert("La géolocalisation n'est pas supportée par ton navigateur.");
}

// Elaboration de notre menu burger responsive
const toggle = document.querySelector(".toggle");
const body = document.querySelector("body");

toggle.addEventListener("click", () => {
  body.classList.toggle("open");
});

// Faire disparaitre le menu vertical lorsqu'on clique sur un lien

const liElements = document.querySelectorAll("ul li");
const menuPrincipal = document.querySelector(".menu-principal");
const fermer = document.querySelector(".fermer");
const ouvrir = document.querySelector(".ouvrir");

liElements.forEach((li) => {
  li.addEventListener("click", () => {
    menuPrincipal.style.display = "none";
    body.classList.remove("open");
    menuPrincipal.style.display = "block";
    menuPrincipal.style.transition = "transform 0.3s";
  });
});

// Validation du formulaire
document
  .getElementById("monFormulaire")
  .addEventListener("submit", function (e) {
    // On empeche l'envoie du formulaire par défaut
    e.preventDefault();

    let hasError = false;

    // On récupère les champs et on vérifie s'ils contiennent des valeurs
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    if (!nom) {
      alert("Veuillez renseigner votre nom");
      hasError = true;
    }
    if (!prenom) {
      alert("Veuillez renseigner votre prénom");
      hasError = true;
    }

    // Nous vérifions si l'email est valide
    const email = document.getElementById("email").value.trim();
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Veuillez renseigner un email valide");
        hasError = true;
      }
    }

    // On vérifie si numéro est renseigné et si c'est un nombre
    const numero = document.getElementById("numero").value.trim();
    if (numero && isNaN(numero)) {
      alert("Veuillez entrer un numéro valide");
      hasError = true;
    }

    // Ici on vérifie si le message est vide ou pas
    const message = document.getElementById("message").value.trim();
    if (!message) {
      alert("Laissez-nous un message");
      hasError = true;
    }

    // vérifions qu'il n'y a aucune erreur
    if (!hasError) {
      this.submit();
      alert("Informations envoyées");
    }
  });