// you can write js here

console.log('exo-4');

/*let secretMessage = ["Learning", "isn't", "about", "what", "you", "get", "easily", "the", 
    "first", "time,", "it's", "about", "what", "you", "can", "figure", "out.", 
    "-2015,", "Chris", "Pine,", "Learn", "JavaScript"];

    secretMessage.pop();
    secretMessage.push("to", "program");
    secretMessage[6] = "right";
    secretMessage.shift();
    secretMessage.unshift("Programming");
    secretMessage.splice(5, 5, "know");
    console.log(secretMessage.join(" "));*/


// On crée notre tableau secret (liste de mots)
let secretMessage = [
    "Learning", "isn't", "about", "what", "you", "get", "easily", "the",
    "first", "time,", "it's", "about", "what", "you", "can", "figure",
    "out.", "-2015,", "Chris", "Pine,", "Learn", "JavaScript"
];

// .pop() = retire le DERNIER élément du tableau
secretMessage.pop();

// .push(a, b) = ajoute des éléments A LA FIN du tableau
secretMessage.push("to", "program");

// secretMessage[6] = ...  = remplace l’élément à l’index 6 par un nouveau mot
secretMessage[6] = "right";

// .shift() = retire le PREMIER élément du tableau
secretMessage.shift();

// .unshift(x) = ajoute un élément AU DÉBUT du tableau
secretMessage.unshift("Programming");

// .splice(start, deleteCount, item)
// = enlève plusieurs éléments et peut en ajouter un autre à la place
// Ici : à partir de l'index 5, on supprime 5 mots et on les remplace par "know"
secretMessage.splice(5, 5, "know");

// .join(" ") = transforme tout le tableau en UNE CHAÎNE de texte
// Les mots sont séparés par un espace " "
console.log(secretMessage.join(" "));
