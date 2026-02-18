console.log("exo-7");

console.log(jsonDatas);
// Étape 1: Afficher tous les articles dans la console
console.log("Liste des articles");
jsonDatas.forEach((article, index) => {
    console.log(`Article ${index + 1}:`);
    console.log(`- Nom: ${article.name}`);
    console.log(`- Type: ${article.type}`);
    console.log(`- Description: ${article.description}`);
    console.log(`- Prix: ${article.price} €`);
    console.log(`- Quantité: ${article.quantity}`);
    console.log("-----------------------------");
});

// Étape 2: Créer un objet de traduction des types
const typeTranslations = {
    car: "Voiture",
    house: "Maison",
    game: "Jeu de société",
    videoGame: "Jeux Vidéo",
    show: "Spectacle/Événement"
};

console.log("Traductions des types");
console.log(typeTranslations);

// Étape 3: Ajouter le type traduit à chaque article
jsonDatas.forEach(article => {
    article.translatedType = typeTranslations[article.type] || article.type;
});

// Vérification
console.log("=== Articles avec types traduits ===");
jsonDatas.forEach((article, index) => {
    console.log(`Article ${index + 1}: ${article.name} (${article.translatedType})`);
});

// Étape 4: Fonction pour afficher les articles dans la page
function displayArticles(articles) {
    const container = document.getElementById('articles-container');
    container.innerHTML = ''; // Vide le conteneur

    if (articles.length === 0) {
        container.innerHTML = '<p>Aucun article trouvé.</p>';
        return;
    }

    articles.forEach(article => {
        const articleElement = document.createElement('div');
        articleElement.className = 'col-md-4 mb-4';

        articleElement.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">${article.name}</h5>
                    <h6 class="card-subtitle mb-2 text-muted">${article.translatedType}</h6>
                    <p class="card-text">${article.description || 'Pas de description'}</p>
                    <p class="card-text"><strong>Prix:</strong> ${article.price} €</p>
                    <p class="card-text"><strong>Quantité:</strong> ${article.quantity}</p>
                </div>
            </div>
        `;

        container.appendChild(articleElement);
    });
}

// Afficher tous les articles au chargement
displayArticles(jsonDatas);

// Étape 5: Filtrer les articles par type
document.getElementById('filter-button').addEventListener('click', () => {
    const filterValue = document.getElementById('type-filter').value.trim().toLowerCase();

    if (!filterValue) {
        displayArticles(jsonDatas);
        return;
    }

    const filteredArticles = jsonDatas.filter(article =>
        article.type.toLowerCase().includes(filterValue)
    );

    displayArticles(filteredArticles);
});

// Étape 6: Gérer la checkbox pour les articles en stock
document.getElementById('filter-button').addEventListener('click', () => {
    const filterValue = document.getElementById('type-filter').value.trim().toLowerCase();
    const hideOutOfStock = document.getElementById('hide-out-of-stock').checked;

    let filteredArticles = [...jsonDatas]; // Copie du tableau original

    // Filtre par type
    if (filterValue) {
        filteredArticles = filteredArticles.filter(article =>
            article.type.toLowerCase().includes(filterValue)
        );
    }

    // Filtre par stock
    if (hideOutOfStock) {
        filteredArticles = filteredArticles.filter(article => article.quantity > 0);
    }

    displayArticles(filteredArticles);
});

// Étape 7: Fonction de tri
document.getElementById('sort-button').addEventListener('click', () => {
    const sortBy = document.getElementById('sort-by').value;
    const sortOrder = document.getElementById('sort-order').value;

    if (!sortBy) return; // Si aucun critère de tri n'est sélectionné

    const sortedArticles = [...jsonDatas].sort((a, b) => {
        // Comparaison pour le tri
        let comparison = 0;

        if (sortBy === 'name') {
            comparison = a.name.localeCompare(b.name);
        } else if (sortBy === 'price') {
            comparison = a.price - b.price;
        }

        // Inverser l'ordre si descendant
        return sortOrder === 'desc' ? -comparison : comparison;
    });

    displayArticles(sortedArticles);
});
// Étape 8: Ajout d'un nouvel article
document.getElementById('add-article-form').addEventListener('submit', (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    const newArticle = {
        name: document.getElementById('article-name').value,
        type: document.getElementById('article-type').value,
        description: document.getElementById('article-description').value,
        price: parseFloat(document.getElementById('article-price').value),
        quantity: parseInt(document.getElementById('article-quantity').value)
    };

    // Ajouter le type traduit
    newArticle.translatedType = typeTranslations[newArticle.type] || newArticle.type;

    // Ajouter à notre tableau
    jsonDatas.push(newArticle);

    // Réafficher tous les articles
    displayArticles(jsonDatas);

    // Réinitialiser le formulaire
    e.target.reset();

    // Afficher un message de confirmation
    alert(`Article "${newArticle.name}" ajouté avec succès!`);
});

