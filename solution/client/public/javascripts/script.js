// Variabili globali per la paginazione
let currentPage = 0;
const pageSize = 12;

document.addEventListener('DOMContentLoaded', () => {

    // 1. CERCHIAMO IL CONTAINER DELLA HOME
    const container = document.getElementById('anime-container');

    // 2. PROTEZIONE (Guard Clause)
    // Se il container non esiste significa che siamo nella pagina dettaglio
    if (!container) {
        return;
    }


    // Carica la prima pagina
    loadAnime(0);

    // Gestione pulsanti
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            if (currentPage > 0) loadAnime(currentPage - 1);
        });
    }

    if (btnNext) {
        btnNext.addEventListener('click', () => {
            loadAnime(currentPage + 1);
        });
    }
});

async function loadAnime(pageNumber) {
    const container = document.getElementById('anime-container');
    const pageIndicator = document.getElementById('page-indicator');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    container.innerHTML = '<div class="spinner-border text-primary" role="status"></div>';

    try {
        console.log("Richiedo pagina:", pageNumber);

        // --- CHIAMATA AL MAIN SERVER ---
        // Passiamo la pagina come parametro query
        const response = await axios.get('http://localhost:3000/api/catalog/anime', {
            params: {
                page: pageNumber,
                size: pageSize
            }
        });

        const rawData = response.data;

        // Gestione dati Spring Boot (content vs array diretto)
        const listaAnime = rawData.content ? rawData.content : rawData;

        const totalPages = rawData.totalPages || 1;
        // Se la lista è vuota (siamo oltre l'ultima pagina)
        if (listaAnime.length === 0 && pageNumber > 0) {
            alert("Nessun altro anime trovato!");
            loadAnime(pageNumber - 1); // Torna indietro
            return;
        }

        // Aggiorna variabile globale
        currentPage = pageNumber;

        // Compila Template
        const source = document.getElementById('anime-template').innerHTML;
        // Inizializza Handlebars
        const template = Handlebars.compile(source);
        // Genera HTML
        const html = template({ animes: listaAnime });
        // Inserisci nell'HTML
        container.innerHTML = html;

        // Aggiorna interfaccia paginazione
        pageIndicator.innerText = `Pagina ${currentPage + 1} di ${totalPages}`;
        btnNext.disabled = (currentPage >= totalPages - 1);
        btnPrev.disabled = (currentPage === 0);

        // Scrolla in alto
        window.scrollTo(0, 0);

    } catch (error) {
        console.error("Errore:", error);
        container.innerHTML = `<div class="alert alert-danger">Errore caricamento: ${error.message}</div>`;
    }
}