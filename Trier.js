function Trier(liste) {
    let ValeursPaires = [];
    let ValeursImpaires = [];
    for (let i = 0; i < liste.length; i++) {
    if (liste[i] % 2 === 0) {
    ValeursPaires.push(liste[i]); 
    } else {
            ValeursImpaires.push(liste[i]);} }  
            return {
     paires: ValeursPaires,
    impaires: ValeursImpaires};}
    
let Listenombre = [1, 3, 11, 4, 6, 7, 15, 20, 22, 26, 25];
let resultat = Trier(Listenombre);
console.log("Valeurs paires : " + resultat.paires);
console.log("Valeurs impaires : " + resultat.impaires);