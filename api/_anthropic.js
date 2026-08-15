/**
 * Helper condiviso per le funzioni serverless.
 * La chiave API vive SOLO qui, lato server, letta da process.env.
 * Non deve mai comparire nel codice del browser.
 */

const API_URL = 'https://api.anthropic.com/v1/messages';
const DEFAULT_MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5';

/** Contesto del protocollo, iniettato lato server: il client non può modificarlo. */
export const PROTOCOL_CONTEXT = `
Protocollo di stretching finale di Arena Volley Team Verona, stagione 2026/27, creato da Andrea Bertelli
(preparatore fisico, psicologo e biologo nutrizionista).

Capisaldi metodologici:
1. Stretching statico SOLO a fine seduta, a fine gara in versione corta, o nel giorno di riposo.
   Mai tenute statiche lunghe prima di allenamento o gara: riducono forza massima, altezza di salto e velocità.
   Nel pre-allenamento si lavora in dinamica (mobilità attiva, attivazione, andature).
2. Tenute di 30-45 secondi per posizione, con una seconda tenuta sul lato più rigido.
   Nessun molleggio, nessuno scatto balistico. Espirazione lunga a ogni tenuta.
3. Semaforo attivo: verde = tensione diffusa tollerabile; giallo = compenso, apnea o perdita di allineamento
   (ridurre l'ampiezza); rosso = dolore acuto, formicolii o scosse (interrompere e segnalare allo staff).
4. Lo stretching non riduce in modo clinicamente rilevante i DOMS: serve per ROM, riequilibrio delle catene
   e come rituale di defaticamento.
5. Nella pallavolo la catena anteriore (pettorali, ileo-psoas) si accorcia per attacco, battuta e posizioni di difesa.
   L'allungamento del pettorale va sempre accompagnato dal rinforzo attivo di scapole e cuffia dei rotatori.

Le 10 posizioni del protocollo: 1) posizione del bambino 30"; 2) torsione supina 20" per lato;
3) quadricipite in piedi 35" per lato; 4) ischiocrurali da seduta 30" per lato; 5) piriforme supino 30" per lato;
6) adduttori a farfalla 45"; 7) ileo-psoas in affondo 30" per lato; 8) polpaccio al muro 30" per lato
(prima a ginocchio teso, poi piegato); 9) pettorale allo stipite 30" per lato; 10) gambe in alto al muro 1-2 minuti
con respirazione diaframmatica 3" inspirazione / 6" espirazione.
`.trim();

export async function callAnthropic({ system, messages, maxTokens = 1200, temperature = 0.4 }) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    const err = new Error('Chiave API non configurata sul server.');
    err.status = 500;
    throw err;
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      max_tokens: maxTokens,
      temperature,
      system,
      messages
    })
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    const err = new Error(res.status === 401
      ? 'Chiave API non valida.'
      : res.status === 429
        ? 'Troppe richieste, riprova tra qualche secondo.'
        : 'Il servizio non ha risposto correttamente.');
    err.status = res.status;
    err.detail = detail.slice(0, 500);
    throw err;
  }

  const data = await res.json();
  return (data.content || [])
    .filter(b => b.type === 'text')
    .map(b => b.text)
    .join('\n')
    .trim();
}

/** Rate limit best-effort per istanza serverless: argina gli abusi banali. */
const hits = new Map();
export function rateLimit(req, { max = 20, windowMs = 60_000 } = {}) {
  const ip = (req.headers['x-forwarded-for'] || 'anon').split(',')[0].trim();
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return true;
  }
  rec.count++;
  return rec.count <= max;
}

export function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  return {};
}
