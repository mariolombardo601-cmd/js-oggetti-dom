// Traccia 03 · Il preventivo urgente
// La consegna è nel README, alla voce "03 · Il preventivo urgente".

// # I dati: sono già pronti, non cambiarli.
const preventivoBase = {
  cliente: 'Studio Verdi',
  pagine: "5",
  prezzoPagina: "120",
  giorniConsegna: 20,
};

const datiFatturazione = {
  partitaIva: '01234567890',
  citta: 'Pavia',
};

/*
  STEPS
  1 - Preparazione: come faccio una copia di preventivoBase che posso cambiare? usando lo spread ovvero i ...
  2 -poi trasformo in numeri il prezzo pagina e il numero pagine cosi che li possa usare per il totale
  3 -poi spread per il preventivo completo e prendo tutto il preventivo
*/

// # Il tuo codice
const preventivoUrgente = {
  ...preventivoBase,
  prezzoPagina: 150,
  giorniConsegna: 7,
};

console.log(preventivoBase);
console.log(preventivoUrgente);

const totaleBase = Number(preventivoBase.prezzoPagina) * Number(preventivoBase.pagine);
const totaleUrgente = Number(preventivoUrgente.prezzoPagina) * Number(preventivoUrgente.pagine);

console.log(`base ${totaleBase} € in ${preventivoBase.giorniConsegna} giorni`);
console.log(`urgente ${totaleUrgente} € in ${preventivoUrgente.giorniConsegna} giorni`);


const preventivoCompleto = {
  ...preventivoUrgente,
  ...datiFatturazione
};
console.log(`${preventivoCompleto.cliente} · P.IVA ${preventivoCompleto.partitaIva} · ${preventivoCompleto.giorniConsegna} giorni`);