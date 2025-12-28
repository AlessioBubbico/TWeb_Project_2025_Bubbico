// DOMContentLoaded handler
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

    loadAnimeDetails(animeId);
    loadReviews(animeId);
});

// loadAnimeDetails function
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

// loadReviews function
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
async function loadReviews(id) {
    const container = document.getElementById('reviews-container');
    try {
        const response = await axios.get(`http://localhost:3000/api/ratings/anime/${id}`);


        const reviewsList = response.data.data ? response.data.data : response.data;
        const source = document.getElementById('reviews-template').innerHTML;
        const template = Handlebars.compile(source);

        container.innerHTML = template({ reviews: reviewsList });

    } catch (error) {
        console.error(error);
        container.innerHTML = `<div class="alert alert-warning">Impossibile caricare recensioni.</div>`;
    }
}