// you can write js here
console.log('exo-2');

let isTesting = true; // Passe à false pour utiliser la vraie date

const myDate = new Date();
// On crée un objet Date qui contient la date et l'heure actuelles.

const messageWeek = "Début de la semaine abuse pas !";
const messageWeek2 = "Pas encore hooo!";
const messageWeek3 = "Bientôt tkt !";
const messageWeek4 = "EEEEETTTTTTT Non ! mais presque tkt!";
const messageWeekend = "jpp enfinnnnnn C'est le weekend !";

let day;
let hour;

// ----- MODE TEST -----
if (isTesting) {
    day = Number(prompt("Jour ? (0=dimanche ... 6=samedi)"));
    hour = Number(prompt("Heure ? (0 à 23)"));
} else {
    day = myDate.getDay();
    hour = myDate.getHours();
}

// ----- CONDITIONS -----
// Cas spécial : lundi avant 9h
if (day === 1 && hour < 9) {
    console.log(messageWeekend);

} else if (day === 0 || day === 6) {
    // Samedi ou Dimanche
    console.log(messageWeekend);

} else if (day === 1 || day === 2) {
    // Lundi (après 9h) ou Mardi
    console.log(messageWeek);

} else if (day === 3) {
    console.log(messageWeek2);

} else if (day === 4) {
    console.log(messageWeek3);

} else {
    // Vendredi
    if (hour >= 17) {
        console.log(messageWeekend); // vendredi après 17h
    } else {
        console.log(messageWeek4);   // vendredi avant 17h
    }
}





