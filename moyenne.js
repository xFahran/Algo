const moyenne = liste =>
    liste.length ? liste.reduce((acc, curr) => acc + curr, 0) / liste.length : 0.0;
  const liste = [11, 22, 33, 44, 55, 66, 77, 10];
  const resultat = moyenne(liste);
  console.log(resultat);
  