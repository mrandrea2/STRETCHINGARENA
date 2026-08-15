/* =====================================================================
   Arena Volley Team Verona · Protocollo stretching finale 2026/27
   Creato da Andrea Bertelli
   ===================================================================== */
'use strict';

/* ------------------------------ DATI ------------------------------ */

const EXERCISES = [
  {
    id: 1,
    title: "In ginocchio, posizione del bambino",
    hold: 30,
    bilateral: false,
    label: '30"',
    category: "back",
    categoryLabel: "Schiena e busto",
    targetMuscles: "Catena posteriore, dorsali, glutei, lombari",
    cues: "Sedersi sui talloni, mani lontane in avanti, respirare normalmente.",
    svg: "child_pose"
  },
  {
    id: 2,
    title: "Torsione supina",
    hold: 20,
    bilateral: true,
    label: '20" per lato',
    category: "back",
    categoryLabel: "Schiena e anca",
    targetMuscles: "Rotatori della colonna, medio gluteo, pettorale",
    cues: "Spalle a terra, ginocchia che scendono di lato col loro peso. La mano accompagna, non forza.",
    svg: "supine_twist"
  },
  {
    id: 3,
    title: "Quadricipite in piedi",
    hold: 35,
    bilateral: true,
    label: '35" per lato',
    category: "lower",
    categoryLabel: "Gambe e bacino",
    targetMuscles: "Quadricipite, retto femorale",
    cues: "Ginocchia vicine e bacino in retroversione. Se senti tirare la schiena invece della coscia, hai perso la posizione.",
    svg: "standing_quad"
  },
  {
    id: 4,
    title: "Ischiocrurali da seduta",
    hold: 30,
    bilateral: true,
    label: '30" per lato',
    category: "lower",
    categoryLabel: "Gambe e bacino",
    targetMuscles: "Ischiocrurali (bicipite femorale, flessori del ginocchio)",
    cues: "Schiena lunga: ci si piega dall'anca, non dal dorso. Piede a martello, l'altra gamba piegata di lato.",
    svg: "seated_hamstring"
  },
  {
    id: 5,
    title: "Piriforme supino",
    hold: 30,
    bilateral: true,
    label: '30" per lato',
    category: "lower",
    categoryLabel: "Gambe e bacino",
    targetMuscles: "Piriforme, rotatori profondi dell'anca, glutei",
    cues: "Caviglia sopra il ginocchio opposto, ginocchio spinto in fuori. Mani dietro la coscia, testa e spalle a terra.",
    svg: "supine_piriformis"
  },
  {
    id: 6,
    title: "Adduttori a farfalla",
    hold: 45,
    bilateral: false,
    label: '45"',
    category: "lower",
    categoryLabel: "Gambe e bacino",
    targetMuscles: "Adduttori dell'anca, inguine",
    cues: "Talloni vicini all'inguine. Le ginocchia scendono col peso delle gambe, mai spinte a scatti.",
    svg: "butterfly"
  },
  {
    id: 7,
    title: "Ileo-psoas in affondo",
    hold: 30,
    bilateral: true,
    label: '30" per lato',
    category: "back",
    categoryLabel: "Anca e catena anteriore",
    targetMuscles: "Ileo-psoas, flessori dell'anca, catena anteriore",
    cues: "Gluteo attivo davanti. Braccio in alto dal lato della gamba dietro per allungare tutta la catena.",
    svg: "lunge_psoas"
  },
  {
    id: 8,
    title: "Polpaccio al muro",
    hold: 30,
    bilateral: true,
    label: '30" per lato',
    category: "lower",
    categoryLabel: "Gambe e bacino",
    targetMuscles: "Gastrocnemio (gemelli), soleo, tendine d'Achille",
    cues: "Prima a ginocchio teso (gemelli), poi leggermente piegato (soleo). Tallone sempre a terra, punta dritta.",
    svg: "wall_calf"
  },
  {
    id: 9,
    title: "Pettorale allo stipite",
    hold: 30,
    bilateral: true,
    label: '30" per lato',
    category: "upper",
    categoryLabel: "Spalle e petto",
    targetMuscles: "Pettorale grande e piccolo, parte anteriore della spalla",
    cues: "Gomito all'altezza della spalla, un passo avanti. Mantenere le scapole depresse.",
    svg: "chest_stretch"
  },
  {
    id: 10,
    title: "Gambe in alto al muro",
    hold: 90,
    bilateral: false,
    label: '1-2 minuti',
    category: "back",
    categoryLabel: "Schiena e recupero",
    targetMuscles: "Ritorno venoso, catena posteriore totale, diaframma",
    cues: "Bacino vicino al muro, ginocchia tese e piedi a martello, braccia lungo il corpo. Respirazione diaframmatica: 3\" di inspirazione e 6\" di espirazione, gonfiando la pancia e non il petto.",
    svg: "legs_up_wall"
  }
];

const CATEGORIES = [
  { key: "all",   label: "Tutte" },
  { key: "lower", label: "Gambe e bacino" },
  { key: "back",  label: "Schiena e anca" },
  { key: "upper", label: "Spalle e petto" }
];

/* L'ordine conta: prima si esegue, poi si approfondisce. */
const TABS = [
  { key: "routine",   label: "Protocollo",   short: "Protocollo", icon: "fa-play",           mobile: true,  group: "do" },
  { key: "exercises", label: "10 posizioni", short: "Posizioni",  icon: "fa-child-reaching", mobile: true,  group: "do" },
  { key: "ai",        label: "Coach AI",     short: "Coach AI",   icon: "fa-robot",          mobile: true,  group: "do" },
  { key: "safety",    label: "Sicurezza",    short: "Sicurezza",  icon: "fa-traffic-light",  mobile: true,  group: "info" },
  { key: "when",      label: "Quando sì, quando no", short: "Info", icon: "fa-calendar-check", mobile: false, group: "info" },
  { key: "science",   label: "Scienza",      short: "Scienza",    icon: "fa-flask",          mobile: false, group: "info" },
  { key: "biblio",    label: "Bibliografia", short: "Fonti",      icon: "fa-book-bookmark",  mobile: false, group: "info" },
  { key: "dashboard", label: "Panoramica",   short: "Altro",      icon: "fa-circle-info",    mobile: true,  group: "info" }
];

