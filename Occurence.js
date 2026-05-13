function occurencesLettres(mots) {
    let resultat = {};
    for (let c of mots) {
        if (c != ' ') {
            if (c in resultat) {
                resultat[c] = resultat[c] + 1;
            } else {
                resultat[c] = 1;}}}
    return resultat;
}
let phrase = "Bonjour Fahran";
let lettres;
lettres = occurencesLettres(phrase);
console.log(lettres);
