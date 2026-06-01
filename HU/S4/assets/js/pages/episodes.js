import { loadHTML } from '../utils/helpers.js';
import { getEpisodes } from '../services/api.js';
import { episodeCard } from '../components/episodeCard.js';

/**
 * Renderiza Episodios
 */
export async function renderEpisodes() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML(
        '/assets/js/views/episodes.html'
    );
    const container = document.getElementById('episodes-container');
    const episodes = await getEpisodes();
    container.innerHTML = episodes
        .map(episode => episodeCard(episode))
        .join('');
}