/* Due sedute preimpostate: quella completa di fine allenamento e lo scarico di fine gara. */
const SESSIONS = {
  completa: { label: "Protocollo completo", ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
  corta:    { label: "Versione fine gara",  ids: [1, 4, 7, 8, 9, 10] }
};

/* Bibliografia: le fonti che sostengono le scelte del protocollo. */
const BIBLIO = [
  { n: 1, tag: "acuto", authors: "Behm DG, Blazevich AJ, Kay AD, McHugh M.", year: 2016,
    title: "Acute effects of muscle stretching on physical performance, range of motion, and injury incidence in healthy active individuals: a systematic review.",
    journal: "Applied Physiology, Nutrition, and Metabolism, 41(1), 1-11.",
    note: "Soglia dei 60 secondi per muscolo: sotto, il calo prestativo è trascurabile.",
    url: "https://doi.org/10.1139/apnm-2015-0235" },
  { n: 2, tag: "acuto", authors: "Behm DG, Kay AD, Trajano GS, Blazevich AJ.", year: 2021,
    title: "Mechanisms underlying performance impairments following prolonged static stretching without a comprehensive warm-up.",
    journal: "European Journal of Applied Physiology, 121(1), 67-94.",
    note: "Meccanismi neuromuscolari del calo di forza dopo tenute prolungate.",
    url: "https://doi.org/10.1007/s00421-020-04538-8" },
  { n: 3, tag: "acuto", authors: "Simic L, Sarabon N, Markovic G.", year: 2013,
    title: "Does pre-exercise static stretching inhibit maximal muscular performance? A meta-analytical review.",
    journal: "Scandinavian Journal of Medicine & Science in Sports, 23(2), 131-148.",
    note: "Meta-analisi storica sull'inibizione della prestazione massimale.",
    url: "https://doi.org/10.1111/j.1600-0838.2012.01444.x" },
  { n: 4, tag: "acuto", authors: "Blazevich AJ, Gill ND, Kvorning T, et al.", year: 2018,
    title: "No effect of muscle stretching within a full, dynamic warm-up on athletic performance.",
    journal: "Medicine & Science in Sports & Exercise, 50(6), 1258-1266.",
    note: "Dentro un riscaldamento dinamico completo l'effetto negativo si annulla.",
    url: "https://doi.org/10.1249/MSS.0000000000001539" },
  { n: 5, tag: "cronico", authors: "Warneke K, Lohmann LH, Behm DG, et al.", year: 2024,
    title: "Effects of chronic static stretching on maximal strength and muscle hypertrophy: a systematic review and meta-analysis.",
    journal: "Journal of Sport and Health Science (rassegna sistematica).",
    note: "Adattamenti cronici di allungamento protratto nel tempo.",
    url: "https://doi.org/10.1016/j.jshs.2024.101006" },
  { n: 6, tag: "cronico", authors: "Weppler CH, Magnusson SP.", year: 2010,
    title: "Increasing muscle extensibility: a matter of increasing length or modifying sensation?",
    journal: "Physical Therapy, 90(3), 438-449.",
    note: "Teoria sensoriale: gran parte del guadagno iniziale è tolleranza allo stiramento.",
    url: "https://doi.org/10.2522/ptj.20090012" },
  { n: 7, tag: "cronico", authors: "Panidi I, Bogdanis GC, Terzis G, et al.", year: 2021,
    title: "Muscle architectural and functional adaptations following 12 weeks of stretching in adolescent female athletes.",
    journal: "Frontiers in Physiology, 12, 701338.",
    note: "Studio su giovani pallavoliste: adattamenti architetturali del gastrocnemio.",
    url: "https://doi.org/10.3389/fphys.2021.701338" },
  { n: 8, tag: "recupero", authors: "Herbert RD, de Noronha M, Kamper SJ.", year: 2011,
    title: "Stretching to prevent or reduce muscle soreness after exercise.",
    journal: "Cochrane Database of Systematic Reviews, (7), CD004577.",
    note: "Revisione Cochrane: effetto trascurabile sui DOMS.",
    url: "https://doi.org/10.1002/14651858.CD004577.pub3" },
  { n: 9, tag: "recupero", authors: "Afonso J, Clemente FM, Nakamura FY, et al.", year: 2021,
    title: "The effectiveness of post-exercise stretching in short-term and delayed recovery of strength, range of motion and delayed onset muscle soreness: a systematic review and meta-analysis.",
    journal: "Frontiers in Physiology, 12, 677581.",
    note: "Lo stretching post-esercizio recupera il ROM, non i DOMS.",
    url: "https://doi.org/10.3389/fphys.2021.677581" },
  { n: 10, tag: "volley", authors: "Chaabene H, Behm DG, Negra Y, Granacher U.", year: 2019,
    title: "Acute effects of static stretching on muscle strength and power: an attempt to clarify previous caveats.",
    journal: "Frontiers in Physiology, 10, 1468.",
    note: "Chiarisce durate, popolazioni e contesti in cui il calo è reale.",
    url: "https://doi.org/10.3389/fphys.2019.01468" },
  { n: 11, tag: "acuto", authors: "Opplert J, Babault N.", year: 2018,
    title: "Acute effects of dynamic stretching on muscle flexibility and performance: an analysis of the current literature.",
    journal: "Sports Medicine, 48(2), 299-325.",
    note: "Base per la scelta del lavoro dinamico nel pre-allenamento.",
    url: "https://doi.org/10.1007/s40279-017-0797-9" },
  { n: 12, tag: "volley", authors: "Reeser JC, Verhagen E, Briner WW, Askeland TI, Bahr R.", year: 2006,
    title: "Strategies for the prevention of volleyball related injuries.",
    journal: "British Journal of Sports Medicine, 40(7), 594-600.",
    note: "Quadro degli infortuni tipici della pallavolo: spalla, ginocchio, caviglia.",
    url: "https://doi.org/10.1136/bjsm.2005.018234" }
];

const BIBLIO_TAGS = [
  { key: "all",      label: "Tutte" },
  { key: "acuto",    label: "Effetti acuti" },
  { key: "cronico",  label: "Adattamenti cronici" },
  { key: "recupero", label: "Recupero e DOMS" },
  { key: "volley",   label: "Pallavolo" }
];

const CHAT_CHIPS = [
  "Come recupero dopo una partita da 5 set?",
  "Ho fastidio davanti alla spalla dopo l'attacco, cosa faccio?",
  "Perché non devo fare stretching statico prima di giocare?",
  "Come allungo gli ischiocrurali senza caricare la schiena?"
];

const TRANSITION_SECONDS = 5;

/* --------------------------- FIGURE SVG --------------------------- */

const BODY = "#38bdf8";
const HILITE = "#eab308";
const FLOOR = "#334155";
const WALL = "#64748b";

function renderExerciseSVG(type) {
  switch (type) {
    case "child_pose": return `
      <svg viewBox="0 0 200 100" class="w-full h-full" role="img" aria-label="Posizione del bambino">
        <line x1="20" y1="85" x2="180" y2="85" stroke="${FLOOR}" stroke-width="3"/>
        <circle cx="150" cy="70" r="10" fill="${BODY}"/>
        <path d="M 140 75 L 110 75 L 70 82" stroke="${BODY}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M 110 75 L 60 70 L 30 70" stroke="${HILITE}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M 70 82 L 80 85 L 100 85" stroke="${BODY}" stroke-width="6" stroke-linecap="round" fill="none"/>
      </svg>`;
    case "supine_twist": return `
      <svg viewBox="0 0 200 100" class="w-full h-full" role="img" aria-label="Torsione supina">
        <line x1="20" y1="85" x2="180" y2="85" stroke="${FLOOR}" stroke-width="3"/>
        <circle cx="40" cy="75" r="10" fill="${BODY}"/>
        <line x1="50" y1="80" x2="110" y2="80" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <line x1="65" y1="80" x2="65" y2="55" stroke="${BODY}" stroke-width="5" stroke-linecap="round"/>
        <path d="M 110 80 L 130 65 L 160 70" stroke="${HILITE}" stroke-width="6" stroke-linecap="round" fill="none"/>
      </svg>`;
    case "standing_quad": return `
      <svg viewBox="0 0 100 150" class="w-full h-full" role="img" aria-label="Quadricipite in piedi">
        <line x1="10" y1="140" x2="90" y2="140" stroke="${FLOOR}" stroke-width="3"/>
        <circle cx="50" cy="25" r="10" fill="${BODY}"/>
        <line x1="50" y1="35" x2="50" y2="80" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <line x1="50" y1="80" x2="50" y2="140" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <path d="M 50 80 L 52 110 L 38 75" stroke="${HILITE}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <line x1="50" y1="50" x2="38" y2="75" stroke="${BODY}" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
    case "seated_hamstring": return `
      <svg viewBox="0 0 200 100" class="w-full h-full" role="img" aria-label="Ischiocrurali da seduta">
        <line x1="20" y1="85" x2="180" y2="85" stroke="${FLOOR}" stroke-width="3"/>
        <circle cx="60" cy="40" r="10" fill="${BODY}"/>
        <path d="M 60 50 L 80 80 L 160 82" stroke="${HILITE}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M 60 50 L 110 65 L 155 78" stroke="${BODY}" stroke-width="5" stroke-linecap="round" fill="none"/>
      </svg>`;
    case "supine_piriformis": return `
      <svg viewBox="0 0 200 100" class="w-full h-full" role="img" aria-label="Piriforme supino">
        <line x1="20" y1="85" x2="180" y2="85" stroke="${FLOOR}" stroke-width="3"/>
        <circle cx="40" cy="75" r="10" fill="${BODY}"/>
        <line x1="50" y1="80" x2="100" y2="80" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <path d="M 100 80 L 125 50 L 125 80" stroke="${BODY}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M 100 80 L 135 60 L 110 50" stroke="${HILITE}" stroke-width="6" stroke-linecap="round" fill="none"/>
      </svg>`;
    case "butterfly": return `
      <svg viewBox="0 0 150 120" class="w-full h-full" role="img" aria-label="Adduttori a farfalla">
        <line x1="10" y1="105" x2="140" y2="105" stroke="${FLOOR}" stroke-width="3"/>
        <circle cx="75" cy="30" r="10" fill="${BODY}"/>
        <line x1="75" y1="40" x2="75" y2="80" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <path d="M 75 80 L 45 95 L 75 102 L 105 95 L 75 80" stroke="${HILITE}" stroke-width="5" stroke-linecap="round" fill="none"/>
      </svg>`;
    case "lunge_psoas": return `
      <svg viewBox="0 0 160 140" class="w-full h-full" role="img" aria-label="Ileo-psoas in affondo">
        <line x1="10" y1="130" x2="150" y2="130" stroke="${FLOOR}" stroke-width="3"/>
        <circle cx="70" cy="25" r="10" fill="${BODY}"/>
        <line x1="70" y1="35" x2="70" y2="80" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <path d="M 70 80 L 110 80 L 110 130" stroke="${BODY}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M 70 80 L 30 100 L 20 130" stroke="${HILITE}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <line x1="70" y1="45" x2="50" y2="15" stroke="${HILITE}" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
    case "wall_calf": return `
      <svg viewBox="0 0 150 140" class="w-full h-full" role="img" aria-label="Polpaccio al muro">
        <line x1="10" y1="130" x2="140" y2="130" stroke="${FLOOR}" stroke-width="3"/>
        <line x1="120" y1="10" x2="120" y2="130" stroke="${WALL}" stroke-width="4"/>
        <circle cx="60" cy="35" r="10" fill="${BODY}"/>
        <line x1="60" y1="45" x2="75" y2="80" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <line x1="65" y1="55" x2="120" y2="55" stroke="${BODY}" stroke-width="5" stroke-linecap="round"/>
        <path d="M 75 80 L 100 100 L 100 130" stroke="${BODY}" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M 75 80 L 35 130" stroke="${HILITE}" stroke-width="6" stroke-linecap="round" fill="none"/>
      </svg>`;
    case "chest_stretch": return `
      <svg viewBox="0 0 120 140" class="w-full h-full" role="img" aria-label="Pettorale allo stipite">
        <line x1="10" y1="130" x2="110" y2="130" stroke="${FLOOR}" stroke-width="3"/>
        <line x1="25" y1="10" x2="25" y2="130" stroke="${WALL}" stroke-width="4"/>
        <circle cx="65" cy="30" r="10" fill="${BODY}"/>
        <line x1="65" y1="40" x2="65" y2="85" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <path d="M 65 50 L 25 50 L 25 30" stroke="${HILITE}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <line x1="65" y1="85" x2="80" y2="130" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <line x1="65" y1="85" x2="50" y2="130" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
      </svg>`;
    case "legs_up_wall": return `
      <svg viewBox="0 0 160 120" class="w-full h-full" role="img" aria-label="Gambe in alto al muro">
        <line x1="10" y1="105" x2="150" y2="105" stroke="${FLOOR}" stroke-width="3"/>
        <line x1="130" y1="10" x2="130" y2="105" stroke="${WALL}" stroke-width="4"/>
        <circle cx="50" cy="95" r="10" fill="${BODY}"/>
        <line x1="60" y1="95" x2="120" y2="95" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
        <line x1="120" y1="95" x2="120" y2="20" stroke="${HILITE}" stroke-width="6" stroke-linecap="round"/>
      </svg>`;
    default:
      return `<div class="text-gold-400 font-bold">AVT Stretching</div>`;
  }
}

/* ------------------------------ UTIL ------------------------------ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

const pad = n => String(n).padStart(2, '0');

function mmss(sec) {
  return `${Math.floor(sec / 60)}:${pad(sec % 60)}`;
}

/* Fasi della seduta: ogni tenuta è una fase, i lati sono separati. */
function buildPhases(ids) {
  const phases = [];
  ids.forEach(id => {
    const i = EXERCISES.findIndex(e => e.id === id);
    if (i < 0) return;
    const ex = EXERCISES[i];
    if (ex.bilateral) {
      phases.push({ exIndex: i, seconds: ex.hold, side: "Lato destro", voice: "lato destro" });
      phases.push({ exIndex: i, seconds: ex.hold, side: "Lato sinistro", voice: "lato sinistro" });
    } else {
      phases.push({ exIndex: i, seconds: ex.hold, side: "Posizione centrale", voice: null });
    }
  });
  return phases;
}

function sessionSeconds(phases) {
  return phases.reduce((s, p) => s + p.seconds, 0) + Math.max(0, phases.length - 1) * TRANSITION_SECONDS;
}

/* ------------------------------ STATO ------------------------------ */

const state = {
  tab: 'routine',
  session: 'completa',
  phases: buildPhases(SESSIONS.completa.ids),
  phaseIndex: 0,
  secondsLeft: 30,
  running: false,
  inTransition: false,
  sound: true,
  voice: false,
  interval: null,
  wakeLock: null,
  audioCtx: null,
  aiMinutes: 10,
  chat: []
};

/* ------------------------------ AUDIO ------------------------------ */

function beep(freq = 600, duration = 0.15) {
  if (!state.sound) return;
  try {
    if (!state.audioCtx) state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
    const ctx = state.audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + duration);
  } catch (_) { /* audio non disponibile */ }
}

