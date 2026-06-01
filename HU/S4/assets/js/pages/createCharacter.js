import { loadHTML } from '../utils/helpers.js';
import { navigateTo } from '../app.js';

export async function renderCreateCharacter() {
    const content = document.getElementById('content');
    //carga el html de la vista
    content.innerHTML = await loadHTML('/assets/js/views/createCharacter.html');

    //cancela y vuelve al home
    document.getElementById('btn-cancel').addEventListener('click', () => {
        navigateTo('/');
    });

    //guarda el personaje
    document.getElementById('btn-save').addEventListener('click', () => {
        const name    = document.getElementById('f-name').value;
        const species = document.getElementById('f-species').value;
        const gender  = document.getElementById('f-gender').value;
        const status  = document.getElementById('f-status').value;
        const image   = document.getElementById('f-image').value;

        //valida campos obligatorios
        if (!name || !species) {
            document.getElementById('form-feedback').textContent = 'Nombre y especie son obligatorios.';
            return;
        }

        //crea el objeto personaje
        const newCharacter = {
            id: 'local_' + Date.now(),
            name, species, gender, status,
            image: image || 'https://rickandmortyapi.com/api/character/avatar/unknown.jpeg'
        };

        //guarda en localStorage
        const saved = JSON.parse(localStorage.getItem('customCharacters')) || [];
        saved.push(newCharacter);
        localStorage.setItem('customCharacters', JSON.stringify(saved));

        alert('¡Personaje creado correctamente!');
        navigateTo('/');
    });
}
