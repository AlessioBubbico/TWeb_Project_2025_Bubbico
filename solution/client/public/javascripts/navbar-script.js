/**
 * Navbar Script
 * This script manages the display of the navigation bar based on user session data stored in localStorage.
 * It shows or hides elements depending on whether the user is logged in or not.
 * Author: Alessio Bubbico
 *
 * Dependencies: None
 *
 */
document.addEventListener('DOMContentLoaded', () => {
    const session = localStorage.getItem('user_session');
    const loginBtn = document.getElementById('nav-login-btn');
    const userMenu = document.getElementById('nav-user-menu');

    if (session) {
        const user = JSON.parse(session);

        if(loginBtn) loginBtn.style.display = 'none';

        if(userMenu) {
            userMenu.style.display = 'block';

            const nameDisplay = document.getElementById('nav-username-display');
            if(nameDisplay) nameDisplay.innerText = user.username;

            const imgElement = document.getElementById('nav-user-img');
            if(imgElement) {
                const imgUrl = user.image || `https://ui-avatars.com/api/?name=${user.username}&background=random`;
                imgElement.src = imgUrl;
            }

            const profileLink = document.getElementById('link-my-profile');
            if(profileLink) profileLink.href = `/profile?username=${user.username}`;
        }
    } else {
        if(loginBtn) loginBtn.style.display = 'block';
        if(userMenu) userMenu.style.display = 'none';
    }

    const logoutBtn = document.getElementById('btn-logout');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('user_session');
            window.location.href = '/login';
        });
    }
});