function say(text) {
  if (!state.voice || !('speechSynthesis' in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'it-IT';
    u.rate = 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (_) { /* sintesi vocale non disponibile */ }
}

async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && !state.wakeLock) {
      state.wakeLock = await navigator.wakeLock.request('screen');
      state.wakeLock.addEventListener('release', () => { state.wakeLock = null; });
    }
  } catch (_) { /* schermo sempre attivo non disponibile */ }
}

function releaseWakeLock() {
  if (state.wakeLock) { state.wakeLock.release().catch(() => {}); state.wakeLock = null; }
}

/* --------------------------- NAVIGAZIONE --------------------------- */

function renderNav() {
  $('#nav-desktop').innerHTML = TABS.map((t, i) => {
    const divider = i > 0 && TABS[i - 1].group === 'do' && t.group === 'info'
      ? '<span class="h-5 w-px bg-white/10 mx-1 shrink-0" aria-hidden="true"></span>' : '';
    return `${divider}<button type="button" data-tab="${t.key}" id="tabd-${t.key}"
      class="nav-tab tap text-gray-400 hover:text-white hover:bg-white/5 px-4 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-2">
      <i class="fa-solid ${t.icon}"></i><span>${esc(t.label)}</span>
    </button>`;
  }).join('');

  $('#nav-mobile').innerHTML = TABS.filter(t => t.mobile).map(t => `
    <button type="button" data-tab="${t.key}" id="tabm-${t.key}"
      class="nav-mob tap flex flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold text-gray-400">
      <i class="fa-solid ${t.icon} text-base"></i><span>${esc(t.short)}</span>
    </button>`).join('');
}

