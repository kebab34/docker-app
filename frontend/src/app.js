const API_URL = 'http://localhost:3000';

async function checkStatus() {
    const statusDiv = document.getElementById('status');

    try {
        statusDiv.innerHTML = '<p>Vérification en cours...</p>';

        const response = await fetch(`${API_URL}/status`);
        const data = await response.json();

        if (data.status === 'OK') {
            statusDiv.className = 'status-box success';
            statusDiv.innerHTML = `
                <h3>✅ ${data.status}</h3>
                <p>${data.message}</p>
            `;
        } else {
            statusDiv.className = 'status-box error';
            statusDiv.innerHTML = '<p>⚠️ Statut inconnu</p>';
        }
    } catch (error) {
        statusDiv.className = 'status-box error';
        statusDiv.innerHTML = `
            <h3>❌ Erreur de connexion</h3>
            <p>Impossible de contacter l'API</p>
            <p class="error-message">${error.message}</p>
        `;
    }
}

async function loadItems() {
    const itemsList = document.getElementById('items-list');
    const itemsCount = document.getElementById('items-count');

    try {
        itemsList.innerHTML = '<p class="loading">Chargement des items...</p>';
        itemsCount.innerHTML = '';

        const response = await fetch(`${API_URL}/items`);
        const data = await response.json();

        if (data.success && data.items.length > 0) {
            itemsCount.innerHTML = `📊 ${data.count} item(s) trouvé(s)`;

            itemsList.innerHTML = data.items.map(item => `
                <div class="item-card">
                    <h3>${item.name}</h3>
                    <p>${item.description || 'Pas de description'}</p>
                    <p class="item-id">ID: ${item.id}</p>
                </div>
            `).join('');
        } else {
            itemsList.innerHTML = '<p class="loading">Aucun item trouvé</p>';
        }
    } catch (error) {
        itemsList.innerHTML = `
            <div class="error-message">
                <h3>❌ Erreur</h3>
                <p>Impossible de charger les items</p>
                <p>${error.message}</p>
            </div>
        `;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    checkStatus();
    loadItems();
});
