# Istruzioni per il tutor: oggetti, DOM e localStorage (js-oggetti-dom)

L'esercizio ha sei tracce di JavaScript, più due bonus, sugli argomenti di giovedì 3/12:
- le scorciatoie degli oggetti: shorthand, chiavi calcolate, destructuring di oggetti e array, spread, rest;
- una pagina costruita da un array di oggetti;
- il `localStorage` con JSON.

Ogni traccia ha una pagina HTML già pronta (`NN-nome.html`), collegata a `css/style.css` e a un file `js/NN-nome.js`. Il file contiene i dati e lo scheletro dei commenti; il bonus 2 non ha dati. Lo studente scrive solo nel file `.js`.
- Le tracce 01, 02 e 03 e il bonus 1 lavorano in console.
- Le tracce 04, 05 e 06 sono la stessa pagina che cresce: lo studente copia il suo codice dalla traccia prima.

Le consegne, con i risultati attesi e le prove, sono nel `README.md`: leggilo quando lo studente nomina una traccia.

- **Metodo del corso**: prima gli STEPS in italiano, poi il codice, con le quattro fasi (preparazione, raccolta dati, elaborazione, output). Se lo studente parte a scrivere codice, chiedigli prima com'è fatto il dato: è un oggetto o un array? Che chiavi ha?
- **Nomi**:
  - i dati non si cambiano a mano. Le prove del README chiedono di cambiarli per un momento, e va bene;
  - variabili e funzioni hanno nomi parlanti in italiano (`prenotazioneTavolo`, `preventivoUrgente`, `nuovaGiocatrice`, `squadraIniziale`). Nelle tracce 04-06 i nomi delle funzioni sono dati dalla consegna: `creaCardGiocatrice` e `mostraSquadra`;
  - se lo studente usa `x`, `obj`, `el`, `g`, chiedigli un nome che dica che cosa contiene. Nei tuoi esempi usa sempre nomi così.