function switchTab(key) {
  state.tab = key;
  $$('.tab-content').forEach(el => el.classList.add('hidden'));
  const sec = $(`#sec-${key}`);
  if (sec) sec.classList.remove('hidden');

  $$('.nav-tab').forEach(b => { b.classList.remove('active-tab'); b.classList.add('text-gray-400'); });
  const d = $(`#tabd-${key}`);
  if (d) { d.classList.add('active-tab'); d.classList.remove('text-gray-400'); }

  $$('.nav-mob').forEach(b => { b.classList.remove('text-gold-400'); b.classList.add('text-gray-400'); });
  const m = $(`#tabm-${key}`);
  if (m) { m.classList.add('text-gold-400'); m.classList.remove('text-gray-400'); }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------------------- RENDER LISTE ---------------------------- */

function renderDashboardGrid() {
  $('#dashboard-grid').innerHTML = EXERCISES.map((ex, i) => `
    <button type="button" data-open="${i}" class="glass-card tap p-3 rounded-xl text-left flex flex-col justify-between h-full">
      <div>
        <div class="flex items-center justify-between text-[11px] font-bold text-gray-400 mb-1">
          <span class="text-gold-400">#${pad(ex.id)}</span>
          <span class="bg-navy-900 px-1.5 py-0.5 rounded text-[10px] text-gray-300 border border-white/5">${esc(ex.label)}</span>
        </div>
        <h3 class="font-outfit font-bold text-xs sm:text-sm text-white line-clamp-2">${esc(ex.title)}</h3>
      </div>
      <div class="h-20 my-2 flex items-center justify-center opacity-90">${renderExerciseSVG(ex.svg)}</div>
      <p class="text-[10px] text-gray-400 line-clamp-2 italic">${esc(ex.targetMuscles)}</p>
    </button>`).join('');
}

function renderFilterBar(active = 'all') {
  $('#filter-bar').innerHTML = CATEGORIES.map(c => {
    const count = c.key === 'all' ? EXERCISES.length : EXERCISES.filter(e => e.category === c.key).length;
    const on = c.key === active;
    return `<button type="button" data-filter="${c.key}"
      class="tap px-3 h-10 rounded-lg text-xs font-semibold whitespace-nowrap ${on ? 'bg-gold-500 text-navy-950' : 'bg-navy-800 text-gray-300'}">
      ${esc(c.label)} (${count})</button>`;
  }).join('');
}

function renderExercisesGrid(filter = 'all') {
  const list = filter === 'all' ? EXERCISES : EXERCISES.filter(e => e.category === filter);
  $('#exercises-grid').innerHTML = list.map(ex => {
    const idx = EXERCISES.indexOf(ex);
    return `
    <article class="glass-card p-4 sm:p-5 rounded-2xl flex flex-col justify-between gap-4">
      <div class="space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div>
            <span class="text-xs font-extrabold text-gold-400 uppercase tracking-wider">Posizione ${pad(ex.id)}</span>
            <h3 class="font-outfit font-bold text-base sm:text-lg text-white mt-0.5">${esc(ex.title)}</h3>
          </div>
          <span class="bg-gold-500/10 text-gold-300 text-xs font-bold px-3 py-1 rounded-full border border-gold-500/20 shrink-0">${esc(ex.label)}</span>
        </div>
        <div class="bg-navy-900/80 p-4 rounded-xl border border-white/5 h-36 flex items-center justify-center">${renderExerciseSVG(ex.svg)}</div>
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1">Muscoli target</span>
          <p class="text-sm text-cyan-300 font-medium">${esc(ex.targetMuscles)}</p>
        </div>
        <div class="bg-navy-900/60 p-3 rounded-xl border border-white/5 space-y-1">
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold-400 flex items-center gap-1"><i class="fa-solid fa-bullseye text-[10px]"></i>Esecuzione</span>
          <p class="text-sm text-gray-300 leading-relaxed">${esc(ex.cues)}</p>
        </div>
      </div>
      <div class="pt-3 border-t border-white/5 flex items-center justify-between gap-3">
        <span class="text-[11px] text-gray-400">${ex.bilateral
          ? '<i class="fa-solid fa-arrows-left-right text-gold-400"></i> Da entrambi i lati'
          : '<i class="fa-solid fa-arrows-up-down text-sky-400"></i> Posizione centrale'}</span>
        <button type="button" data-open="${idx}" class="tap bg-navy-800 hover:bg-gold-500 hover:text-navy-950 text-gold-400 text-xs font-bold px-3 h-10 rounded-lg flex items-center gap-1.5">
          <i class="fa-solid fa-stopwatch"></i><span>Avvia timer</span>
        </button>
      </div>
    </article>`;
  }).join('');
}

function renderBiblio(tag = 'all') {
  $('#biblio-filter').innerHTML = BIBLIO_TAGS.map(t => {
    const on = t.key === tag;
    return `<button type="button" data-biblio="${t.key}"
      class="tap px-3 h-10 rounded-lg text-xs font-semibold whitespace-nowrap ${on ? 'bg-gold-500 text-navy-950' : 'bg-navy-800 text-gray-300'}">${esc(t.label)}</button>`;
  }).join('');

  const list = tag === 'all' ? BIBLIO : BIBLIO.filter(b => b.tag === tag);
  $('#biblio-list').innerHTML = list.map(b => `
    <li class="glass-card p-4 rounded-2xl">
      <a href="${esc(b.url)}" target="_blank" rel="noopener" class="block space-y-1.5">
        <div class="flex items-start gap-3">
          <span class="shrink-0 w-7 h-7 rounded-lg bg-gold-500/15 text-gold-400 border border-gold-500/25 flex items-center justify-center text-xs font-bold">${b.n}</span>
          <div class="min-w-0">
            <p class="text-sm text-white font-semibold leading-snug">${esc(b.title)}</p>
            <p class="text-xs text-gray-400 mt-1">${esc(b.authors)} (${b.year}). <em>${esc(b.journal)}</em></p>
            <p class="text-xs text-gold-300/90 mt-1.5"><i class="fa-solid fa-quote-left text-[9px] mr-1"></i>${esc(b.note)}</p>
            <p class="text-[11px] text-sky-400 mt-1.5 truncate"><i class="fa-solid fa-link text-[9px] mr-1"></i>${esc(b.url)}</p>
          </div>
        </div>
      </a>
    </li>`).join('');
}

/* ------------------------------ TIMER ------------------------------ */

const RING_LEN = 2 * Math.PI * 86;

function phases() { return state.phases; }
function currentPhase() { return state.phases[state.phaseIndex]; }
function currentExercise() { return EXERCISES[currentPhase().exIndex]; }
function totalSeconds() { return sessionSeconds(state.phases); }

function elapsedBeforePhase(i) {
  let s = 0;
  for (let k = 0; k < i; k++) s += state.phases[k].seconds + TRANSITION_SECONDS;
  return s;
}

/* --- schermata di avvio vs esecuzione --- */

function showPlayer() {
  $('#routine-start').classList.add('hidden');
  $('#routine-player').classList.remove('hidden');
}

function showStartScreen() {
  pauseTimer();
  $('#routine-player').classList.add('hidden');
  $('#routine-start').classList.remove('hidden');
  renderStartScreen();
}

function renderStartScreen() {
  ['completa', 'corta'].forEach(key => {
    const el = $(`#cta-time-${key}`);
    if (el) el.textContent = `${Math.round(sessionSeconds(buildPhases(SESSIONS[key].ids)) / 60)}'`;
  });

  const ids = SESSIONS[state.session].ids;
  $('#routine-steps').innerHTML = ids.map((id, n) => {
    const ex = EXERCISES.find(e => e.id === id);
    return `
      <li>
        <button type="button" data-open="${EXERCISES.indexOf(ex)}" class="tap w-full glass-card rounded-xl p-3 flex items-center gap-3 text-left">
          <span class="w-8 h-8 shrink-0 rounded-lg bg-gold-500/15 text-gold-400 border border-gold-500/25 flex items-center justify-center text-xs font-bold">${n + 1}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-semibold text-white truncate">${esc(ex.title)}</span>
            <span class="block text-[11px] text-gray-400 truncate">${esc(ex.targetMuscles)}</span>
          </span>
          <span class="text-xs font-bold text-gold-300 tabular-nums shrink-0">${esc(ex.label)}</span>
        </button>
      </li>`;
  }).join('');
}

/* --- gestione della seduta --- */

function startSession(key, { fromExerciseIndex = null } = {}) {
  state.session = SESSIONS[key] ? key : 'completa';
  state.phases = buildPhases(SESSIONS[state.session].ids);
  switchTab('routine');
  showPlayer();
  const start = fromExerciseIndex === null
    ? 0
    : Math.max(0, state.phases.findIndex(p => p.exIndex === fromExerciseIndex));
  loadPhase(start, { autoplay: true });
  say(currentExercise().title);
}

function openExercise(exIndex) {
  // seduta di una sola posizione: lavoro mirato su un distretto
  state.session = 'singola';
  state.phases = buildPhases([EXERCISES[exIndex].id]);
  switchTab('routine');
  showPlayer();
  loadPhase(0);
}

function loadPhase(index, { autoplay = false } = {}) {
  clearInterval(state.interval);
  state.running = false;
  state.inTransition = false;
  state.phaseIndex = Math.max(0, Math.min(index, state.phases.length - 1));
  state.secondsLeft = currentPhase().seconds;

  const ex = currentExercise();
  const ph = currentPhase();
  const posizione = state.phases.filter((p, i) => i <= state.phaseIndex && (i === 0 || p.exIndex !== state.phases[i - 1].exIndex)).length;
  const posizioniTotali = new Set(state.phases.map(p => p.exIndex)).size;

  $('#routine-title').textContent = ex.title;
  $('#routine-muscles').textContent = `Target: ${ex.targetMuscles}`;
  $('#routine-instruction').textContent = ex.cues;
  $('#routine-side-badge').textContent = ph.side;
  $('#timer-status-text').textContent = `Posizione ${posizione} di ${posizioniTotali}`;
  $('#timer-phase-label').textContent = 'Tenuta';
  $('#routine-svg').innerHTML = renderExerciseSVG(ex.svg);

  const next = state.phases[state.phaseIndex + 1];
  $('#routine-next').textContent = next
    ? `${EXERCISES[next.exIndex].title} · ${next.side.toLowerCase()}`
    : 'Ultima tenuta della seduta';

  updateTimerUI();
  updateToggleUI();
  if (autoplay) startTimer();
}

function updateTimerUI() {
  $('#timer-seconds').textContent = state.secondsLeft;
  const total = state.inTransition ? TRANSITION_SECONDS : currentPhase().seconds;
  const ring = $('#timer-ring');
  ring.style.strokeDashoffset = RING_LEN - (RING_LEN * state.secondsLeft) / total;
  ring.classList.toggle('text-gold-400', !state.inTransition);
  ring.classList.toggle('text-sky-400', state.inTransition);

  const tot = totalSeconds();
  const done = elapsedBeforePhase(state.phaseIndex) + (currentPhase().seconds - (state.inTransition ? 0 : state.secondsLeft));
  $('#session-progress').style.width = `${Math.min(100, (done / tot) * 100).toFixed(1)}%`;
  $('#timer-remaining-total').textContent = `Restano ${mmss(Math.max(0, tot - done))}`;
}

function updateToggleUI() {
  $('#label-toggle').textContent = state.running ? 'Pausa' : 'Avvia';
  $('#icon-toggle').className = state.running ? 'fa-solid fa-pause' : 'fa-solid fa-play';
}

function tick() {
  state.secondsLeft--;
  if (state.secondsLeft > 0) {
    if (!state.inTransition && state.secondsLeft <= 3) beep(500, 0.1);
    updateTimerUI();
    return;
  }
  updateTimerUI();

  if (state.inTransition) {
    loadPhase(state.phaseIndex + 1);
    startTimer();
    const ph = currentPhase();
    say(ph.voice ? `${currentExercise().title}, ${ph.voice}` : currentExercise().title);
    return;
  }

  beep(1000, 0.35);

  if (state.phaseIndex >= state.phases.length - 1) {
    clearInterval(state.interval);
    state.running = false;
    releaseWakeLock();
    updateToggleUI();
    $('#timer-status-text').textContent = 'Seduta completata';
    $('#timer-phase-label').textContent = 'Fatto';
    $('#routine-next').textContent = 'Bevi e recupera';
    say('Seduta completata. Bevi e recupera.');
    return;
  }

  state.inTransition = true;
  state.secondsLeft = TRANSITION_SECONDS;
  const nxt = state.phases[state.phaseIndex + 1];
  const cambio = nxt.side.startsWith('Lato') ? 'Cambia lato' : 'Cambia posizione';
  $('#timer-phase-label').textContent = cambio;
  say(cambio);
  updateTimerUI();
}

function startTimer() {
  clearInterval(state.interval);
  state.running = true;
  requestWakeLock();
  beep(800, 0.2);
  state.interval = setInterval(tick, 1000);
  updateToggleUI();
}

function pauseTimer() {
  clearInterval(state.interval);
  state.running = false;
  releaseWakeLock();
  updateToggleUI();
}

function toggleTimer() { state.running ? pauseTimer() : startTimer(); }

function resetTimer() {
  pauseTimer();
  state.inTransition = false;
  state.secondsLeft = currentPhase().seconds;
  $('#timer-phase-label').textContent = 'Tenuta';
  updateTimerUI();
}

/* Tenuta extra sul lato più rigido: la si inserisce subito dopo quella in corso. */
function repeatPhase() {
  const copy = { ...currentPhase(), side: currentPhase().side + " · tenuta extra" };
  state.phases.splice(state.phaseIndex + 1, 0, copy);
  loadPhase(state.phaseIndex + 1, { autoplay: true });
  say('Tenuta extra sul lato rigido');
}

function nextPhase() {
  const wasRunning = state.running;
  loadPhase(state.phaseIndex + 1 >= state.phases.length ? 0 : state.phaseIndex + 1, { autoplay: wasRunning });
}

function prevPhase() {
  const wasRunning = state.running;
  loadPhase(state.phaseIndex - 1 < 0 ? state.phases.length - 1 : state.phaseIndex - 1, { autoplay: wasRunning });
}

/* ---------------------------- SEMAFORO ---------------------------- */

const SEMAFORO = {
  green: { cls: ['bg-emerald-500/20', 'text-emerald-300'], html: '<strong>Verde.</strong> Tensione fisiologica corretta: mantieni la posizione per 30-45 secondi ed espira a fondo.' },
  yellow: { cls: ['bg-amber-500/20', 'text-amber-300'], html: '<strong>Giallo.</strong> Stai compensando o trattenendo il respiro: riduci l\'ampiezza e recupera l\'allineamento della schiena.' },
  red: { cls: ['bg-rose-500/20', 'text-rose-300'], html: '<strong>Rosso.</strong> Formicolii e scosse non sono rigidità muscolare: interrompi subito e avvisa il preparatore o il fisioterapista.' }
};

function showSemaforo(type) {
  const box = $('#semaforo-feedback');
  box.className = 'p-3 rounded-xl text-sm font-medium';
  box.classList.add(...SEMAFORO[type].cls);
  box.innerHTML = SEMAFORO[type].html;
}

/* ------------------------------ COACH AI ------------------------------ */

function renderAiTimeBar() {
  $('#ai-time-bar').innerHTML = [5, 10, 15].map(m => {
    const on = m === state.aiMinutes;
    return `<button type="button" data-minutes="${m}"
      class="tap h-12 rounded-xl text-sm font-semibold border ${on ? 'bg-gold-500 text-navy-950 border-gold-500 font-bold' : 'bg-navy-900 text-gray-300 border-white/10'}">${m} min</button>`;
  }).join('');
}

function renderChips() {
  $('#chat-chips').innerHTML = CHAT_CHIPS.map(q => `
    <button type="button" data-chip="${esc(q)}" class="tap text-xs bg-navy-900/80 hover:bg-navy-800 text-gold-300 border border-gold-500/20 px-3 h-9 rounded-full whitespace-nowrap">${esc(q)}</button>
  `).join('');
}

function formatReply(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|\n)\s*[-•]\s+/g, '$1• ')
    .replace(/\n{2,}/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

function appendMessage(role, text) {
  const box = $('#chat-messages');
  const id = 'm' + Date.now() + Math.random().toString(36).slice(2, 6);
  const isUser = role === 'user';
  box.insertAdjacentHTML('beforeend', `
    <div id="${id}" class="flex items-start ${isUser ? 'justify-end' : 'gap-2.5'}">
      ${isUser ? '' : `<div class="w-8 h-8 shrink-0 rounded-lg bg-gold-500/20 text-gold-400 border border-gold-500/30 flex items-center justify-center text-xs mt-0.5"><i class="fa-solid fa-volleyball"></i></div>`}
      <div class="${isUser ? 'bg-gold-500 text-navy-950 font-medium' : 'bg-navy-900/90 border border-white/10 text-gray-200'} rounded-2xl p-3 text-sm leading-relaxed max-w-[85%]">
        ${isUser ? esc(text) : formatReply(text)}
      </div>
    </div>`);
  box.scrollTop = box.scrollHeight;
  return id;
}

function appendLoading() {
  const box = $('#chat-messages');
  const id = 'l' + Date.now();
  box.insertAdjacentHTML('beforeend', `
    <div id="${id}" class="flex items-start gap-2.5">
      <div class="w-8 h-8 shrink-0 rounded-lg bg-gold-500/20 text-gold-400 border border-gold-500/30 flex items-center justify-center text-xs mt-0.5"><i class="fa-solid fa-volleyball"></i></div>
      <div class="bg-navy-900/90 border border-white/10 rounded-2xl p-3 text-sm text-gray-400 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-gold-400 pulse-dot"></span><span>Sto preparando la risposta…</span>
      </div>
    </div>`);
  box.scrollTop = box.scrollHeight;
  return id;
}

function removeMessage(id) { const el = document.getElementById(id); if (el) el.remove(); }

function resetChat() {
  state.chat = [];
  $('#chat-messages').innerHTML = '';
  appendMessage('assistant',
    "Ciao! Sono il coach assistant di Arena Volley Team Verona. Posso aiutarti su recupero, gestione dei carichi, spalla d'attacco e uso corretto del protocollo di stretching. Cosa ti serve?");
}

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Errore ${res.status}`);
  return data;
}

async function sendChat(question) {
  if (!question) return;
  appendMessage('user', question);
  state.chat.push({ role: 'user', content: question });
  if (state.chat.length > 20) state.chat = state.chat.slice(-20);

  const btn = $('#btn-send');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
  const loadingId = appendLoading();

  try {
    const data = await postJSON('/api/chat', { messages: state.chat });
    removeMessage(loadingId);
    appendMessage('assistant', data.text);
    state.chat.push({ role: 'assistant', content: data.text });
  } catch (err) {
    removeMessage(loadingId);
    appendMessage('assistant', `Non riesco a rispondere adesso: ${err.message}. Riprova tra poco, oppure controlla che la chiave API sia configurata su Vercel.`);
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
  }
}

async function generateRoutine() {
  const btn = $('#btn-generate');
  const box = $('#ai-routine-result');
  const payload = {
    role: $('#ai-role').value,
    fatigue: $('#ai-fatigue').value.trim() || 'Affaticamento muscolare generale post allenamento',
    minutes: state.aiMinutes,
    context: $('#ai-context').value
  };

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Sto costruendo la scheda…</span>';
  box.classList.remove('hidden');
  box.innerHTML = `<div class="p-4 rounded-2xl bg-navy-900 border border-gold-500/30 flex items-center gap-3">
      <span class="w-5 h-5 border-2 border-gold-400 border-t-transparent rounded-full animate-spin"></span>
      <p class="text-sm text-gold-300">Scheda per <strong>${esc(payload.role)}</strong> in preparazione…</p></div>`;

  try {
    const data = await postJSON('/api/routine', payload);
    renderRoutineResult(data);
  } catch (err) {
    box.innerHTML = `<div class="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-200 text-sm">
      Scheda non generata: ${esc(err.message)}. Riprova tra poco.</div>`;
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i><span>Crea la scheda</span>';
  }
}

function renderRoutineResult(data) {
  const exercises = (data.exercises || []).map((ex, i) => `
    <div class="bg-navy-950 p-3 rounded-xl border border-white/5 space-y-1">
      <div class="flex items-center justify-between gap-2 font-bold text-white text-sm">
        <span class="text-gold-400">${i + 1}. ${esc(ex.name)}</span>
        <span class="bg-navy-800 px-2 py-0.5 rounded text-[10px] text-gray-300 border border-white/5 shrink-0">${esc(String(ex.durationSeconds))}"</span>
      </div>
      <p class="text-xs text-cyan-300">${esc(ex.targetMuscles)}</p>
      <p class="text-xs text-gray-300">${esc(ex.instructions)}</p>
      <p class="text-xs text-amber-300 italic bg-amber-500/10 p-1.5 rounded mt-1">Perché per questo ruolo: ${esc(ex.whyForRole)}</p>
    </div>`).join('');

  const tips = (data.recoveryTips || []).map(t => `<li class="text-xs text-gray-300">• ${esc(t)}</li>`).join('');
  const focus = (data.focusAreas || []).map(f => `<span class="text-[11px] bg-navy-800 border border-white/10 text-gray-300 px-2 py-0.5 rounded-full">${esc(f)}</span>`).join(' ');

  $('#ai-routine-result').innerHTML = `
    <div class="bg-navy-900/90 border border-gold-500/30 rounded-2xl p-4 space-y-3">
      <div class="flex items-center justify-between border-b border-white/10 pb-2 gap-2">
        <h3 class="font-outfit font-bold text-sm text-gold-400">${esc(data.routineTitle || 'Scheda personalizzata')}</h3>
        <button type="button" data-action="print" class="tap text-xs text-gray-300 border border-white/10 px-2 h-9 rounded-lg">Stampa</button>
      </div>
      <p class="text-sm text-gray-300 leading-relaxed">${esc(data.summary || '')}</p>
      <div class="flex flex-wrap gap-1.5">${focus}</div>
      <div class="space-y-2 max-h-72 overflow-y-auto pr-1 no-scrollbar">
        <span class="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">Esercizi selezionati</span>
        ${exercises}
      </div>
      <div class="bg-navy-950/80 p-2.5 rounded-xl border border-white/5 space-y-1">
        <span class="text-[11px] font-bold text-emerald-400 block">Recupero post-seduta</span>
        <ul class="space-y-0.5">${tips}</ul>
      </div>
    </div>`;
}

/* ------------------------------ EVENTI ------------------------------ */

/* Audio e voce si comandano sia dalla schermata di avvio sia durante la seduta. */
function syncToggleButtons() {
  const sound = $('#btn-sound-start');
  if (sound) {
    sound.querySelector('i').className = `fa-solid ${state.sound ? 'fa-volume-high' : 'fa-volume-xmark'}`;
    sound.classList.toggle('text-gold-400', state.sound);
    sound.classList.toggle('text-gray-500', !state.sound);
  }
  [$('#btn-voice'), $('#btn-voice-start')].forEach(btn => {
    if (!btn) return;
    btn.classList.toggle('text-gold-400', state.voice);
    btn.classList.toggle('text-gray-400', !state.voice);
  });
}

function bindEvents() {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab],[data-action],[data-start],[data-open],[data-filter],[data-biblio],[data-semaforo],[data-minutes],[data-chip]');
    if (!t) return;

    if (t.dataset.tab) switchTab(t.dataset.tab);
    if (t.dataset.start) startSession(t.dataset.start);

    if (t.dataset.action) {
      switch (t.dataset.action) {
        case 'toggle': toggleTimer(); break;
        case 'next': nextPhase(); break;
        case 'prev': prevPhase(); break;
        case 'reset': resetTimer(); break;
        case 'repeat': repeatPhase(); break;
        case 'close-player': showStartScreen(); break;
        case 'print': window.print(); break;
        case 'sound':
          state.sound = !state.sound;
          syncToggleButtons();
          if (state.sound) beep(700, 0.1);
          break;
        case 'voice':
          state.voice = !state.voice;
          syncToggleButtons();
          if (state.voice) say('Guida vocale attiva');
          break;
      }
    }

    if (t.dataset.open !== undefined) openExercise(Number(t.dataset.open));
    if (t.dataset.filter) { renderFilterBar(t.dataset.filter); renderExercisesGrid(t.dataset.filter); }
    if (t.dataset.biblio) renderBiblio(t.dataset.biblio);
    if (t.dataset.semaforo) showSemaforo(t.dataset.semaforo);
    if (t.dataset.minutes) { state.aiMinutes = Number(t.dataset.minutes); renderAiTimeBar(); }
    if (t.dataset.chip) { $('#chat-input').value = ''; sendChat(t.dataset.chip); }
  });

  $('#chat-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#chat-input');
    const q = input.value.trim();
    input.value = '';
    sendChat(q);
  });

  $('#btn-clear-chat').addEventListener('click', resetChat);
  $('#btn-generate').addEventListener('click', generateRoutine);

  // scorciatoie da tastiera per lo staff a bordo campo
  document.addEventListener('keydown', e => {
    if (state.tab !== 'routine' || /input|select|textarea/i.test(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); toggleTimer(); }
    if (e.code === 'ArrowRight') nextPhase();
    if (e.code === 'ArrowLeft') prevPhase();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.running) requestWakeLock();
  });
}

/* ------------------------------ AVVIO ------------------------------ */

function init() {
  renderNav();
  renderDashboardGrid();
  renderFilterBar('all');
  renderExercisesGrid('all');
  renderBiblio('all');
  renderAiTimeBar();
  renderChips();
  resetChat();
  renderStartScreen();
  syncToggleButtons();
  loadPhase(0);
  bindEvents();
  switchTab('routine');

  const totale = sessionSeconds(buildPhases(SESSIONS.completa.ids));
  $('#stat-total-time').innerHTML = `~${Math.round(totale / 60)} <span class="text-xs font-medium text-gray-400">minuti</span>`;

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
