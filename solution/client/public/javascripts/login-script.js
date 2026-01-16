/**
 * Script for handling user login.
 * This script checks if the user exists by querying the Gateway API.
 * If the user exists, it simulates a login by storing user info in localStorage.
 * If the user does not exist, it shows an error message.
 * Author: Alessio Bubbico
 *
 * Dependencies: Axios (included via CDN in the HTML)
 *
 */
document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const usernameInput = document.getElementById('usernameInput');
    const errorBox = document.getElementById('login-error');
    const username = usernameInput.value.trim();

    if (!username) return;

    errorBox.classList.add('d-none');
    usernameInput.classList.remove('is-invalid');

    try {

        const response = await axios.get(`http://localhost:3000/api/catalog/profiles/${username}`);

        console.log("Utente trovato:", response.data);

        const userSession = {
            username: response.data.username,
            image: response.data.image_url || `https://ui-avatars.com/api/?name=${username}`
        };

        localStorage.setItem('user_session', JSON.stringify(userSession));

        window.location.href = '/';

    } catch (error) {
        console.error("Login fallito:", error);
        errorBox.classList.remove('d-none');
        usernameInput.classList.add('is-invalid');
    }
});