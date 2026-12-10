import { getDetailsFilm } from "./api.js";

// OMDb n'a pas de "tendances", je mets une liste d'IDs IMDb à la main
const filmsTendances = [
    "tt15239678", // Dune: Part Two
    "tt1375666",  // Inception
    "tt9362722",  // Spider-Man: Across the Spider-Verse
    "tt0816692",  // Interstellar
    "tt1877830",  // The Batman
    "tt1517268",  // Barbie
    "tt1630029",  // Avatar: The Way of Water
    "tt6791350",  // Guardians of the Galaxy Vol. 3
    "tt15398776"  // Oppenheimer
];

const listeFilms = document.getElementById("liste-films");
const btnPlus = document.getElementById("btn-plus");
const message = document.getElementById("message");

let index = 0;

async function chargerFilms() {
    message.textContent = "Chargement...";

    const batch = filmsTendances.slice(index, index + 3);

    for (let i = 0; i < batch.length; i++) {
        const film = await getDetailsFilm(batch[i]);
        if (!film || film.Response === "False") continue;

        let poster = "https://via.placeholder.com/300x445?text=Pas+d+affiche";
        if (film.Poster && film.Poster !== "N/A") {
            poster = film.Poster;
        }

        let resume = "";
        if (film.Plot && film.Plot !== "N/A") {
            resume = film.Plot.slice(0, 110) + "...";
        }

        const carte = document.createElement("article");
        carte.className = "carte";
        carte.innerHTML = `
      <img src="${poster}" alt="Affiche de ${film.Title}">
      <h2>${film.Title}</h2>
      <p>${resume}</p>
      <a href="movie.html?id=${film.imdbID}">En savoir plus</a>
    `;
        listeFilms.appendChild(carte);
    }

    index = index + 3;
    message.textContent = "";

    if (index >= filmsTendances.length) {
        btnPlus.style.display = "none";
    }
}

btnPlus.addEventListener("click", chargerFilms);
chargerFilms();