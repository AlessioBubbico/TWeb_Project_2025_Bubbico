/**
 * Person Detail Script
 * This script fetches and displays detailed information about a person
 * from the AnimeApp API based on the 'id' query parameter in the URL.
 * It populates the HTML elements with the retrieved data, including name, image,
 * alternate names, location, birthday, favorites, biography, website link,
 * staff works, and voice acting roles.
 *
 */
document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) return;

    try {
        const response = await axios.get(`http://localhost:3000/api/catalog/person/${id}`);

        const fullData = response.data;
        const p = fullData.person;

        console.log("Dati completi:", fullData);

        document.title = p.name + " - AnimeApp";
        document.getElementById('person-name').innerText = p.name;


        const imgElement = document.getElementById('person-image');
        if (imgElement) imgElement.src = p.imageUrl || 'https://via.placeholder.com/250?text=No+Image';

        const altNamesElem = document.getElementById('person-native-name');
        if (altNamesElem) {

            if (fullData.alternateNames && fullData.alternateNames.length > 0) {
                altNamesElem.innerText = fullData.alternateNames.join(", ");
                altNamesElem.style.fontSize = "1.2rem";
            } else {
                altNamesElem.innerText = `${p.familyName || ''} ${p.givenName || ''}`;
            }
        }


        if(document.getElementById('person-location'))
            document.getElementById('person-location').innerText = p.relevantLocation || "Sconosciuto";

        if(document.getElementById('person-birthday'))
            document.getElementById('person-birthday').innerText = p.birthday ? p.birthday.split('T')[0] : "N/A";

        if(document.getElementById('person-favorites'))
            document.getElementById('person-favorites').innerText = p.favorites ? p.favorites.toLocaleString() : '0';

        if(document.getElementById('person-about'))
            document.getElementById('person-about').innerText = p.about || "Nessuna biografia disponibile.";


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


        renderWorksList('staff-works-container', fullData.staffPositions, 'Staff Works');
        renderWorksList('voice-works-container', fullData.voiceRoles, 'Voice Acting Roles');

    } catch (error) {
        console.error("Errore script persona:", error);
        document.getElementById('person-name').innerText = "Errore caricamento dati";
    }
});

/**
 * Renders a list of works into a specified container.
 * @param {string} containerId - The ID of the container element.
 * @param {Array} worksList - The list of works to render.
 * @param {string} title - The title for the works section.
 */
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