# Arena Volley Team Verona · Protocollo stretching finale 2026/27

Web app del protocollo di allungamento post-allenamento delle squadre femminili di Arena Volley Team Verona.
Creato da **Andrea Bertelli**.

Contiene le 10 posizioni ufficiali, il timer guidato con cambi lato, il semaforo della sicurezza,
la sintesi delle evidenze, la bibliografia e un coach assistant basato su Claude.

---

## 1. La chiave API non va nel codice

Questa è la regola più importante del progetto. Tutto ciò che sta in `index.html`, `app.js` o `styles.css`
viene scaricato dal browser di chiunque apra il sito: una chiave incollata lì è pubblica, e chiunque
può usarla a tuo carico.

Qui la chiave vive **solo** nelle variabili d'ambiente di Vercel. Il browser chiama `/api/chat` e
`/api/routine`, che girano sul server e parlano loro con l'API Anthropic.

```
Browser  ──►  /api/chat (Vercel)  ──►  api.anthropic.com
                    ▲
              ANTHROPIC_API_KEY (solo qui)
```

---

## 2. Pubblicare su GitHub

Dalla cartella del progetto:

```bash
git init
git add .
git commit -m "Protocollo stretching AVT Verona 2026/27"
git branch -M main
git remote add origin https://github.com/TUO-UTENTE/arena-stretching.git
git push -u origin main
```

`.gitignore` esclude già `.env` e `.env.local`. Non forzare mai il commit di quei file.

---

## 3. Deploy su Vercel

1. Vai su [vercel.com/new](https://vercel.com/new) e importa il repository appena creato.
2. Framework Preset: **Other**. Nessun comando di build, nessuna output directory.
3. Prima di premere *Deploy* apri **Environment Variables** e aggiungi:

   | Name | Value | Environments |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | la tua chiave `sk-ant-…` | Production, Preview, Development |
   | `ANTHROPIC_MODEL` | `claude-sonnet-5` (facoltativa) | Production, Preview, Development |

4. Premi **Deploy**. Il sito sarà su `https://arena-stretching.vercel.app` o sul dominio che colleghi.

Se aggiungi la chiave dopo il primo deploy, fai un **Redeploy** dalla scheda Deployments: le funzioni
leggono le variabili al momento del build.

La chiave la generi e la incolli tu su console.anthropic.com e sul pannello Vercel: non deve passare
da nessun altro canale, chat comprese.

---

## 4. Sviluppo in locale

```bash
npm i -g vercel
cp .env.example .env.local     # e inserisci la tua chiave dentro .env.local
vercel dev
```

Apri http://localhost:3000. Senza `vercel dev` le pagine statiche funzionano, ma le due funzioni
in `/api` no: il coach assistant risponderà con un errore di connessione.

---

## 5. Struttura

```
├── index.html              markup delle 7 sezioni
├── styles.css              stile brand navy/oro, touch target, stampa
├── app.js                  dati, timer a fasi, render, chiamate alle API
├── api/
│   ├── _anthropic.js       client Anthropic + contesto del protocollo + rate limit
│   ├── chat.js             POST /api/chat      → coach assistant
│   └── routine.js          POST /api/routine   → scheda personalizzata in JSON
├── manifest.webmanifest    installabile su iPhone e Android
├── sw.js                   cache offline della shell
├── vercel.json             header di sicurezza e durata funzioni
└── .env.example            modello delle variabili d'ambiente
```

---

## 6. Come è organizzata l'app

L'app si apre direttamente sulla schermata di lavoro: chi la usa a fine allenamento parte in un tocco,
senza attraversare pagine informative.

**Prima si esegue**
1. **Protocollo** — schermata di avvio con tre scelte: protocollo completo (11 minuti), versione fine gara
   (6 posizioni, 7 minuti), oppure una singola posizione. Sotto, l'elenco delle tappe: si tocca una tappa
   per partire da lì. Poi si passa al player a tutto schermo con timer, cambi lato e barra di avanzamento.
2. **10 posizioni** — le schede con figure, muscoli target e cue di esecuzione.
3. **Coach AI** — chat e generatore di schede personalizzate.

**Poi si approfondisce**

4. Sicurezza (semaforo) · 5. Quando sì, quando no · 6. Scienza · 7. Bibliografia · 8. Panoramica.

### Ottimizzazioni per lo smartphone

- Barra di navigazione fissa in basso, con le tre voci operative in testa.
- Comandi del player grandi e raggiungibili col pollice: play centrale a tutta larghezza, avanti e indietro ai lati.
- Pulsante **Lato rigido**: inserisce al volo la tenuta extra sul lato più corto, senza uscire dalla seduta.
- Ogni comando ha altezza minima 44 px; input a 16 px, così iOS non fa lo zoom automatico.
- **Wake Lock**: lo schermo resta acceso per tutta la seduta.
- Guida vocale in italiano opzionale, con annuncio della posizione e del cambio lato.
- Installabile dalla schermata Home e utilizzabile anche con rete instabile in palestra.

## 7. Modifiche rapide

- **Esercizi**: array `EXERCISES` in cima ad `app.js`. La durata `hold` alimenta timer e schede.
- **Composizione delle sedute**: oggetto `SESSIONS` in `app.js`, che elenca gli id delle posizioni di ciascuna versione.
- **Bibliografia**: array `BIBLIO`, sempre in `app.js`. Il campo `tag` decide il filtro.
- **Comportamento del coach**: costanti `SYSTEM` in `api/chat.js` e `api/routine.js`, più
  `PROTOCOL_CONTEXT` in `api/_anthropic.js`, che è la fonte unica dei capisaldi metodologici.

## 8. Note

- Tailwind è caricato via CDN per tenere il progetto senza build. Se in futuro vorrai ridurre il peso,
  si passa a Tailwind CLI e a un CSS compilato.
- Prima della diffusione ufficiale conviene ricontrollare i DOI della bibliografia sui siti degli editori.
- Il coach assistant è di supporto informativo e non sostituisce la valutazione dello staff medico:
  l'avviso è già in fondo alla sezione.
