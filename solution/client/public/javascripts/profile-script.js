/**
 * Script for Profile Page
 * * This script fetches and displays user profile information
 * based on the username provided in the URL query parameters.
 * If no username is provided, it checks for a logged-in user
 * in localStorage and redirects to their profile.
 * It uses Axios to call the API Gateway, which forwards
 * the request to the Java ProfileController service.
 *
 * @param {string} username - The username of the profile to display
 * @return {void}
 *
 * */
document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const username = params.get('username');

    if (!username) {
        const session = localStorage.getItem('user_session');
        if (session) {
            const user = JSON.parse(session);
            window.location.href = `/profile?username=${user.username}`;
        } else {
            showError("Nessun utente specificato.");
        }
        return;
    }

    try {
        const response = await axios.get(`http://localhost:3000/api/catalog/profiles/${username}`);
        const p = response.data;

        document.getElementById('profile-username').innerText = p.username;
        document.getElementById('profile-location').innerText = p.location || 'Unknown';
        document.getElementById('profile-birthday').innerText = p.birthday || '-';
        document.getElementById('profile-joined').innerText = p.joined ? p.joined.split('T')[0] : '-';
        document.getElementById('profile-gender').innerText = p.gender || '-';

        // random avatar
        document.getElementById('profile-image').src = p.image_url || `https://ui-avatars.com/api/?name=${p.username}&background=random`;

        // Stats
        document.getElementById('stat-watching').innerText = p.watching || 0;
        document.getElementById('stat-completed').innerText = p.completed || 0;
        document.getElementById('stat-onhold').innerText = p.onHold || 0;
        document.getElementById('stat-dropped').innerText = p.dropped || 0;
        document.getElementById('stat-plan').innerText = p.planToWatch || 0;

        document.getElementById('profile-loading').style.display = 'none';
        document.getElementById('profile-content').style.display = 'block';

        loadUserFavorites(username);

    } catch (error) {
        console.error(error);
        showError("Impossibile caricare il profilo.");
    }
});

/**
 * Function to display an error message on the profile page
 *
 * @param msg
 * @return {void}
 * */
function showError(msg) {
    document.getElementById('profile-loading').style.display = 'none';
    const err = document.getElementById('profile-error');
    err.innerText = msg;
    err.style.display = 'block';
}

/**
 * Function to load and display user favorites
 * This function fetches the user's favorite anime, characters,
 * and people from the API Gateway and displays them in
 * categorized sections.
 *
 * @param username
 * @returns {Promise<void>}
 */
async function loadUserFavorites(username) {
    const container = document.getElementById('favs-section');

    try {

        const { data: favs } = await axios.get(`http://localhost:3000/api/favs/${username}`);

        if (!favs || favs.length === 0) {
            container.innerHTML = '<p class="text-muted">Nessun preferito trovato.</p>';
            return;
        }

        container.innerHTML = '<div class="spinner-border spinner-border-sm text-primary"></div> Caricamento...';

        const animeList = favs.filter(f => f.fav_type.toLowerCase() === 'anime');
        const charList = favs.filter(f => f.fav_type.toLowerCase() === 'character');
        const peopleList = favs.filter(f => f.fav_type.toLowerCase() === 'people');

        let html = '';

        if (animeList.length > 0) {
            const data = await fetchDetails(animeList, 'anime');
            html += buildGrid('Anime', data, '/detail?id=');
        }

        if (charList.length > 0) {
            const data = await fetchDetails(charList, 'character');
            html += buildGrid('Personaggi', data, '/character?id=');
        }

        if (peopleList.length > 0) {
            const data = await fetchDetails(peopleList, 'people');
            html += buildGrid('Staff & Persone', data, '/person?id=');
        }

        container.innerHTML = html || '<p class="text-muted">Impossibile caricare i dettagli.</p>';

    } catch (error) {
        console.error("Errore preferiti:", error);
        container.innerHTML = '<p class="text-danger">Errore generico.</p>';
    }
}

/**
 * Function to fetch details for a list of items (anime, characters, people)
 * from the catalog service.
 * This function makes parallel requests to get detailed information
 * for each item in the provided list and returns a cleaned array
 *
 * @param list
 * @param type
 * @returns {Promise<Awaited<unknown>[]>}
 */
async function fetchDetails(list, type) {
    const promises = list.map(async (item) => {
        try {
            let url = '';

            // A. Decidiamo l'URL in base al tipo
            if (type === 'anime') url = `http://localhost:3000/api/catalog/anime/${item.id}`;
            if (type === 'character') url = `http://localhost:3000/api/catalog/character/${item.id}`;
            if (type === 'people') url = `http://localhost:3000/api/catalog/person/${item.id}`;

            const res = await axios.get(url);
            let d = res.data;

            // B. "Puliamo" i dati per avere sempre {id, name, image}
            let name = "Sconosciuto";
            let image = "https://via.placeholder.com/150";

            if (type === 'anime') {
                name = d.title;
                image = d.imageUrl;
            }
            else if (type === 'character') {
                name = d.name;
                image = d.image || d.imageUrl;
            }
            else if (type === 'people') {
                // Gestione specifica per le persone (che a volte sono annidate)
                if (d.person) d = d.person;
                name = d.name || (d.familyName ? d.givenName + ' ' + d.familyName : 'Name');
                image = d.imageUrl || d.image_url || d.image;
            }

            return { id: item.id, name: name, image: image };

        } catch (e) {
            return null;
        }
    });

    // Aspetta tutte le chiamate e rimuove quelle fallite (null)
    return (await Promise.all(promises)).filter(i => i !== null);
}

/**
 * Function to build an HTML grid for a list of items, such as anime, characters, or people.
 *
 *
 * @param title
 * @param items
 * @param linkBase
 * @returns {string}
 */
function buildGrid(title, items, linkBase) {
    return `
        <h5 class="mt-4 mb-3 border-bottom pb-2">${title}</h5>
        <div class="row row-cols-2 row-cols-md-4 row-cols-lg-6 g-3">
            ${items.map(i => `
                <div class="col">
                    <div class="card h-100 shadow-sm border-0" style="cursor: pointer;" 
                         onclick="window.location.href='${linkBase}${i.id}'">
                        <img src="${i.image || ''}" class="card-img-top rounded" style="height: 140px; object-fit: cover;" 
                             onerror="this.src='https://via.placeholder.com/150'">
                        <div class="card-body p-2 text-center">
                            <small class="fw-bold d-block text-truncate">${i.name}</small>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}