function rechercheMinMax(tab) {
    if (tab.length === 0) {
        return { min: 'PasDeValeur', max:'PasDeValeur' };
    }
    let min = tab[0];
    let max = tab[0];
    for (let i = 1; i < tab.length; i++) {
        if (tab[i] < min) {
            min = tab[i]; }
        if (tab[i] > max) {
            max = tab[i];}}
    return { min: min, max: max };
}
let tableau1 = [2, 15, 4, 24, -25, 9, 3, 1, -76, 1];
let resultat1 = rechercheMinMax(tableau1);
console.log(resultat1);
let tableau2 = [];
let resultat2 = rechercheMinMax(tableau2);
console.log(resultat2);
