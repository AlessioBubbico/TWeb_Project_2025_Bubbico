/**
 * Script for Character Detail Page
 * Loads character info and voice actors dynamically
 * Author: Alessio Bubbico
 *
 */
document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const charId = urlParams.get('id');

    if (!charId) {
        document.getElementById('char-name').innerText = "Personaggio non specificato";
        return;
    }

    loadCharacterInfo(charId);

    loadVoiceActors(charId);
});

async function loadCharacterInfo(charId) {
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
        console.error("Errore info personaggio:", error);
        document.getElementById('char-name').innerText = "Errore caricamento";
    }
}

/**
 * Loads and displays voice actors for the character
 * @param {number} charId - The character ID
 *
 */
async function loadVoiceActors(charId) {
    try {
        const response = await axios.get(`http://localhost:3000/api/catalog/character/${charId}/voices`);
        const voices = response.data;

        if (!voices || voices.length === 0) return;

        const container = document.getElementById('voices-container');
        document.getElementById('voices-section').style.display = 'block';

        const html = voices.map(item => {

            const personId = item.id;
            const name = item.name;
            const image = item.image || 'https://via.placeholder.com/100?text=Actor';
            const language = item.language;

            return `
            <div class="card border-0 shadow-sm staff-card" 
                 style="min-width: 140px; width: 140px; cursor: pointer; transition: transform 0.2s;" 
                 onclick="goToPersonDetail(${personId})"
                 onmouseover="this.style.transform='scale(1.05)'"
                 onmouseout="this.style.transform='scale(1)'">
                
                <div style="position: relative;">
                    <img src="${image}" 
                         class="card-img-top rounded-circle mx-auto d-block mt-2" 
                         style="height: 100px; width: 100px; object-fit: cover;" 
                         alt="${name}">
                    
                    <span class="badge position-absolute bottom-0 start-50 translate-middle-x bg-dark bg-opacity-75" 
                          style="font-size: 0.7rem; width: 90%;">
                        ${language}
                    </span>
                </div>
                
                <div class="card-body p-2 text-center">
                    <p class="card-text fw-bold mb-0 text-truncate" style="font-size: 0.85rem;" title="${name}">
                        ${name}
                    </p>
                </div>
            </div>
            `;
        }).join('');

        container.innerHTML = html;

    } catch (error) {
        console.error("Errore caricamento doppiatori:", error);
    }
}

/**
 * Navigates to the person detail page
 * @param id
 *
 */
window.goToPersonDetail = function(id) {
    console.log("Navigazione verso persona:", id);
    window.location.href = `/person?id=${id}`;
};