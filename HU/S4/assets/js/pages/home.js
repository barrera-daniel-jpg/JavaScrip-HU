import { loadHTML } from '../utils/helpers.js';
import { getCharacters } from '../services/api.js';
import { characterCard } from '../components/characterCard.js';

export async function renderHome() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML('/assets/js/views/home.html');

    const container = document.getElementById('characters-container');
    const characters = await getCharacters();

    //personajes locales creados por el usuario
    const localChars = JSON.parse(localStorage.getItem('customCharacters')) || [];

    //ediciones guardadas sobre personajes de la API
    const apiEdits = JSON.parse(localStorage.getItem('apiEdits')) || {};

    //aplica ediciones a personajes de la API sin modificarlos
    const apiChars = characters.map(c => ({
        ...c,
        ...(apiEdits[c.id] || {})
    }));

    // Ocultar personajes eliminados (guardados en localStorage)
    const deletedIds = JSON.parse(localStorage.getItem('deletedIds')) || [];
    const visibleApiChars = apiChars.filter(c => !deletedIds.includes(String(c.id)));

    container.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <button onclick="window.navigateTo('/create')">+ Crear personaje</button>
        </div>
        ${[...visibleApiChars, ...localChars].map(c => characterCard(c)).join('')}
    `;
}
