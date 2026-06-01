/**
 * Episode Card Component
 */
/**
 * Episode Card Component
 */

// Mapa de imágenes por temporada
const seasonImages = {
    1: 'https://es.web.img3.acsta.net/c_225_300/pictures/18/10/31/17/34/2348073.jpg',
    2: 'https://es.web.img3.acsta.net/c_225_300/pictures/18/10/31/17/34/3276204.jpg',
};

/**
 * Extrae el número de temporada del código del episodio.
 * Ejemplo: "S01E04" → 1
 * 
 * @param {string} episodeCode
 * @returns {number}
 */
function getSeasonNumber(episodeCode) {
    const match = episodeCode.match(/S(\d+)/i);
    return match ? parseInt(match[1]) : 1;
}

export function episodeCard(episode) {
    const season = getSeasonNumber(episode.episode);
    const image = seasonImages[season] || seasonImages[1];

    return `
        <article class="card">
            <img
                src="${image}"
                alt="Temporada ${season}"
            >

            <div class="card-body">
                <h3>${episode.name}</h3>
                <p>
                    <strong>Episodio:</strong>
                    ${episode.episode}
                </p>
                <p>
                    <strong>Fecha de emisión:</strong>
                    ${episode.air_date}
                </p>
                <p>
                    <strong>Personajes:</strong>
                    ${episode.characters.length}
                </p>
            </div>
        </article>
    `;
}