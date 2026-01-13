/**
 * Fetches and displays character details on the character detail page.
 * Assumes the character ID is passed as a query parameter in the URL.
 *
 */
document.addEventListener('DOMContentLoaded', async () => {
    // Prende l'ID del personaggio dai parametri dell'URL
    const urlParams = new URLSearchParams(window.location.search);
    const charId = urlParams.get('id');

    if (!charId) {
        document.getElementById('char-name').innerText = "Personaggio non specificato";
        return;
    }

    try {
        const response = await axios.get(`http://localhost:3000/api/catalog/character/${charId}`);
        const char = response.data;

        document.title = char.name + " - AnimeApp";
        document.getElementById('char-name').innerText = char.name;
        document.getElementById('char-name-kanji').innerText = char.nameKanji || '';
        document.getElementById('char-image').src = char.image;
        document.getElementById('char-favorites').innerText = char.favorites ? char.favorites.toLocaleString() : '0';

        document.getElementById('char-about').innerText = char.about || "Nessuna biografia disponibile.";

    } catch (error) {
        console.error("Errore:", error);
        document.getElementById('char-name').innerText = "Errore caricamento personaggio";
    }
});