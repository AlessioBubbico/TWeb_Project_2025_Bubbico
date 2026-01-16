/** @fileoverview Detail page script.
 *
 * This script handles the loading and rendering of anime details,
 * reviews, average score, recommendations, characters, staff, and statistics
 * on the anime detail page. It fetches data from the API Gateway
 * and uses Handlebars templates for rendering.
 *
 * @author Alessio Bubbico
 */
let currentReviewPage = 1;
const reviewPageSize = 5;
let totalReviewPages = 1;

/**
 * Initialize the detail page when DOM is ready.
 * Reads the query string for an `id`, and if present starts loading
 * the anime details and its reviews.
 *
 * @async
 * @returns {Promise<void>}
 */
document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const animeId = params.get('id');

    if (!animeId) return;

    await loadAnimeDetails(animeId);
    loadReviews(animeId, 1);
    loadAverageScore(animeId);
    loadRecommendations(animeId);
    loadCharacters(animeId);
    loadStaff(animeId);
    loadStats(animeId);

    const btnPrev = document.getElementById('btn-prev-reviews');
    const btnNext = document.getElementById('btn-next-reviews');

    btnPrev.addEventListener('click', () => {
        if (currentReviewPage > 1) {
            loadReviews(animeId, currentReviewPage - 1);
        }
    });

    btnNext.addEventListener('click', () => {
        if (currentReviewPage < totalReviewPages) {
            loadReviews(animeId, currentReviewPage + 1);
        }
    });

    // 1. GESTIONE VISIBILITÀ FORM (Solo se loggato)
    const session = localStorage.getItem('user_session');
    const ratingSection = document.getElementById('add-rating-section');

    if (session && ratingSection) {
        ratingSection.style.display = 'block';
    }

    // 2. GESTIONE INVIO VOTO
    const ratingForm = document.getElementById('rating-form');
    if (ratingForm) {
        ratingForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (!session) return alert("Devi essere loggato per votare!");

            const user = JSON.parse(session);

            // Costruiamo il JSON per la collezione 'ratings' di Mongo
            // Nota: usiamo 'animeId' che è già definito all'inizio dello script (riga 25)
            const payload = {
                anime_id: parseInt(animeId),
                username: user.username,
                status: document.getElementById('rating-status').value,
                score: parseInt(document.getElementById('rating-score').value),
                num_watched_episodes: parseInt(document.getElementById('rating-episodes').value) || 0,
                is_rewatching: false // Default
            };

            console.log("Invio Rating Payload:", payload);

            try {
                // Assicurati che il Gateway (localhost:3000) abbia la rotta POST /api/ratings
                await axios.post('http://localhost:3000/api/ratings', payload);

                alert("Voto salvato con successo!");
                window.location.reload(); // Ricarica la pagina per aggiornare stats e recensioni
            } catch (error) {
                console.error("Errore salvataggio voto:", error);
                alert("Errore durante il salvataggio.");
            }
        });
    }
});

/**
 * Fetch anime details by id and render them into the detail container.
 *
 * - Performs an HTTP GET to the anime details API.
 * - Retrieves the Handlebars template from the DOM, compiles it and
 *   injects the rendered HTML into `#detail-container`.
 * - On error logs the error and displays a user-friendly message.
 *
 * @async
 * @param {string} id - Anime identifier (from query string).
 * @returns {Promise<void>}
 */
async function loadAnimeDetails(id) {
    const container = document.getElementById('detail-container');
    try {
        const response = await axios.get(`http://localhost:3000/api/catalog/anime/${id}`);

        const source = document.getElementById('info-template').innerHTML;
        const template = Handlebars.compile(source);

        container.innerHTML = template(response.data);

    } catch (error) {
        console.error(error);
        container.innerHTML = `<div class="alert alert-danger">Errore caricamento dettagli.</div>`;
    }
}

/**
 * Fetch reviews for a given anime id and render them into the reviews container.
 *
 * - Calls the reviews API and normalizes the response to an array (handles
 *   responses that may be wrapped as `{ data: [...] }` or be the array directly).
 * - Retrieves and compiles the Handlebars reviews template and renders
 *   the list under the `reviews` context so templates can use `{{#each reviews}}`.
 * - On error logs the error and displays a warning message.
 *
 * @async
 * @param {string} id - Anime identifier (from query string).
 * @returns {Promise<void>}
 */
async function loadReviews(id, page) {
    const container = document.getElementById('reviews-container');
    const paginationContainer = document.getElementById('reviews-pagination');
    container.style.opacity = '0.5';

    try {
        const response = await axios.get(`http://localhost:3000/api/ratings/anime/${id}`, {
            params: {
                page: page,
                limit: reviewPageSize
            }
        });

        const { data, meta } = response.data;

        container.style.opacity = '1';
        if (!data || data.length === 0) {
            container.innerHTML = '<div class="alert alert-light border">Nessuna recensione presente.</div>';
            paginationContainer.style.display = 'none';
            return;
        }

        const source = document.getElementById('reviews-template').innerHTML;
        const template = Handlebars.compile(source);
        container.innerHTML = template({ reviews: data });


        if (meta && meta.totalPages > 1) {
            paginationContainer.style.display = 'flex';

            currentReviewPage = meta.page;
            totalReviewPages = meta.totalPages;

            document.getElementById('review-current-page').innerText = currentReviewPage;
            document.getElementById('review-total-pages').innerText = totalReviewPages;

            document.getElementById('btn-prev-reviews').disabled = (currentReviewPage <= 1);
            document.getElementById('btn-next-reviews').disabled = (currentReviewPage >= totalReviewPages);
        } else {
            paginationContainer.style.display = 'none';
        }
    } catch (error) {
        console.error(error);
        container.innerHTML = `<div class="alert alert-warning">Impossibile caricare recensioni.</div>`;
    }
}

