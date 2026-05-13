function convertir(T) {
    if (T.length === 0) {
        return 0;}
    let valeurDecimale = 0;
    for (let i = T.length - 1; i >= 0; i--) {
        if (T[i] === 1) {
            valeurDecimale += Math.pow(2, (T.length - 1 - i));}}
    return valeurDecimale;}
console.log(convertir([1, 0, 1, 0, 0, 1, 1]));   
console.log(convertir([1, 0, 0, , 0, 0, 1, 0])); 