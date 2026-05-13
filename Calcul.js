function calcul(k) {
  let sequence = [k];
   while (k !== 1) {
   if (k % 2 === 0) {
   k = k / 2;
   } else {
   k = 3 * k + 1;}
  sequence.push(k);}
  return sequence;}
  let result = calcul(7);
  console.log(result);
  