// you can write js here

console.log('exo-5');

// On prend la phrase et on la met en minuscules 
const input = "je suis une licorne".toLowerCase(); //.toLowerCase C’est une fonction JavaScript qui transforme toutes les lettres d’un texte en minuscules.

// Tableau contenant toutes les voyelles que l'on veut détecter
const vowels = ["a", "e", "i", "o", "u"];

// Tableau vide qui va contenir les voyelles trouvées
const resultArray = [];

// Première boucle : elle parcourt chaque caractère de la phrase "input"
for (let i = 0; i < input.length; i++) {

  // Deuxième boucle : elle parcourt toutes les voyelles du tableau "vowels"
  for (let j = 0; j < vowels.length; j++) {

    // Si la lettre actuelle de input (input[i]) est égale à la voyelle vowels[j]
    if (input[i] === vowels[j]) {

      // Alors on ajoute cette voyelle dans resultArray
      resultArray.push(input[i]);

      // Condition spéciale : si la voyelle est "e" OU "u"
      if (input[i] === "e" || input[i] === "u") {

        // On ajoute une deuxième fois la même voyelle
        resultArray.push(input[i]);
      }
    }

  }

}

// On colle toutes les voyelles en une seule chaîne, puis on met en majuscules
console.log(resultArray.join("").toUpperCase());//.toUpperCase C’est une fonction JavaScript qui transforme toutes les lettres d’un texte en majuscule.
