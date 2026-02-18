// Cours 8 de Codecademy
console.log("exo-6");

var joeInfo = {
    name: "Joe's house",
    rooms: 5,
    garage: false,
    bathrooms: 1 + 2,
    cars: ['Clio', 'Van'],
};
// ! Ne faites pas de modification au dessus de cette ligne !

// 1. Afficher le nombre de voitures de Joe
console.log(joeInfo.cars.length); // 2

// 2. Changer le nombre de salles de bains et afficher
joeInfo.bathrooms = 1;
console.log(joeInfo.bathrooms); // 1

// 3. Joe acquiert un garage : mettre à jour et afficher
joeInfo.garage = true;
console.log(joeInfo.garage); // true

// On crée un objet vide pour représenter notre équipe


// Je crée un objet vide : c'est ma boîte où je vais ranger les infos de mon équipe.
let team = {};

// J'ajoute une propriété players : un tableau vide pour stocker mes joueurs.
team.players = [];

// J'ajoute une propriété games : un tableau vide pour stocker mes matchs.
team.games = [];

// J'ajoute un premier joueur dans la liste.
team.players.push({ firstName: "Pablo", lastName: "Sanchez", age: 11 });

// J'ajoute un deuxième joueur dans la liste.
team.players.push({ firstName: "Marie", lastName: "Dupont", age: 14 });

// J'ajoute un premier match joué.
team.games.push({ opponent: "Broncos", teamPoints: 42, opponentPoints: 27 });

// J'ajoute un deuxième match.
team.games.push({ opponent: "Lions", teamPoints: 35, opponentPoints: 40 });

// Je crée une méthode addPlayer pour ajouter un joueur facilement.
team.addPlayer = function (firstName, lastName, age) {
    this.players.push({ firstName, lastName, age });
};

// Je crée une méthode addGame pour ajouter un match facilement.
team.addGame = function (opponent, teamPoints, opponentPoints) {
    this.games.push({ opponent, teamPoints, opponentPoints });
};

// Je teste ma méthode en ajoutant Lucas.
team.addPlayer("Lucas", "Martin", 16);

// J'ajoute Anna aussi.
team.addPlayer("Anna", "Moreau", 13);

// J'ajoute un match contre les Tigers.
team.addGame("Tigers", 50, 45);

// J'ajoute un match contre les Sharks.
team.addGame("Sharks", 38, 30);

// Je crée une variable pour additionner tous les points de mon équipe.
let totalPoints = 0;

// Je parcours tous les matchs et j'ajoute les points marqués.
for (let game of team.games) {
    totalPoints += game.teamPoints;
}

// Je crée une variable pour accumuler les points des adversaires.
let totalOpponentPoints = 0;

// Je fais pareil avec les points adverses.
for (let game of team.games) {
    totalOpponentPoints += game.opponentPoints;
}

// Je calcule la moyenne des points adverses.
let averageOpponentPoints = totalOpponentPoints / team.games.length;

// Je crée une fonction pour trouver le joueur le plus âgé.
function getOldestPlayer() {
    // Je prends le premier joueur comme référence.
    let oldest = team.players[0];

    // Je parcours tous les joueurs.
    for (let player of team.players) {
        // Si je trouve un joueur plus âgé, je le remplace.
        if (player.age > oldest.age) {
            oldest = player;
        }
    }

    // Je retourne le joueur le plus vieux trouvé.
    return oldest;
}

// Je trie les joueurs par ordre alphabétique (par nom de famille).
team.players.sort((a, b) => a.lastName.localeCompare(b.lastName));

console.log("Liste des joueurs :", team.players);
console.log("Liste des matchs :", team.games);
console.log("Total points de l'équipe :", totalPoints);
console.log("Total points adverses :", totalOpponentPoints);
console.log("Moyenne points adverses :", averageOpponentPoints);
console.log("Joueur le plus âgé :", getOldestPlayer());
