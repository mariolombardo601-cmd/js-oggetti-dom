// Traccia 04 · La pagina della squadra
// La consegna è nel README, alla voce "04 · La pagina della squadra".

// # I dati: sono già pronti, non cambiarli.
const squadraPallavolo = [
  { nome: 'Giulia Neri', ruolo: 'Palleggiatrice', numero: 7 },
  { nome: 'Sofia Russo', ruolo: 'Opposto', numero: 11 },
  { nome: 'Marta Colombo', ruolo: 'Schiacciatrice', numero: 4 },
  { nome: 'Elisa Ricci', ruolo: 'Schiacciatrice', numero: 9 },
  { nome: 'Chiara Gallo', ruolo: 'Centrale', numero: 13 },
  { nome: 'Irene Moretti', ruolo: 'Libero', numero: 1 },
];

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?nome numero e ruolo
  2 -destrutturizziamo l'array di oggetti
  3 -inseriamo i valori nell'html e poi mostriamo ogni giocatrice 
*/

// # Il tuo codice

function creaCardGiocatrice(giocatrice) {
  const { nome, ruolo, numero } = giocatrice;

  return `<article class="card-giocatrice">
    <span class="numero-maglia">${numero}</span>
    <h2>${nome}</h2>
    <p>${ruolo}</p>
  </article>`;
}

function mostraSquadra() {
  const contenitore = document.querySelector('#contenitore-squadra');
  const conteggio = document.querySelector('#conteggio-squadra');

  let html = '';
  for (const giocatrice of squadraPallavolo) {
    html += creaCardGiocatrice(giocatrice);
  }

  contenitore.innerHTML = html;
  conteggio.textContent = `Giocatrici: ${squadraPallavolo.length}`;
}

mostraSquadra();