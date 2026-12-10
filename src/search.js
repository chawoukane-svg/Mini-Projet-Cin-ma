import { chercherFilms } from "./api.js";

const form = document.getElementById("form-recherche");
const champ = document.getElementById("champ-recherche");
const resultats = document.getElementById("resultats");
const btnPlus = document.getElementById("btn-plus");
const message = document.getElementById("message");

let rechercheCourante = "";
let pageCourante = 1;
let total = 0;
let timer = null;

// empêche le rechargement de la page si on appuie sur entrée
form.addEventListener("submit", function (e) {
    e.preventDefault();
});

function afficherResultats(films, ajouter = false) {
    if (!ajouter) {
        resultats.innerHTML = "";
    }

    for (const movie of films) {
        let poster = "https://via.placeholder.com/300x445?text=Pas+d+affiche";
        if (movie.Poster && movie.Poster !== "N/A") {
            poster = movie.Poster;
        }

        const carte = document.createElement("article");
        carte.className = "carte";
        carte.innerHTML = `
      <img src="${poster}" alt="Affiche de ${movie.Title}">
      <h2>${movie.Title} (${movie.Year})</h2>
      <a href="movie.html?id=${movie.imdbID}">En savoir plus</a>
    `;
        resultats.appendChild(carte);
    }
}

async function lancerRecherche(texte, page, ajouter) {
    const data = await chercherFilms(texte, page);

    if (data.Response === "False") {
        if (!ajouter) {
            resultats.innerHTML = "";
            message.textContent = "Aucun résultat";
        }
        btnPlus.style.display = "none";
        return;
    }

    total = Number(data.totalResults) || 0;
    message.textContent = total + " résultat(s) trouvé(s)";
    afficherResultats(data.Search, ajouter);

    if (resultats.children.length < total) {
        btnPlus.style.display = "inline-block";
    } else {
        btnPlus.style.display = "none";
    }
}

champ.addEventListener("input", function () {
    clearTimeout(timer);
    const texte = champ.value.trim();

    if (texte.length < 2) {
        resultats.innerHTML = "";
        message.textContent = "";
        btnPlus.style.display = "none";
        rechercheCourante = "";
        pageCourante = 1;
        return;
    }

    // petit délai pour éviter de spammer l'API à chaque lettre
    timer = setTimeout(function () {
        rechercheCourante = texte;
        pageCourante = 1;
        lancerRecherche(rechercheCourante, pageCourante, false);
    }, 300);
});

btnPlus.addEventListener("click", function () {
    pageCourante = pageCourante + 1;
    lancerRecherche(rechercheCourante, pageCourante, true);
});