/**
 * Fetch and display the average score for a given anime id.
 *
 * - Calls the average score API endpoint.
 * - Updates the `average-score` element with the retrieved score.
 * - On error logs the error and displays a warning message.
 *
 * @async
 * @param {string} id - Anime identifier (from query string).
 * @returns {Promise<void>}
 */
async function loadAverageScore(id) {
    try {
        const response = await axios.get(`http://localhost:3000/api/ratings/anime/${id}/average`);
        const data = response.data;
        if (data && data.average_score > 0) {
            const badge = document.getElementById('avg-score-badge');
            const valueSpan = document.getElementById('avg-score-value');
            const votesSpan = document.getElementById('total-votes');

            valueSpan.innerText = data.average_score;
            votesSpan.innerText = data.total_votes;

            badge.style.display = 'inline-block';
        }
    }
    catch (error) {
        console.log("Media voti non disponibile o errore:", error.message);
    }
}

/**
 *
 * Fetch and display anime recommendations based on a given anime id.
 *
 * - Calls the recommendations API endpoint.
 * - Renders the recommended animes into the `reco-container`.
 * - If no recommendations are found, hides the recommendations section.
 * - On error logs the error and hides the recommendations section.
 * @async
 * @param {string} id - Anime identifier (from query string).
 * @returns {Promise<void>}
 *
 * */
async function loadRecommendations(id) {
    const container = document.getElementById('reco-container');
    const wrapper = document.getElementById('reco-wrapper');

    try {
        console.log("Richiedo raccomandazioni complete al Gateway...");

        const response = await axios.get(`http://localhost:3000/api/recommendations/anime/${id}`);
        const animes = response.data;

        if (!animes || animes.length === 0) {
            wrapper.style.display = 'none';
            return;
        }

        const html = animes.map(anime => `
            <div class="col-6 col-md-2 mb-3">
                <div class="card h-100 shadow-sm border-0" 
                     style="cursor: pointer; transition: transform 0.2s;" 
                     onclick="window.location.href='/detail?id=${anime.id}'"
                     onmouseover="this.style.transform='scale(1.05)'"
                     onmouseout="this.style.transform='scale(1)'">
                    
                    <img src="${anime.imageUrl}" class="card-img-top rounded" 
                         style="height: 160px; object-fit: cover;" 
                         alt="${anime.title}"
                         onerror="this.onerror=null; this.src='https://placehold.co/150x200?text=No+Img';">
                    
                    <div class="card-body p-2 text-center">
                        <small class="fw-bold text-dark d-block text-truncate" title="${anime.title}">
                            ${anime.title}
                        </small>
                    </div>
                </div>
            </div>
        `).join('');

        container.innerHTML = html;
        wrapper.style.display = 'block';

    } catch (error) {
        console.error("Errore caricamento raccomandazioni:", error);
        wrapper.style.display = 'none';
    }
}

/**
 * Fetch and display characters for a given anime id.
 *
 * - Calls the characters API endpoint.
 * - Renders the characters into the `characters-container`.
 * - If no characters are found, hides the characters section.
 * - On error logs the error.
 *
 * @async
 * @param {string} id - Anime identifier (from query string).
 * @returns {Promise<void>}
 */
async function loadCharacters(id) {
    try {
        const response = await axios.get(`http://localhost:3000/api/catalog/anime/${id}/characters`);
        const characters = response.data;

        if (!characters || characters.length === 0) return;

        const container = document.getElementById('characters-container');
        document.getElementById('characters-section').style.display = 'block';

        const html = characters.map(char => `
            <div class="card border-0 shadow-sm character-card" 
                 style="min-width: 120px; width: 120px; cursor: pointer; transition: transform 0.2s;" 
                 onclick="goToCharacterDetail(${char.id})"
                 onmouseover="this.style.transform='scale(1.05)'"
                 onmouseout="this.style.transform='scale(1)'">
                 
                <div style="position: relative;">
                    <img src="${char.image}" 
                         class="card-img-top rounded" 
                         style="height: 150px; object-fit: cover;" 
                         alt="${char.name}"
                         onerror="this.src='https://via.placeholder.com/120x150?text=?'">
                    
                    <span class="badge position-absolute top-0 end-0 m-1 ${char.role === 'Main' ? 'bg-danger' : 'bg-secondary'}" 
                          style="font-size: 0.7rem; opacity: 0.9;">
                        ${char.role || 'Cast'}
                    </span>
                </div>
                
                <div class="card-body p-2 text-center">
                    <p class="card-text fw-bold mb-0 text-truncate" style="font-size: 0.85rem;" title="${char.name}">
                        ${char.name}
                    </p>
                </div>
            </div>
        `).join('');

        container.innerHTML = html;

    } catch (error) {
        console.error("Errore caricamento personaggi:", error);
    }
}

