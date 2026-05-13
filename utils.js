import readlineSync from "readline-sync";

export function entreeInt(nom) {
    let resultat = [];
    let valeur = readlineSync.question(`Entrez une ${nom} (laisser vide pour arreter) : `);
    while (valeur !== "") { // Continue tant que l'utilisateur ne laisse pas l'entrée vide
        resultat.push(parseInt(valeur, 10)); // Convertit la valeur en entier et l'ajoute à la liste
        valeur = readlineSync.question(`Entrez une ${nom} (laisser vide pour arreter) : `);
    }
    return resultat; // Retourne le tableau des résultats
}