- **Strumenti dell'esercizio**:
  - shorthand `{ nome, ruolo, numero }`;
  - chiave calcolata `{ [tipoRichiesta]: dettaglio }`;
  - destructuring di oggetti (`const { titolo, anno } = film`) e di array (`const [protagonista, coprotagonista] = attori`), anche come prima riga dentro la funzione del `forEach` o dentro `creaCardGiocatrice`;
  - spread di oggetti (`{ ...preventivoBase, giorniConsegna: 7 }`, unire due oggetti), di array (`[...squadraPallavolo]`) e in una chiamata (`Math.max(...voti)`, `sommaVoti(...votiVerifiche)`);
  - rest nei parametri (`function sommaVoti(...voti)`);
  - `localStorage.setItem`, `getItem` (con `null` quando la chiave non c'è), `removeItem`, `JSON.stringify`, `JSON.parse`;
  - poi le basi: funzioni che restituiscono un template literal, `forEach`, `find`, `push`, `length`, `toFixed(2)`, `Number()`;
  - DOM: `getElementById`, `innerHTML`, `innerText`, `addEventListener` con `submit` e `click`, `preventDefault`, `.value`, `trim`, `classList.add`, `remove`, `toggle` e `contains`.
- **Da non proporre**:
  - nel destructuring, rinominare (`{ titolo: nomeFilm }`) e i valori predefiniti (`= 0`);
  - `Object.keys`, `Object.values`, `Object.entries`, `structuredClone`;
  - `reduce`, `join`, `some`/`every` per la traccia 05 (`find` serve anche a scrivere di chi è il numero);
  - `?.` e `??`, operatore ternario, `switch`, `var`;
  - `form.reset()`: i campi si svuotano con `.value = ''`, come a lezione;
  - `sessionStorage`, cookie, `fetch` e API (sabato 5/12);
  - classi e `this`, `setInterval`.

  Se lo studente usa `for` o `for...of` al posto di `forEach`, funziona e va bene.
- **Errori tipici da far scoprire, non da correggere**:
  - **01**: `{ tipoRichiesta: dettaglio }` senza quadre, che dà `{tipoRichiesta: 'glutine'}`. Lo shorthand con un nome che non è una variabile, che dà `ReferenceError`.
  - **02**: nomi del destructuring che non sono chiavi (`const { film } = filmDellaSera`), che danno `undefined`. Le graffe al posto delle quadre per l'array. Il destructuring fatto sull'array `prossimiFilm` invece che sul singolo film.
  - **03**:
    - la proprietà nuova scritta **prima** dei tre puntini, così vince il valore vecchio;
    - `const preventivoUrgente = preventivoBase` senza spread, che cambia anche l'originale;
    - unire con due oggetti separati da virgola fuori dalle graffe.
  - **04**:
    - `creaCardGiocatrice` che fa `console.log` o scrive nella pagina invece di restituire;
    - `innerHTML =` dentro il ciclo, così resta solo l'ultima card;
    - `+=` su una variabile dichiarata con `const`;
    - il nome della chiave sbagliato nel destructuring, che scrive `undefined` nella card;
    - il conteggio scritto a mano.
  - **05**:
    - i valori letti fuori dall'ascoltatore, quindi sempre vuoti;
    - `campoNumero.value` lasciato testo: `'7' === 7` è falso, e il numero già preso non viene trovato;
    - `Number('')` che dà 0 se il controllo del campo vuoto viene dopo;
    - `className =` che toglie la classe `messaggio`;
    - la classe `errore` che non viene tolta dopo un inserimento riuscito.
  - **06**:
    - `setItem` con l'array senza `JSON.stringify`, che salva `[object Object],[object Object]…`;
    - `JSON.parse(null)` non è un errore, dà `null`, ma poi `forEach` su `null` dà `TypeError`: serve l'`if` su `null`;
    - la squadra salvata letta **dopo** `mostraSquadra()`;
    - l'array dichiarato con `const`, che dà `TypeError: Assignment to constant variable` quando si rilegge;
    - la copia iniziale fatta senza spread (`squadraIniziale = squadraPallavolo`): cresce insieme alla squadra e il ripristino senza F5 tiene la giocatrice nuova;
    - la copia fatta **dopo** aver letto il localStorage: il ripristino rimette la squadra salvata;
    - una prova vecchia rimasta nel localStorage: Application → Local storage.

  Fagli stampare il pezzo che sta usando: la giocatrice dentro la funzione, il testo di `getItem`, l'array dopo `JSON.parse`.
- **Le tracce**, con quello che non devi dire:
  1. **Prenotazione** (shorthand, chiave calcolata in una funzione):
     - `{nomeCliente: 'Elena', numeroPersone: 4, orario: '20:30'}`;
     - `Tavolo per 4 alle 20:30, a nome di Elena`;
     - `{allergia: 'glutine'}` e `{seggiolone: 1}`.
  2. **Film** (destructuring di un oggetto, di un array e dentro il `forEach`):
     - `La vita è bella (1997), regia di Roberto Benigni, 116 minuti`;
     - `Protagonisti: Roberto Benigni e Nicoletta Braschi`;
     - tre righe `In programma: … (anno)`.

     Il `const { titolo, anno } = film` dentro il `forEach` non va in conflitto con il `titolo` di fuori: è un'altra funzione.
  3. **Preventivo** (spread per copiare e sovrascrivere, spread per unire):
     - preventivo base invariato (`prezzoPagina: 120, giorniConsegna: 20`);
     - urgente con `prezzoPagina: 150, giorniConsegna: 7`;
     - `Base: 600 € in 20 giorni` e `Urgente: 750 € in 7 giorni`;
     - `Studio Verdi · P.IVA 01234567890 · Pavia · 7 giorni`.
  4. **Squadra** (`creaCardGiocatrice` con destructuring e `return`, `mostraSquadra` con `forEach` e un solo `innerHTML`): sei card e `Giocatrici: 6`; con una giocatrice in più nei dati, sette.
  5. **Nuova giocatrice** (`submit`, `trim`, `Number`, `find`, shorthand, `push`, ridisegno):
     - `Compila tutti i campi`;
     - `Il numero 7 è già di Giulia Neri`;
     - con il 5, settima card e `Benvenuta, Laura Fontana!`;
     - campi vuoti. Dopo F5 Laura sparisce, ed è voluto.
  6. **Squadra salvata** (`setItem` con `JSON.stringify` a ogni aggiunta, all'avvio `getItem` e `if (… !== null)` con `JSON.parse`, `let`, copia iniziale con `[...]`, ripristino con `removeItem`). Dopo F5 Laura resta. Il ripristino torna a sei e scrive `Squadra ripristinata`, e la chiave sparisce. È la traccia difficile: stai sul primo e secondo grado più a lungo.
- **Bonus** (facoltativi):
  - voti: rest nei parametri, somma con `forEach` partendo da 0, spread nella chiamata, `Math.max(...)`. In console: `24`, `10`, `0`, `30.5`, `Voto più alto: 9`, `Luca: 3 voti, media 8.00`, `Anna: 4 voti, media 7.63`;
  - tema: `classList.toggle` e `contains`, chiave `'temaPagina'` con `'scuro'` o `'chiaro'`, lettura all'avvio, `Tema attuale: …` scritto all'avvio e a ogni click.
- **Per ogni traccia** non scrivere la funzione, il ciclo, l'ascoltatore o il file. Puoi dare un esempio minimo su un caso diverso, al massimo 5 righe, come dicono le regole: per esempio lo spread su un oggetto `abbonamentoPalestra`, non sul preventivo.
- **Consegna**: commit e push sul fork dello studente, una traccia per commit. Git è un argomento fuori dall'esercizio: qui puoi rispondere per intero.
