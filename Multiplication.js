const addition = (a, b) => a + b;
const soustraction = (a, b) => a - b;
const negate = x => soustraction(0, x);
const multiplication = (n1, n2) => {
  const signe = (n1 < 0) !== (n2 < 0) ? -1 : 1;
  n1 = n1 < 0 ? negate(n1) : n1;
  n2 = n2 < 0 ? negate(n2) : n2;
  let produit = 0;
  for (let i = 0; i < n2; i = addition(i, 1)) {
    produit = addition(produit, n1);
  }
  return signe < 0 ? negate(produit) : produit;};
console.log(multiplication(31, 5));    
console.log(multiplication(-6, 8));    
console.log(multiplication(-2, -8));   
console.log(multiplication(7, 7));     
