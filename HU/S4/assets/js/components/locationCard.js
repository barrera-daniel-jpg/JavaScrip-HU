/**
 * Location Card Component
 */

export function locationCard(location) {
    return `
        <article class="card">
            <div class="card-body">
                <h3>${location.name}</h3>
                <p><strong>Tipo:</strong> ${location.type}</p>
                <p><strong>Dimensión:</strong> ${location.dimension}</p>
                <p><strong>Residentes:</strong> ${location.residents.length}</p>
            </div>
        </article>
    `;
}