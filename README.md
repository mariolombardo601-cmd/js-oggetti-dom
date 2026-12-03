# js-oggetti-dom

Esercizio da fare da soli sugli argomenti di giovedì 3/12. Ci sono le scorciatoie per scrivere e leggere gli oggetti: shorthand, chiavi calcolate, destructuring, spread e rest. Poi una pagina vera costruita da un array di oggetti, con un form che la fa crescere. Alla fine il **localStorage**, per far ricordare i dati alla pagina anche dopo F5. Servono anche le cose di martedì (oggetti, array di oggetti), i metodi degli array (`forEach`, `find`) e il DOM.

## Cosa devi fare

Ci sono sei tracce, dalla più facile alla più difficile, più due bonus. Le prime tre lavorano **in console**: una prenotazione al ristorante, il film della sera, il preventivo di uno studio grafico. Dalla 04 alla 06 costruisci **una pagina sola che cresce**:
- la squadra di pallavolo disegnata dai dati;
- poi il form che aggiunge una giocatrice;
- poi la squadra che resta anche quando ricarichi.

Ogni traccia ha la sua pagina HTML, già scritta e già collegata al CSS e al suo file JavaScript. **Scrivi solo nel file `.js`** della traccia: HTML e CSS non si toccano. Fai le tracce in ordine: non devi finirle tutte in una sera.

## Prima di cominciare

- **Suggerimenti AI di Antigravity spenti**, come a lezione: l'autocompletamento ti scriverebbe la riga intera.
- Apri la pagina della traccia con **Live Server** oppure con **doppio clic** sul file `.html`. Se si apre un browser diverso da Chrome: tasto destro sul file, **Apri con** e scegli Google Chrome.
- **Strumenti per sviluppatori sempre aperti**: F12 (su Mac Cmd+Opt+J), scheda **Console**. Per la 06 e il bonus 2 ti serve anche la scheda **Application**, alla voce **Local storage**.
- Dopo ogni modifica salva il file e premi **F5** nella pagina (con Live Server si aggiorna da sola).
- In console, quando apri un oggetto con la freccetta, Chrome ti mostra com'è **adesso**, non com'era quando l'hai stampato. Per vedere un valore in un momento preciso, stampa proprio quel valore.

## Cosa trovi qui

```
├── 01-prenotazione.html … 06-squadra-salvata.html   ← una pagina per traccia
├── bonus-1-voti.html, bonus-2-tema.html
├── css/style.css                                    ← già pronto
├── js/
│   ├── 01-prenotazione.js                           ← qui scrivi il codice della traccia 1
│   ├── …
│   └── bonus-2-tema.js
├── README.md                                        ← questo file
├── AGENTS.md                                        ← le istruzioni per il tutor AI
└── TUTOR.md                                         ← le note del docente sull'esercizio, per il tutor AI
```

## Come lavori su ogni traccia

Ogni file `.js` contiene già i dati della traccia (tranne il bonus 2) e lo scheletro dei commenti. I dati scritti in alto **non si cambiano a mano**: se la traccia chiede di cambiare un oggetto o un array, lo cambi con le istruzioni nel tuo codice, sotto. Dentro il file:

1. **Guarda i dati**: è un oggetto o un array? Quali chiavi ha?
2. **Scrivi gli STEPS**: i passi in italiano, uno per riga, prima del codice.
3. **Scrivi il codice**, con nomi parlanti in italiano (`prenotazioneTavolo`, `preventivoUrgente`, `nuovaGiocatrice`), non `x`, `n` o `obj`.
4. **Apri la pagina** e fai **tutte** le prove di "Come verifichi". Alcune prove ti chiedono di cambiare per un momento i dati o di aggiungere una riga: poi rimetti tutto com'era.
5. **Fai un commit** quando la traccia funziona. Una traccia, un commit.

Il **Suggerimento** è chiuso: aprilo solo se resti bloccato.

## Come consegnare