/**
 * Fetch and display staff for a given anime id.
 *
 * - Calls the staff API endpoint.
 * - Renders the staff into the `staff-container`.
 * - If no staff are found, hides the staff section.
 * - On error logs the error.
 *
 * @async
 * @param {string} id - Anime identifier (from query string).
 * @returns {Promise<void>}
 */
async function loadStaff(id) {
    try {
        console.log("Richiedo staff per anime:", id);
        const response = await axios.get(`http://localhost:3000/api/catalog/anime/${id}/staff`);
        const staffList = response.data;

        if (!staffList || staffList.length === 0) return;

        const container = document.getElementById('staff-container');
        document.getElementById('staff-section').style.display = 'block';

        const html = staffList.map(person => `
            <div class="card border-0 shadow-sm staff-card" 
                 style="min-width: 120px; width: 120px; cursor: pointer; transition: transform 0.2s;" 
                 onclick="goToPersonDetail(${person.id})"
                 onmouseover="this.style.transform='scale(1.05)'"
                 onmouseout="this.style.transform='scale(1)'">
                
                <div style="position: relative;">
                    <img src="${person.image}" 
                         class="card-img-top rounded-circle mx-auto d-block mt-2" 
                         style="height: 100px; width: 100px; object-fit: cover;" 
                         alt="${person.name}"
                         onerror="this.src='https://via.placeholder.com/100?text=Staff'">
                </div>
                
                <div class="card-body p-2 text-center">
                    <p class="card-text fw-bold mb-0 text-truncate" style="font-size: 0.85rem;" title="${person.name}">
                        ${person.name}
                    </p>
                    <small class="text-muted d-block text-truncate" style="font-size: 0.75rem;" title="${person.position}">
                        ${person.position}
                    </small>
                </div>
            </div>
        `).join('');

        container.innerHTML = html;

    } catch (error) {
        console.error("Errore caricamento staff:", error);
    }
}

/**
 * Navigate to the character detail page for a given character id.
 *
 * @param {string} id - Character identifier.
 */
function goToCharacterDetail(id) {
    console.log("Navigazione verso personaggio:", id);
    window.location.href = `/character?id=${id}`;
}

/**
 * Navigate to the person detail page for a given person id.
 *
 * @param id {string} id - Person identifier.
 *
 */
function goToPersonDetail(id) {
    console.log("Navigazione verso persona:", id);
    window.location.href = `/person?id=${id}`;
}

/**
 *
 * @type {goToPersonDetail}
 */
window.goToPersonDetail = goToPersonDetail;

/**
 *
 * @type {goToCharacterDetail}
 */
window.goToCharacterDetail = goToCharacterDetail;

/* **
 * Fetch and display anime statistics for a given anime id.
 *
 * - Calls the stats API endpoint.
 * - Populates the statistics panel with the retrieved data.
 * - On error logs the error and keeps the stats panel hidden.
 *
 * @async
 * @param {string} id - Anime identifier (from query string).
 * @returns {Promise<void>}
 */
async function loadStats(id) {
    try {
        // Chiamata al Gateway
        const response = await axios.get(`http://localhost:3000/api/stats/${id}`);
        const s = response.data;

        if (!s) return;

        // Mostra il pannello (che era nascosto)
        document.getElementById('stats-section').style.display = 'block';

        // Helper per formattare i numeri con le virgole (es. 1200 -> 1,200)
        const fmt = (num) => num ? num.toLocaleString() : "0";

        // 1. Popola i testi
        document.getElementById('stat-total').innerText = fmt(s.total);
        document.getElementById('stat-watching-val').innerText = fmt(s.watching);
        document.getElementById('stat-completed-val').innerText = fmt(s.completed);
        document.getElementById('stat-onhold-val').innerText = fmt(s.on_hold);
        document.getElementById('stat-dropped-val').innerText = fmt(s.dropped);
        document.getElementById('stat-plan-val').innerText = fmt(s.plan_to_watch);

        // 2. Calcola le percentuali per le barre
        const total = s.total || 1; // Evita divisione per zero

        // Funzione rapida per calcolare %
        const getPct = (val) => ((val || 0) / total * 100) + '%';

        // 3. Imposta la larghezza delle barre (CSS width)
        document.getElementById('bar-watching').style.width = getPct(s.watching);
        document.getElementById('bar-completed').style.width = getPct(s.completed);
        document.getElementById('bar-onhold').style.width = getPct(s.on_hold);
        document.getElementById('bar-dropped').style.width = getPct(s.dropped);
        document.getElementById('bar-plan').style.width = getPct(s.plan_to_watch);

    } catch (error) {
        console.error("Errore caricamento statistiche:", error);
        // Se fallisce, il box rimane nascosto (display: none), quindi nessun danno visivo
    }
}

