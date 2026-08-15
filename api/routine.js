import { callAnthropic, rateLimit, readBody, PROTOCOL_CONTEXT } from './_anthropic.js';

const ROLES = ['Schiacciatrice / banda', 'Centrale', 'Opposto', 'Palleggiatrice', 'Libero'];
const CONTEXTS = ['Fine allenamento intenso', 'Post-partita 5 set', 'Giorno di riposo o a casa'];
const MINUTES = [5, 10, 15];

const SYSTEM = `Sei il preparatore fisico di Arena Volley Team Verona e costruisci schede di allungamento
per le atlete della prima squadra e del settore giovanile.

${PROTOCOL_CONTEXT}

Restituisci ESCLUSIVAMENTE un oggetto JSON valido, senza testo prima o dopo, senza blocchi di codice,
con questa struttura esatta:
{
  "routineTitle": string,
  "summary": string,
  "focusAreas": string[],
  "exercises": [{ "name": string, "durationSeconds": number, "targetMuscles": string, "instructions": string, "whyForRole": string }],
  "recoveryTips": string[]
}

Vincoli: tutto in italiano, linguaggio da campo e non artificiale; durate tra 20 e 90 secondi;
numero di esercizi coerente con il tempo disponibile (5 minuti = 4-5 esercizi, 10 minuti = 7-8, 15 minuti = 10-12);
attingi in via prioritaria alle 10 posizioni del protocollo, aggiungendo varianti solo se davvero utili al ruolo;
nel contesto post-partita riduci volume e intensità; se le note segnalano dolore acuto, formicolii o sospetto infortunio,
scrivilo chiaramente in "summary" e indirizza al fisioterapista invece di forzare l'allungamento su quel distretto.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metodo non consentito.' });
  }
  if (!rateLimit(req, { max: 10, windowMs: 60_000 })) {
    return res.status(429).json({ error: 'Troppe schede richieste in poco tempo. Aspetta un attimo.' });
  }

  const body = readBody(req);
  const role = ROLES.includes(body.role) ? body.role : ROLES[0];
  const context = CONTEXTS.includes(body.context) ? body.context : CONTEXTS[0];
  const minutes = MINUTES.includes(Number(body.minutes)) ? Number(body.minutes) : 10;
  const fatigue = String(body.fatigue || '').slice(0, 300) || 'Affaticamento generale post allenamento';

  const userMsg = `Costruisci la scheda di allungamento per questa atleta:
- Ruolo: ${role}
- Note e zone affaticate: ${fatigue}
- Tempo disponibile: ${minutes} minuti
- Contesto: ${context}`;

  try {
    const raw = await callAnthropic({
      system: SYSTEM,
      messages: [{ role: 'user', content: userMsg }],
      maxTokens: 2000,
      temperature: 0.5
    });

    const json = raw.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      const match = json.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('Risposta non leggibile.');
      data = JSON.parse(match[0]);
    }

    if (!Array.isArray(data.exercises) || data.exercises.length === 0) {
      throw new Error('Scheda incompleta.');
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(data);
  } catch (err) {
    console.error('routine:', err.message, err.detail || '');
    return res.status(err.status && err.status < 500 ? err.status : 502).json({ error: err.message });
  }
}