1. Fai il **fork** di questa repo con il bottone **Fork** in alto a destra e lascia il nome `js-oggetti-dom`. Il fork è la tua consegna: così il docente la vede.
2. Clona il **tuo** fork sul computer (`git clone` con l'indirizzo del tuo fork, non di questa repo) e apri la cartella in Antigravity.
3. Dopo ogni traccia: `git add`, poi `git commit` con un messaggio che dice quale traccia hai fatto, poi `git push` sul tuo fork.
4. Non c'è una scadenza. Quando hai finito, incolla il link del tuo fork nel canale del corso.

---

## Le tracce

### 01 · La prenotazione

*Elena prenota un tavolo, e poi chiede un paio di cose al ristorante.*

Pagina `01-prenotazione.html`, codice in `js/01-prenotazione.js`.

- **Obiettivo**: tre passi.
  1. Con lo **shorthand** scrivi l'oggetto `prenotazioneTavolo`, con tre proprietà che si chiamano come le tre costanti già pronte. Stampalo.
  2. Stampa `Tavolo per 4 alle 20:30, a nome di Elena`, con i valori letti dall'oggetto.
  3. Scrivi la funzione `creaRichiesta(tipoRichiesta, dettaglio)`. Restituisce un oggetto con **una sola** proprietà: la chiave è quella che c'è scritta dentro `tipoRichiesta` e il valore è `dettaglio`. Stampa quello che restituisce `creaRichiesta('allergia', 'glutine')`, poi quello che restituisce `creaRichiesta('seggiolone', 1)`.
- **Come verifichi**:
  - la prima riga in console è `{nomeCliente: 'Elena', numeroPersone: 4, orario: '20:30'}`, e il tuo oggetto non ha nessun `:` fra le graffe;
  - poi `Tavolo per 4 alle 20:30, a nome di Elena`;
  - poi `{allergia: 'glutine'}` e `{seggiolone: 1}`. Se leggi `{tipoRichiesta: 'glutine'}`, la chiave è il **nome** del parametro e non quello che c'è dentro;
  - cambia `numeroPersone` in 6 e ricarica: cambiano l'oggetto e la frase. Poi rimettilo com'era;
  - aggiungi per prova `telefono` fra le graffe dello shorthand: leggi `ReferenceError: telefono is not defined`, perché lo shorthand cerca una variabile con quel nome. Poi toglilo.

<details>
<summary>Suggerimento</summary>

Lo shorthand si usa quando la chiave e la variabile hanno lo stesso nome: basta scriverlo una volta sola. Per la chiave che sta dentro una variabile si usano le quadre **dentro le graffe**, come `creaPreferenza` a lezione. Dispensa [Oggetti parte 2](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object-2#shorthand), capitoli 1 e 2.

</details>

### 02 · Il film della sera

*Il cinema all'aperto presenta il film di stasera e quelli in programma.*

Pagina `02-film.html`, codice in `js/02-film.js`.

- **Obiettivo**: stampa in console, in quest'ordine:
  1. `La vita è bella (1997), regia di Roberto Benigni, 116 minuti`. Le quattro costanti le crei con **un solo destructuring** di `filmDellaSera`, che ti dà anche `attori`;
  2. `Protagonisti: Roberto Benigni e Nicoletta Braschi`, con i primi due attori presi dall'array con un **destructuring di array**;
  3. una riga per ogni film di `prossimiFilm`, come `In programma: Nuovo Cinema Paradiso (1988)`. Dentro il ciclo usa il destructuring su ogni film.
- **Come verifichi**:
  - in console ci sono cinque righe: le due sopra e tre `In programma:` per Nuovo Cinema Paradiso (1988), Il postino (1994) e La grande bellezza (2013);
  - nel tuo codice non c'è nessun `filmDellaSera.titolo` e nessun `attori[0]`: si legge tutto con il destructuring;
  - aggiungi in fondo, solo per prova, `const { produttore } = filmDellaSera;` e `console.log(produttore);`. Leggi `undefined`, senza errori: quella chiave nell'oggetto non c'è. Poi togli le due righe.

<details>
<summary>Suggerimento</summary>

Nel destructuring di un oggetto i nomi tra graffe devono essere **le chiavi** dell'oggetto, e l'ordine non conta. Nel destructuring di un array si usano le quadre e conta solo la posizione: il primo nome prende il primo elemento. Dentro il `forEach` ogni film è un oggetto: puoi scomporlo nella prima riga della funzione, come il menu del bar a lezione. Dispensa [Oggetti parte 2](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object-2#destructuring), capitoli 3 e 4.

</details>

### 03 · Il preventivo urgente

*Lo studio grafico ha un preventivo base. Il cliente lo vuole in una settimana, e allora costa di più.*

Pagina `03-preventivo.html`, codice in `js/03-preventivo.js`.

- **Obiettivo**: tre passi.
  1. Crea `preventivoUrgente`: una **copia** di `preventivoBase` fatta con lo spread, in cui `prezzoPagina` vale 150 e `giorniConsegna` vale 7. Stampa il preventivo base e poi quello urgente.
  2. Stampa `Base: 600 € in 20 giorni` e `Urgente: 750 € in 7 giorni`. I totali li calcola JavaScript: pagine per prezzo di una pagina.
  3. Crea `preventivoCompleto`, che unisce il preventivo urgente e `datiFatturazione`. Stampa `Studio Verdi · P.IVA 01234567890 · Pavia · 7 giorni`, con tutti i valori letti da `preventivoCompleto`.
- **Come verifichi**:
  - i due oggetti in console sono `{cliente: 'Studio Verdi', pagine: 5, prezzoPagina: 120, giorniConsegna: 20}` e `{cliente: 'Studio Verdi', pagine: 5, prezzoPagina: 150, giorniConsegna: 7}`: **il preventivo base non è cambiato**;
  - poi le righe di "Base" e "Urgente", e la riga del preventivo completo;
  - per prova, nel passo 1 sposta `giorniConsegna: 7` **prima** dei tre puntini: la riga dell'urgente dice `in 20 giorni`. Poi rimettilo com'era;
  - per prova, aggiungi in fondo `const stessoPreventivo = preventivoBase;`, `stessoPreventivo.pagine = 8;` e `console.log(preventivoBase.pagine);`: leggi `8`. Senza spread non è una copia, ma un secondo nome dello stesso oggetto. Poi togli le tre righe.

<details>
<summary>Suggerimento</summary>

`{ ...oggetto }` versa tutte le proprietà in un oggetto nuovo. Quello che scrivi dopo i tre puntini sovrascrive: chi viene dopo vince. Per unire due oggetti basta versarli tutti e due nelle stesse graffe. Dispensa [Oggetti parte 2](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object-2#spread-oggetti), capitolo 5.

</details>

### 04 · La pagina della squadra

*La pagina della squadra di pallavolo delle Gazzelle, disegnata dai dati: una card per giocatrice.*

Pagina `04-squadra.html`, codice in `js/04-squadra.js`.

- **Obiettivo**: tre passi.
  1. Scrivi la funzione `creaCardGiocatrice(giocatrice)`: prende **una** giocatrice, la scompone con il **destructuring** e **restituisce** il testo HTML della sua card, fatto così (le classi sono già nel CSS):
     ```html
     <article class="card-giocatrice">
       <span class="numero-maglia">7</span>
       <h2>Giulia Neri</h2>
       <p>Palleggiatrice</p>
     </article>
     ```
  2. Scrivi la funzione `mostraSquadra()`. Mette nel `section` `#contenitore-squadra` le card di **tutte** le giocatrici, con una sola scrittura alla fine, e scrive `Giocatrici: 6` nel paragrafo `#conteggio-squadra`. Il numero lo conta JavaScript.
  3. Chiama `mostraSquadra()`.
- **Come verifichi**:
  - nella pagina ci sono sei card nell'ordine dei dati, da Giulia Neri (7) a Irene Moretti (1), e sopra c'è scritto `Giocatrici: 6`;
  - in Elements dentro `#contenitore-squadra` ci sono sei `article` con la classe `card-giocatrice`;
  - nella pagina non c'è mai scritto `undefined`. Se lo vedi, un nome del destructuring non è una chiave dei dati;
  - aggiungi nei dati, solo per prova, `{ nome: 'Paola Rizzo', ruolo: 'Centrale', numero: 15 },` e ricarica: le card sono sette e c'è scritto `Giocatrici: 7`, senza cambiare il tuo codice. Poi togli la riga.

<details>
<summary>Suggerimento</summary>

È il team del bar di stasera: una funzione **restituisce** una card (`return` con un template literal), l'altra le mette insieme. In `mostraSquadra` parti da un testo vuoto, aggiungi una card a ogni giro del `forEach` e scrivi tutto nella pagina dopo il ciclo. Dispensa [Oggetti parte 2](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object-2#team), capitolo 8.

</details>

### 05 · La nuova giocatrice

*Arriva una giocatrice nuova: la aggiungi con il form e la pagina si ridisegna.*

Pagina `05-nuova-giocatrice.html`, codice in `js/05-nuova-giocatrice.js`.

- **Obiettivo**: copia nel file le tue due funzioni della traccia 04 e chiama `mostraSquadra()`. Poi, all'invio del form, senza ricaricare la pagina:
  - leggi il nome (senza gli spazi intorno), il ruolo e il numero di maglia. Il numero va trasformato in un **numero**: dal campo arriva sempre un testo;
  - se manca anche solo uno dei tre, nel paragrafo `#messaggio-form` scrivi `Compila tutti i campi` con la classe `errore`;
  - se il numero di maglia è già di una giocatrice: `Il numero 7 è già di Giulia Neri`, con la classe `errore`;
  - altrimenti crei la nuova giocatrice con lo **shorthand** (`nome`, `ruolo`, `numero`), la aggiungi all'array e ridisegni la squadra. Poi scrivi `Benvenuta, Laura Fontana!` senza la classe `errore` e svuoti i tre campi.
- **Come verifichi**:
  - all'apertura ci sono le sei card della 04;
  - con tutto vuoto: `Compila tutti i campi` in rosso. Con nome e ruolo ma senza numero: ancora `Compila tutti i campi`;
  - `Laura Fontana`, Centrale, 7: `Il numero 7 è già di Giulia Neri` in rosso, e le card restano sei;
  - `  Laura Fontana ` (con gli spazi), Centrale, 5: compare la settima card (5, Laura Fontana, Centrale), c'è scritto `Giocatrici: 7` e il messaggio `Benvenuta, Laura Fontana!` non è più rosso. I tre campi sono vuoti;
  - la pagina non si ricarica e l'indirizzo non cambia. Premi F5: Laura sparisce. È giusto così: lo sistemi nella 06.

<details>
<summary>Suggerimento</summary>

È il form del team del bar: `submit`, `preventDefault`, i valori letti **dentro** l'ascoltatore. Se chiami le costanti `nome`, `ruolo` e `numero`, l'oggetto si scrive da solo con lo shorthand. Per cercare il numero c'è il metodo che restituisce la prima giocatrice che corrisponde, oppure `undefined`. Il campo numero vuoto controllalo **prima** di trasformarlo: `Number('')` dà `0`. Dispensa [Oggetti parte 2](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object-2#team), capitolo 8, e [Liste e form nel DOM](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-dom#submit).

</details>

### 06 · La squadra che si ricorda

*La giocatrice nuova non deve sparire quando ricarichi la pagina.*

Pagina `06-squadra-salvata.html`, codice in `js/06-squadra-salvata.js`.

- **Obiettivo**: copia nel file il tuo codice della traccia 05. Qui l'array dei dati è dichiarato con `let`: vedrai tu perché. Poi:
  1. ogni volta che aggiungi una giocatrice, salva **tutta** la squadra nel localStorage con la chiave `'squadraPallavolo'`;
  2. all'avvio, **prima** di disegnare, leggi la squadra salvata. Se c'è, prende il posto dei dati scritti in alto;
  3. il pulsante `Ripristina la squadra` cancella la squadra salvata, rimette le sei giocatrici di partenza, ridisegna e scrive `Squadra ripristinata`. Per riaverle, all'avvio fai una **copia** dei dati di partenza con lo spread, prima di leggere il localStorage.
- **Come verifichi** (prima di cominciare, in Application → Local storage cancella la chiave `squadraPallavolo` se c'è da una prova vecchia):
  - all'apertura ci sono sei card. Aggiungi `Laura Fontana`, Centrale, 5: le card sono sette;
  - in Application → Local storage c'è la chiave `squadraPallavolo` e il valore è un testo che comincia con `[{"nome":"Giulia Neri","ruolo":"Palleggiatrice","numero":7}`. Se leggi `[object Object]`, manca un passaggio;
  - premi **F5**: Laura è ancora lì e c'è scritto `Giocatrici: 7`. Prova ad aggiungere un'altra giocatrice con il 5: `Il numero 5 è già di Laura Fontana`;
  - premi `Ripristina la squadra`: le card tornano sei, c'è scritto `Squadra ripristinata` e la chiave non c'è più in Application. Premi F5: sono ancora sei;
  - nessun errore rosso in console, né al primo avvio né dopo il ripristino.

<details>
<summary>Suggerimento</summary>

Il localStorage tiene solo testo: un array lo trasformi in testo prima di salvarlo e lo ritrasformi in array quando lo rileggi. Quando la chiave non c'è, `getItem` ti risponde `null`: chiediglielo con un `if`. La copia dei dati di partenza va fatta **prima** di sostituirli con quelli salvati, e con lo spread: senza, avresti solo un secondo nome dello stesso array, che cresce insieme alla squadra. È la chiusura del team del bar. Dispensa [Il localStorage](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-storage#team), capitoli 6, 7 e 9.

</details>

---

## Bonus (facoltativi)

Solo se hai finito le tracce. Stesse regole: STEPS, prove, un commit per bonus.

### Bonus 1 · Quanti voti vuoi

*Una funzione che accetta tre voti, uno o nessuno.*

Pagina `bonus-1-voti.html`, codice in `js/bonus-1-voti.js`.

- **Obiettivo**:
  1. scrivi la funzione `sommaVoti(...voti)`: riceve **quanti voti vuoi** e restituisce la loro somma. Stampa `sommaVoti(7, 8, 9)`, `sommaVoti(10)`, `sommaVoti()`;
  2. stampa la somma dei voti di `votiVerifiche`, chiamando `sommaVoti` con l'array **aperto** con lo spread, poi `Voto più alto: 9` con `Math.max`;
  3. scrivi la funzione `presentaStudente(nome, ...voti)`, che stampa `Luca: 3 voti, media 8.00` quando la chiami con `presentaStudente('Luca', 7, 8, 9)`. Per la somma riusa `sommaVoti`. Chiamala anche con il nome `'Anna'` e i voti di `votiVerifiche`.
- **Come verifichi**:
  - in console: `24`, `10`, `0`, `30.5`, `Voto più alto: 9`, `Luca: 3 voti, media 8.00`, `Anna: 4 voti, media 7.63`;
  - `sommaVoti()` dà `0` e non `undefined` né `NaN`;
  - per prova scrivi `function presentaStudente(...voti, nome)`: leggi `SyntaxError: Rest parameter must be last formal parameter`. Poi rimettila com'era.

<details>
<summary>Suggerimento</summary>

Nei **parametri** i tre puntini raccolgono tutto quello che arriva in un array. Nella **chiamata** fanno il contrario: aprono un array in valori separati. È `prendiOrdinazione` di stasera. La somma parte da 0, anche quando i voti non ci sono. Dispensa [Oggetti parte 2](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object-2#rest), capitoli 6 e 7.

</details>

### Bonus 2 · Il tema che resta

*Il pulsante del tema scuro, e la pagina che si ricorda la tua scelta.*

Pagina `bonus-2-tema.html`, codice in `js/bonus-2-tema.js`.

- **Obiettivo**: al click su `Cambia tema` il `body` passa dal tema chiaro a quello scuro e viceversa, con la classe `tema-scuro` (è già nel CSS). La scelta si salva nel localStorage con la chiave `'temaPagina'`, con il valore `'scuro'` o `'chiaro'`. All'apertura la pagina rimette il tema salvato. Il paragrafo `#stato-tema` dice sempre `Tema attuale: chiaro` oppure `Tema attuale: scuro`, anche appena aperta.
- **Come verifichi**:
  - la prima volta: tema chiaro e `Tema attuale: chiaro`;
  - click: pagina scura, `Tema attuale: scuro`, e in Application la chiave `temaPagina` vale `scuro`;
  - F5: la pagina resta scura. Click: torna chiara, e la chiave vale `chiaro`. F5: resta chiara.

<details>
<summary>Suggerimento</summary>

`classList` ha un metodo che aggiunge la classe se non c'è e la toglie se c'è, e uno che ti dice se c'è. Il paragrafo si scrive in due momenti, all'avvio e a ogni click: una piccola funzione evita di scrivere due volte la stessa cosa. È il tema del bar di stasera. Dispensa [Il localStorage](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-storage#setitem), capitoli 2 e 3.

</details>

---

## Per ripassare

- Dispensa [Oggetti parte 2](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object-2): shorthand, chiavi calcolate, destructuring, spread, rest, la pagina del team.
- Dispensa [Il localStorage](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-storage): `setItem`, `getItem`, `removeItem`, `JSON.stringify`, `JSON.parse`, il team che resta.
- Dispensa [Gli oggetti](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-object) e [Liste e form nel DOM](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-dom): le basi di martedì e di sabato.
- MDN: [Destructuring](https://developer.mozilla.org/it/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment), [Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax), [Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters), [localStorage](https://developer.mozilla.org/it/docs/Web/API/Window/localStorage), [JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON).
- Quando qualcosa non va, stampa il pezzo che stai usando: la giocatrice dentro la funzione, il testo letto dal localStorage, l'array dopo il `JSON.parse`. Il primo valore strano ti dice dove guardare.

Se usi l'AI, il file `AGENTS.md` la fa lavorare da tutor: ti fa domande e ti indica dove guardare, senza darti la soluzione.
