import { getDetailsFilm } from "./api.js";

const details = document.getElementById("details");
const message = document.getElementById("message");

function formaterDateFr(dateStr) {
    if (!dateStr || dateStr === "N/A") {
        return "Non disponible";
    }
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) {
        return dateStr;
    }
    return d.toLocaleDateString("fr-FR");
}

async function afficherFilm() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        message.textContent = "Pas d'ID de film dans l'URL.";
        return;
    }

    message.textContent = "Chargement...";
    const film = await getDetailsFilm(id);

    if (film.Response === "False") {
        message.textContent = "Film introuvable.";
        return;
    }

    message.textContent = "";
    document.title = film.Title + " - CinéVillage";

    let poster = "https://via.placeholder.com/300x445?text=Pas+d+affiche";
    if (film.Poster && film.Poster !== "N/A") {
        poster = film.Poster;
    }

    let notesHtml = "<p>Pas de notes</p>";
    if (Array.isArray(film.Ratings) && film.Ratings.length > 0) {
        notesHtml = "<ul>";
        for (const note of film.Ratings) {
            notesHtml += `<li>${note.Source} : ${note.Value}</li>`;
        }
        notesHtml += "</ul>";
    }

    details.innerHTML = `
    <h1>${film.Title}</h1>
    <img src="${poster}" alt="Affiche de ${film.Title}">
    <p><strong>Résumé :</strong> ${film.Plot}</p>
    <p><strong>Genre :</strong> ${film.Genre}</p>
    <p><strong>Acteurs :</strong> ${film.Actors}</p>
    <p><strong>Sortie DVD :</strong> ${formaterDateFr(film.DVD)}</p>
    <h2>Notes</h2>
    ${notesHtml}
  `;
}

afficherFilm();