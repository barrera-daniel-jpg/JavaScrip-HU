import { renderHome } from './pages/home.js';
import { renderContacts } from './pages/contacts.js';
import { renderAbout } from './pages/about.js';
import { renderCreateCharacter } from './pages/createCharacter.js';
import { renderEditCharacter } from './pages/editCharacter.js';
import { renderLocations } from './pages/locationes.js';
import { renderEpisodes } from './pages/episodes.js';

const routes = {
    '/': renderHome,
    '/contacts': renderContacts,
    '/about': renderAbout,
    '/create': renderCreateCharacter,
    '/edit': renderEditCharacter,
    '/episodes': renderEpisodes,
    '/locationes': renderLocations,
};

export async function router() {
    const path = window.location.pathname;
    const render = routes[path];
    if (render) {
        await render();
    } else {
        document.getElementById('content').innerHTML = `
            <section>
                <h2>404 - Página no encontrada</h2>
            </section>
        `;
    }
}
