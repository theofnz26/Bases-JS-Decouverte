// you can write js here
console.log('hello from file');

let kelvins = Number(prompt("Quelle est la température en Kelvins aujourd'hui ?"));
// On demande à l'utilisateur la température en Kelvins.
// prompt() renvoie du texte, donc Number() convertit cette valeur en nombre.

let celsius = kelvins - 273;
// On convertit les Kelvins en Celsius en soustrayant 273.

let fahrenheits = celsius * (9 / 5) + 32;
// On convertit les Celsius en Fahrenheit avec la formule officielle.

fahrenheits = Math.floor(fahrenheits);
// On arrondit la température en Fahrenheit à l'entier inférieur.

console.log("Température en Celsius :", celsius);
// On affiche la température en Celsius dans la console.

console.log("Température en Fahrenheit :", fahrenheits);
// On affiche la température en Fahrenheit arrondie dans la console.