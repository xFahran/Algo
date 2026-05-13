function recherche(tab, n) {
    let DerniereOccurrence = tab.length;
    for (let i = tab.length - 1; i >= 0; i--) {
        if (tab[i] === n) {
            DerniereOccurrence = i;
            break;}}
    return DerniereOccurrence;}
console.log(recherche([5, 3,], 1));   
console.log(recherche([2, 4,], 2));   
console.log(recherche([2, 3, 5, 2, 4, 10, 15], 10));   
            