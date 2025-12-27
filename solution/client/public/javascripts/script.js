let currentPage = 0;
const pageSize = 12;

document.addEventListener('DOMContentLoaded', () => {

    // Check if we are on the home page
    const container = document.getElementById('anime-container');
    if (!container) return;

    // Event delegation for detail buttons
    // Click event listener on the container
    // This will handle clicks on dynamically generated buttons
    container.addEventListener('click', (event) => {
        const button = event.target.closest('.btn-detail');

        if (button) {
            const animeId = button.getAttribute('data-id');

            console.log("Cliccato dettaglio per ID:", animeId);
            window.location.href = `/detail?id=${animeId}`;
        }
    });
    // Elements for search and reset
    const searchInput = document.getElementById('search-input');
    const btnSearch = document.getElementById('btn-search');
    const btnReset = document.getElementById('btn-reset');
    const paginationDiv = document.getElementById('pagination-container');

    loadAnime(0);


    // Search with button
    btnSearch.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) performSearch(query);
    });

    // Search with Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            if (query) performSearch(query);
        }
    });

    // Click on Reset button to clear search and reload normal list
    btnReset.addEventListener('click', () => {
        searchInput.value = '';
        btnReset.style.display = 'none';
        if(paginationDiv) {
            paginationDiv.style.display = '';
            paginationDiv.classList.add('d-flex');
        }
        loadAnime(0);
    });


    // Search function
    async function performSearch(query) {
        container.innerHTML = '<div class="spinner-border text-primary" role="status"></div>';

        try {
            console.log("Cerco:", query);
            const response = await axios.get('http://localhost:3000/api/catalog/anime/search', {
                params: { title: query }
            });

            const results = response.data;

            // hide pagination and show reset button
            if (paginationDiv){
                paginationDiv.classList.remove('d-flex');
                paginationDiv.style.display = 'none';
            }
            btnReset.style.display = 'block'; // Mostra reset

            if (results.length === 0) {
                container.innerHTML = '<div class="alert alert-warning">Nessun anime trovato.</div>';
                return;
            }

            renderAnime(results);

        } catch (error) {
            console.error(error);
            container.innerHTML = `<div class="alert alert-danger">Errore ricerca: ${error.message}</div>`;
        }
    }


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

// Render anime cards
function renderAnime(animeList) {
    const container = document.getElementById('anime-container');
    const source = document.getElementById('anime-template').innerHTML;
    const template = Handlebars.compile(source);
    container.innerHTML = template({ animes: animeList });
}

// 2. Load home page anime
async function loadAnime(pageNumber) {
    const container = document.getElementById('anime-container');
    const pageIndicator = document.getElementById('page-indicator');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    container.innerHTML = '<div class="spinner-border text-primary" role="status"></div>';

    try {
        console.log("Richiedo pagina:", pageNumber);

        const response = await axios.get('http://localhost:3000/api/catalog/anime', {
            params: { page: pageNumber, size: pageSize }
        });

        const rawData = response.data;
        // Gestione Spring Boot (content)
        const listaAnime = rawData.content ? rawData.content : rawData;
        const totalPages = rawData.totalPages || 1;

        if (listaAnime.length === 0 && pageNumber > 0) {
            loadAnime(pageNumber - 1);
            return;
        }

        currentPage = pageNumber;

        renderAnime(listaAnime);

        if (pageIndicator) {
            pageIndicator.innerText = `Pagina ${currentPage + 1} di ${totalPages}`;
            if(btnPrev) btnPrev.disabled = (currentPage === 0);
            if(btnNext) btnNext.disabled = (currentPage >= totalPages - 1);
        }

        window.scrollTo(0, 0);

    } catch (error) {
        console.error("Errore:", error);
        container.innerHTML = `<div class="alert alert-danger">Errore caricamento: ${error.message}</div>`;
    }
}