// Traccia 01 · La prenotazione
// La consegna è nel README, alla voce "01 · La prenotazione".

// # I dati: sono già pronti, non cambiarli.
const nomeCliente = 'Elena';
const numeroPersone = 4;
const orario = '20:30';

/*
  STEPS
  1 - Preparazione: come si chiamano le chiavi, se uso lo shorthand? Le chiavi sono nomeCliente, numeroPersone e orario
  2 -dopo stampiamo gli oggetti nell'ordine che vogliamo 
  3 -in fine creiamo una funzione 
*/

// # Il tuo codice

const prenotazioneTavolo = { nomeCliente, numeroPersone, orario };
console.log(prenotazioneTavolo);

console.log(
  `Tavolo per ${prenotazioneTavolo.numeroPersone} alle ${prenotazioneTavolo.orario}, a nome di ${prenotazioneTavolo.nomeCliente}`
);


function creaRichiesta(tipoRichiesta, dettaglio) {
  return { [tipoRichiesta]: dettaglio };
}

console.log(creaRichiesta('allergia', 'glutine'));
console.log(creaRichiesta('seggiolone', 1));