document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) return;

    try {
        const response = await axios.get(`http://localhost:3000/api/catalog/person/${id}`);
        // NOTA: Ora i dati della persona sono dentro response.data.person
        const fullData = response.data;
        const p = fullData.person;

        console.log("Dati completi:", fullData);

        // --- 1. DATI PERSONALI ---
        document.title = p.name + " - AnimeApp";
        document.getElementById('person-name').innerText = p.name;

        // Immagine
        const imgElement = document.getElementById('person-image');
        if (imgElement) imgElement.src = p.imageUrl || 'https://via.placeholder.com/250?text=No+Image';

        // Nomi Alternativi
        const altNamesElem = document.getElementById('person-native-name');
        if (altNamesElem) {
            // Uniamo i nomi alternativi se ci sono
            if (fullData.alternateNames && fullData.alternateNames.length > 0) {
                altNamesElem.innerText = fullData.alternateNames.join(", ");
                altNamesElem.style.fontSize = "1.2rem";
            } else {
                // Fallback su family+given name
                altNamesElem.innerText = `${p.familyName || ''} ${p.givenName || ''}`;
            }
        }

        // Info Base
        if(document.getElementById('person-location'))
            document.getElementById('person-location').innerText = p.relevantLocation || "Sconosciuto";

        if(document.getElementById('person-birthday'))
            document.getElementById('person-birthday').innerText = p.birthday ? p.birthday.split('T')[0] : "N/A";

        if(document.getElementById('person-favorites'))
            document.getElementById('person-favorites').innerText = p.favorites ? p.favorites.toLocaleString() : '0';

        if(document.getElementById('person-about'))
            document.getElementById('person-about').innerText = p.about || "Nessuna biografia disponibile.";

        // Sito Web
        const websiteSection = document.getElementById('website-section');
        const websiteBtn = document.getElementById('person-website');
        if (websiteSection && websiteBtn) {
            if (p.websiteUrl) {
                websiteBtn.href = p.websiteUrl;
                websiteSection.style.display = 'block';
            } else {
                websiteSection.style.display = 'none';
            }
        }

        // --- 2. GENERAZIONE LISTA LAVORI (Staff & Voice) ---
        renderWorksList('staff-works-container', fullData.staffPositions, 'Staff Works');
        renderWorksList('voice-works-container', fullData.voiceRoles, 'Voice Acting Roles');

    } catch (error) {
        console.error("Errore script persona:", error);
        document.getElementById('person-name').innerText = "Errore caricamento dati";
    }
});

// Funzione Helper per generare le card dei lavori
function renderWorksList(containerId, worksList, title) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!worksList || worksList.length === 0) {
        container.innerHTML = '<p class="text-muted">Nessun lavoro registrato.</p>';
        return;
    }

    const html = worksList.map(work => `
        <div class="col-md-2 col-4 mb-3">
            <div class="card h-100 border-0 shadow-sm" style="cursor: pointer;" onclick="window.location.href='/detail?id=${work.animeId}'" onmouseover="this.style.transform='scale(1.05)'"
                 onmouseout="this.style.transform='scale(1)'">
                <img src="${work.image}" class="card-img-top" style="height: 120px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/100'">
                <div class="card-body p-2">
                    <p class="card-text small fw-bold text-truncate mb-0" title="${work.title}">${work.title}</p>
                    <small class="text-muted text-truncate d-block">${work.role}</small>
                </div>
            </div>
        </div>
    `).join('');

    container.innerHTML = html;
}