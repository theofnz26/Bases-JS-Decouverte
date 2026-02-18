// you can write js here
console.log('exo-3');




function getPlayerChoice(playerInput) {
    // On convertit ce que l'utilisateur a écrit en minuscules
    let choice = playerInput.toLowerCase();

    // On vérifie si le choix est l'une des trois options autorisées
    // AJOUT : "dragon" est ajouté comme cheat code valide
    if (
        choice === "épée" ||
        choice === "baguette" ||
        choice === "bouclier" ||
        choice === "dragon" // <- CHEAT CODE ajouté ici
    ) {
        // Si oui, on retourne la valeur correcte
        return choice;
    } else {
        // Si non, on informe dans la console que c'est une erreur
        console.log("Erreur : vous devez choisir 'épée', 'baguette', 'bouclier' ou 'dragon' (cheat code)");
    }
}

function getComputerChoice() {
    // Tableau contenant les choix possibles
    const choices = ["épée", "baguette", "bouclier"];

    // Génère un nombre aléatoire entre 0 et 2
    const randomIndex = Math.floor(Math.random() * 3);

    // Retourne l'élément correspondant dans le tableau
    return choices[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {

    // --- CHEAT CODE ---
    // Si le joueur tape "dragon", il gagne automatiquement
    if (playerChoice === "dragon") {
        return "player";
    }

    // Cas d'égalité
    if (playerChoice === computerChoice) {
        return "tie";
    }

    // Cas où le joueur gagne
    if (
        (playerChoice === "épée" && computerChoice === "baguette") ||
        (playerChoice === "baguette" && computerChoice === "bouclier") ||
        (playerChoice === "bouclier" && computerChoice === "épée")
    ) {
        return "player";
    }

    // Sinon, l'ordinateur gagne
    return "computer";
}

function playRound(playerInput) {
    // 1. On récupère le choix validé du joueur
    const playerChoice = getPlayerChoice(playerInput);

    // Si le joueur a fait une erreur, on arrête la fonction
    if (!playerChoice) {
        return "invalid";
    }

    // 2. Choix aléatoire de l'ordinateur
    const computerChoice = getComputerChoice();

    // 3. Détermination du vainqueur
    const winner = determineWinner(playerChoice, computerChoice);

    // 4. Affichage du résumé
    console.log("Vous avez choisi : " + playerChoice);
    console.log("L'ordinateur a choisi : " + computerChoice);

    if (winner === "tie") {
        console.log("Égalité !");
    } else if (winner === "player") {
        console.log("Vous gagnez cette manche !");
    } else {
        console.log("L'ordinateur gagne cette manche !");
    }

    // 5. On retourne le résultat
    return winner;
}

function playGame() {
    let playerScore = 0;
    let computerScore = 0;

    console.log("=== Début de la partie (5 manches) ===");

    for (let i = 1; i <= 5; i++) {
        console.log("----- Manche " + i + " -----");

        const result = playRound(prompt("Choisissez : épée, baguette, bouclier ou dragon"));

        if (result === "player") {
            playerScore++;
        } else if (result === "computer") {
            computerScore++;
        } // "tie" ne change pas le score

        console.log("Score actuel : Joueur " + playerScore + " - " + computerScore + " Ordinateur");
    }

    console.log("=== Fin de la partie ===");

    if (playerScore > computerScore) {
        console.log("Vous remportez la partie !");
    } else if (computerScore > playerScore) {
        console.log("L'ordinateur gagne la partie !");
    } else {
        console.log("Match nul !");
    }
}

// --------- LANCEMENT DU JEU ---------
playGame(); // <-- Nécessaire pour que quelque chose s'affiche dans la console
