import { loadHTML } from '../utils/helpers.js';
import { navigateTo } from '../app.js';

export async function renderEditCharacter() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML('/assets/js/views/editCharacter.html');

    // Obtiene el id desde la URL
    const id = new URLSearchParams(window.location.search).get('id');

    // Busca en locales primero
    const localChars = JSON.parse(localStorage.getItem('customCharacters')) || [];
    const isLocal = localChars.find(c => String(c.id) === id);

    // Busca en ediciones de API
    const apiEdits = JSON.parse(localStorage.getItem('apiEdits')) || {};

    let character = isLocal;

    // Si no es local, busca en la API
    if (!character) {
        try {
            const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
            if (!res.ok) throw new Error('Personaje no encontrado');
            const data = await res.json();
            character = { ...data, ...(apiEdits[id] || {}) };
        } catch (error) {
            alert('Personaje no encontrado.');
            navigateTo('/');
            return;
        }
    }

    if (!character) {
        alert('Personaje no encontrado.');
        navigateTo('/');
        return;
    }

    // Rellena el formulario
    document.getElementById('f-name').value    = character.name;
    document.getElementById('f-species').value = character.species;
    document.getElementById('f-status').value  = character.status;

    // Botón cancelar
    document.getElementById('btn-cancel').addEventListener('click', () => navigateTo('/'));

    // Botón guardar (editar)
    document.getElementById('btn-save').addEventListener('click', () => {
        const name    = document.getElementById('f-name').value;
        const species = document.getElementById('f-species').value;
        const status  = document.getElementById('f-status').value;

        if (!name || !species) {
            document.getElementById('form-feedback').textContent = 'Nombre y especie son obligatorios.';
            return;
        }

        if (isLocal) {
            // Edita el personaje local
            const idx = localChars.findIndex(c => String(c.id) === id);
            localChars[idx] = { ...localChars[idx], name, species, status };
            localStorage.setItem('customCharacters', JSON.stringify(localChars));
        } else {
            // Guarda edición sin tocar la API
            apiEdits[id] = { name, species, status };
            localStorage.setItem('apiEdits', JSON.stringify(apiEdits));
        }

        alert('¡Cambios guardados!');
        navigateTo('/');
    });

    // Botón Eliminar 
    (function addDeleteButton() {
        const formActions = document.querySelector('.form-actions');
        if (!formActions) return;

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.id = 'btn-delete';
        deleteBtn.textContent = '🗑️ Eliminar';
        deleteBtn.className = 'btn btn-danger';

        formActions.appendChild(deleteBtn);

        deleteBtn.addEventListener('click', () => {
            const name = character?.name || 'este personaje';
            if (!confirm(`¿Eliminar ${name}? Esta acción no se puede deshacer.`)) return;

            try {
                // Si es local, eliminar de customCharacters
                if (isLocal) {
                    const saved = JSON.parse(localStorage.getItem('customCharacters')) || [];
                    const filtered = saved.filter(c => String(c.id) !== String(id));
                    localStorage.setItem('customCharacters', JSON.stringify(filtered));
                } else {
                    // Marca como eliminado para ocultar en la lista
                    const deletedIds = JSON.parse(localStorage.getItem('deletedIds')) || [];
                    if (!deletedIds.includes(String(id))) {
                        deletedIds.push(String(id));
                        localStorage.setItem('deletedIds', JSON.stringify(deletedIds));
                    }
                    // limpiar ediciones si existieran
                    const edits = JSON.parse(localStorage.getItem('apiEdits')) || {};
                    if (edits[id]) { delete edits[id]; localStorage.setItem('apiEdits', JSON.stringify(edits)); }
                }

                // Mensaje y volver al home
                alert('Personaje eliminado');
                navigateTo('/');
            } catch (err) {
                console.error('Error al eliminar:', err);
                alert('No se pudo eliminar el personaje. Intenta nuevamente.');
            }
        });
    })();
}