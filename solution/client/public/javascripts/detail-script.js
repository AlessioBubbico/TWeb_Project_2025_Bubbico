document.addEventListener('DOMContentLoaded', async () => {
    // 1. Leggiamo l'ID dalla barra degli indirizzi del browser
    const params = new URLSearchParams(window.location.search);
    const animeId = params.get('id');

    const container = document.getElementById('detail-container');

    if (!animeId) {
        container.innerHTML = '<div class="alert alert-danger">ID Anime mancante!</div>';
        return;
    }

    try {
        console.log("Richiedo dettagli per ID:", animeId);

        // 2. Chiamata al Main Server
        const response = await axios.get(`http://localhost:3000/api/catalog/anime/${animeId}`);
        const animeData = response.data;

        // 3. Compilazione Template
        const source = document.getElementById('detail-template').innerHTML;
        const template = Handlebars.compile(source);
        const html = template(animeData); // Qui passiamo l'oggetto diretto, non un array

        container.innerHTML = html;

    } catch (error) {
        console.error(error);
        container.innerHTML = `<div class="alert alert-danger">Errore: Impossibile caricare i dettagli (${error.message})</div>`;
    }
});