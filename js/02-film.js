// Traccia 02 · Il film della sera
// La consegna è nel README, alla voce "02 · Il film della sera".

// # I dati: sono già pronti, non cambiarli.
const filmDellaSera = {
  titolo: 'La vita è bella',
  regista: 'Roberto Benigni',
  anno: 1997,
  durataMinuti: 116,
  attori: ['Roberto Benigni', 'Nicoletta Braschi', 'Giorgio Cantarini'],
};

const prossimiFilm = [
  { titolo: 'Nuovo Cinema Paradiso', anno: 1988 },
  { titolo: 'Il postino', anno: 1994 },
  { titolo: 'La grande bellezza', anno: 2013 },
];

/*
  STEPS
  1 - Preparazione: quali chiavi di filmDellaSera mi servono? titolo, anno ,attori e durata minuti.
  2 - mostraimo gli attori dall'array
  3 - mostraimo i film in programmazione tramite la detrutturizzazione 
*/

// # Il tuo codice
console.log(
  `${filmDellaSera.titolo} (${filmDellaSera.anno}) regista di ${filmDellaSera.attori[0]} ${filmDellaSera.durataMinuti} minuti`
);
console.log(
  `Protagonisti: ${filmDellaSera.attori[0]} e ${filmDellaSera.attori[1]}`
);
prossimiFilm.forEach(({ titolo, anno }) => {
  console.log(`In programma: ${titolo} (${anno})`);
});