/* ===================== ENGINE: THE CHEMYSTERY ===================== */
const $ = s => document.querySelector(s);
var G = null;
let activeCaseId = 1;

function getCaseCfg(caseId) {
  if (caseId === 3 && window.CASE3) return window.CASE3;
  if (caseId === 2 && window.CASE2) return window.CASE2;
  return window.CASE1;
}

function normalizeCaseId(caseId) {
  return (caseId === 2 || caseId === 3) ? caseId : 1;
}

function activateCase(caseId) {
  activeCaseId = normalizeCaseId(caseId);
  const cfg = getCaseCfg(activeCaseId);
  if (!cfg) return;
  SCENES = cfg.SCENES;
  PEOPLE = cfg.PEOPLE;
  TALK = cfg.TALK;
  ST = cfg.ST;
  LAB = cfg.LAB;
  TESTS = cfg.TESTS;
  LABCARD = cfg.LABCARD;
  NOTES = cfg.NOTES;
  EV = cfg.EV;
  LINKS = cfg.LINKS;
  OBJ = cfg.OBJ;
  ACH = cfg.ACH;
  if (typeof Q !== 'undefined' && cfg.Q) Q = cfg.Q;
  if (typeof STRONG !== 'undefined' && cfg.STRONG) STRONG = cfg.STRONG;
  if (typeof ENDINGS !== 'undefined' && cfg.ENDINGS) ENDINGS = cfg.ENDINGS;
  if (typeof DEDUCE_HINTS !== 'undefined' && cfg.DEDUCE_HINTS) DEDUCE_HINTS = cfg.DEDUCE_HINTS;
}

const fresh = (caseId = activeCaseId) => {
  const cid = normalizeCaseId(caseId);
  const cfg = getCaseCfg(cid);
  return {
    caseId: cid,
    scene: cfg ? cfg.defaultScene : (cid === 3 ? 'atelier_pigmen' : (cid === 2 ? 'gallery' : 'library')),
    inv: [],
    samples: [],
    lab: {},
    topics: {},
    links: [],
    pos: {},
    seen: {},
    calc: {},
    notes: cfg ? [...cfg.defaultNotes] : ['solub'],
    ion: false,
    lock: false,
    score: 0,
    hints: 0,
    hl: {},
    wrong: 0,
    ach: [],
    ending: null,
    done: false,
    tries: 0,
    leadFound: false,
    sel: null,
    topicMistakes: {},
    topicMastery: {}
  };
};

const sub = s => s;

/* ---------- PENYIMPANAN DATA PER AKUN PENGGUNA (MONGODB + FALLBACK TAMU) ---------- */
let _saveTimer = null;

function extractCaseSave(rawRoot, caseId) {
  if (!rawRoot || typeof rawRoot !== 'object') return null;
  const cid = normalizeCaseId(caseId);
  if ('case1' in rawRoot || 'case2' in rawRoot || 'case3' in rawRoot) {
    return rawRoot['case' + cid] || null;
  }
  // Legacy single-case save belongs to Kasus 1
  return cid === 1 ? rawRoot : null;
}

function buildSaveRoot(existingRoot, caseId, caseSave) {
  const cid = normalizeCaseId(caseId);
  const root =
    existingRoot && typeof existingRoot === 'object'
      ? ('case1' in existingRoot || 'case2' in existingRoot || 'case3' in existingRoot
          ? { ...existingRoot }
          : { case1: existingRoot })
      : {};
  root.activeCase = cid;
  root['case' + cid] = caseSave;
  return root;
}

function getSaveKey() {
  const u = window.Auth ? Auth.getCurrentUser() : null;
  return u ? Auth.getUserSaveKey(u.username) : 'chemystery_save_guest';
}

function save(immediate = false) {
  if (!G) return Promise.resolve(false);
  const cid = normalizeCaseId(G.caseId);
  const u = window.Auth ? Auth.getCurrentUser() : null;
  if (u && u.role !== 'admin') {
    const mergedRoot = buildSaveRoot(Auth.getCurrentSaveData(), cid, G);
    if (Auth.setCurrentSaveData) Auth.setCurrentSaveData(mergedRoot);
    if (_saveTimer) {
      clearTimeout(_saveTimer);
      _saveTimer = null;
    }
    if (immediate) {
      return Auth.saveProgress(mergedRoot);
    }
    // Debounce server sync for rapid consecutive actions
    _saveTimer = setTimeout(() => {
      _saveTimer = null;
      Auth.saveProgress(mergedRoot);
    }, 200);
    return Promise.resolve(true);
  }
  try {
    const raw = localStorage.getItem(getSaveKey());
    const parsed = raw ? JSON.parse(raw) : null;
    localStorage.setItem(getSaveKey(), JSON.stringify(buildSaveRoot(parsed, cid, G)));
  } catch (e) {}
  return Promise.resolve(true);
}

function loadSave(caseId = activeCaseId) {
  const u = window.Auth ? Auth.getCurrentUser() : null;
  if (u) {
    return extractCaseSave(Auth.getCurrentSaveData(), caseId);
  }
  try {
    const r = localStorage.getItem(getSaveKey());
    return extractCaseSave(r ? JSON.parse(r) : null, caseId);
  } catch (e) {
    return null;
  }
}

function rank() {
  let r = RANKS[0][1];
  for (const [s, n] of RANKS) {
    if (G.score >= s) r = n;
  }
  return r;
}

function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'on';
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.className = '', 2600);
}

function add(n, why) {
  G.score = Math.max(0, Math.min(typeof MAX_SCORE !== 'undefined' ? MAX_SCORE : 100, G.score + n));
  if (n < 0 && window.SFX) SFX.no();
  if (why) toast((n >= 0 ? '+' : '') + n + ' · ' + why);
}

function unlockNote(k) {
  if (!G.notes.includes(k)) {
    G.notes.push(k);
    toast('Buku Kimia diperbarui: ' + NOTES[k].t);
  }
}

function recordTopicMistake(topicKey) {
  if (!window.G || !topicKey) return;
  G.topicMistakes = G.topicMistakes || {};
  G.topicMistakes[topicKey] = (G.topicMistakes[topicKey] || 0) + 1;
}

function recordTopicMastery(topicKey) {
  if (!window.G || !topicKey) return;
  G.topicMastery = G.topicMastery || {};
  G.topicMastery[topicKey] = true;
}

window.recordTopicMistake = recordTopicMistake;
window.recordTopicMastery = recordTopicMastery;

function checkAch() {
  for (const [id, t, d, f] of ACH) {
    if (!G.ach.includes(id) && f()) {
      G.ach.push(id);
      if (window.SFX) SFX.ok();
      toast('Pencapaian: ' + t);
    }
  }
}

function touch() {
  checkAch();
  save();
  hud();
}

function addEv(id, silent) {
  if (!G.inv.includes(id)) {
    G.inv.push(id);
    if (!silent) {
      if (window.SFX) SFX.clue();
      add(5, 'Bukti baru: ' + evInfo(id).title);
    }
    touch();
  }
}

function addSample(s) {
  if (!G.samples.includes(s)) {
    G.samples.push(s);
    if (window.SFX) SFX.clue();
    add(3, 'Sampel diambil: ' + LAB[s].short);
    touch();
  }
}

/* ---------- ANIMASI PEMBERITAHUAN ROAMING ---------- */
function showRoamingPulse(msg) {
  const banner = $('#roaming-notice');
  const txt = $('#roamingNoticeText');
  if (!banner) return;
  if (txt) txt.textContent = msg || 'Mode Roaming Aktif — Sentuh titik untuk mencari petunjuk';
  banner.classList.remove('active');
  void banner.offsetWidth;
  banner.classList.add('active');
  clearTimeout(showRoamingPulse.timer);
  showRoamingPulse.timer = setTimeout(() => {
    banner.classList.remove('active');
  }, 2400);
}

/* ---------- LAYER / MODAL (SELALU DI-CENTER DI TENGAH LAYAR) ---------- */
function modal(title, body, foot, cls) {
  const L = $('#layer');
  L.className = 'on';
  L.innerHTML = `
    <div class="modal ${cls || ''}" role="dialog" aria-label="${title}">
      <div class="mh">
        <h3>${title}</h3>
        <button class="btn sm ghost" data-x>✕ Tutup</button>
      </div>
      <div class="mb">${body}</div>
      ${foot ? `<div class="mf">${foot}</div>` : ''}
    </div>
  `;
  L.querySelectorAll('[data-x]').forEach(b => b.onclick = closeModal);
  let layerPointerDownOnBackdrop = false;
  L.onpointerdown = (e) => {
    layerPointerDownOnBackdrop = (e.target === L);
  };
  L.onclick = (e) => {
    if (e.target === L && layerPointerDownOnBackdrop) {
      closeModal();
    }
    layerPointerDownOnBackdrop = false;
  };
  return L.querySelector('.modal');
}

function closeModal() {
  const L = $('#layer');
  const modalBox = L.querySelector('.modal');
  if (modalBox) {
    modalBox.classList.add('modal-closing');
    setTimeout(() => {
      L.className = '';
      L.innerHTML = '';
      if (G && !$('#game').hidden) renderScene();
    }, 180);
  } else {
    L.className = '';
    L.innerHTML = '';
    if (G && !$('#game').hidden) renderScene();
  }
}

/* ---------- HUD (UKURAN & TATA LETAK ORIGINAL) ---------- */
function hud() {
  if (!G) return;
  const u = Auth.getCurrentUser();
  const nameLabel = u ? `<span class="hud-username" title="Akun: @${u.username}">👤 <b>${u.name}</b></span> · ` : '';
  $('#score').innerHTML = `${nameLabel}Skor <b>${G.score}</b> · Rank <b>${rank()}</b>`;

  const navs = [
    ['inv', 'Inventaris'],
    ['board', 'Papan Bukti'],
    ['journal', 'Jurnal'],
    ['hint', 'Petunjuk (−5)'],
    ['deduce', 'Deduksi'],
    ['notebook', '📓 Notebook'],
    ['logout', '🚪 Keluar']
  ];

  $('#nav').innerHTML = navs.map(([k, n]) =>
    `<button class="btn sm ${k === 'deduce' ? 'primary' : ''}" data-nav="${k}">${n}</button>`
  ).join('');

  $('#nav').querySelectorAll('button').forEach(b => b.onclick = () => navTo(b.dataset.nav));

  const totalObj = OBJ.length;
  const doneObj = OBJ.filter(o => o.done()).length;
  const objProgress = $('#objProgress');
  if (objProgress) objProgress.textContent = `${doneObj}/${totalObj} Selesai`;

  $('#objs').innerHTML = OBJ.map(o =>
    `<li class="${o.done() ? 'done' : ''}"><span class="obj-text">${o.t}</span></li>`
  ).join('');
}

async function navTo(k) {
  if (k === 'inv') openInv();
  else if (k === 'board') openBoard();
  else if (k === 'journal') openJournal('tujuan');
  else if (k === 'hint') giveHint();
  else if (k === 'deduce') openDeduce();
  else if (k === 'notebook') { save(); openNotebook(); }
  else if (k === 'menu') { save(true); showMenu(); }
  else if (k === 'logout') {
    if (confirm('Simpan progres dan keluar dari akun?')) {
      await save(true);
      await Auth.logout();
    }
  }
}

/* ---------- SCENES & SVG GRAPHICS ---------- */
/* ---------- SCENES & DETAILED GAME ART ---------- */
function person(x, y, charKey) {
  const k = (charKey || '').toLowerCase();
  if (k === 'laras') {
    return `<g class="person-g" transform="translate(${x},${y})">
      <!-- Shadow -->
      <ellipse cx="0" cy="5" rx="26" ry="7" fill="#000" opacity=".45"/>
      <!-- Skirt -->
      <path d="M-18 2 L-14 -42 L14 -42 L18 2Z" fill="#1e2738"/>
      <!-- Blazer / Jacket -->
      <path d="M-19 -42 L-16 -70 Q0 -78 16 -70 L19 -42 Q0 -38 -19 -42Z" fill="#582638"/>
      <path d="M-5 -70 L0 -48 L5 -70Z" fill="#ebdcb9"/>
      <!-- Blouse & Scarf -->
      <path d="M-8 -68 L0 -54 L8 -68Z" fill="#fdfbf7"/>
      <line x1="0" y1="-54" x2="0" y2="-44" stroke="#c4a25f" stroke-width="1.5"/>
      <!-- ID Lanyard -->
      <path d="M-7 -70 Q0 -48 0 -42" stroke="#d8b268" stroke-width="1" fill="none"/>
      <rect x="-4" y="-42" width="8" height="11" rx="1.5" fill="#fff" stroke="#c4a25f" stroke-width=".6"/>
      <rect x="-2" y="-40" width="4" height="4" fill="#3a4f6a"/>
      <!-- Head & Neck -->
      <rect x="-4" y="-76" width="8" height="8" fill="#c9a98a"/>
      <circle cx="0" cy="-84" r="13" fill="#c9a98a"/>
      <!-- Glasses -->
      <rect x="-10" y="-87" width="8" height="6" rx="2" fill="none" stroke="#d8b268" stroke-width="1.2"/>
      <rect x="2" y="-87" width="8" height="6" rx="2" fill="none" stroke="#d8b268" stroke-width="1.2"/>
      <line x1="-2" y1="-84" x2="2" y2="-84" stroke="#d8b268" stroke-width="1.2"/>
      <!-- Hair & Bun -->
      <path d="M-13 -84 Q0 -102 13 -84 Q9 -94 0 -94 Q-9 -94 -13 -84Z" fill="#2c221e"/>
      <circle cx="0" cy="-97" r="7.5" fill="#2c221e"/>
      <line x1="-5" y1="-98" x2="5" y2="-96" stroke="#c4a25f" stroke-width="1.5"/>
      <!-- Arm with Leather Folder -->
      <path d="M14 -64 L20 -38 L14 -36Z" fill="#582638"/>
      <rect x="12" y="-42" width="16" height="22" rx="2" fill="#3d271d" stroke="#5a3d2e"/>
      <rect x="14" y="-44" width="12" height="4" fill="#fdfbf7"/>
    </g>`;
  }

  if (k === 'dimas') {
    return `<g class="person-g" transform="translate(${x},${y})">
      <!-- Shadow -->
      <ellipse cx="0" cy="5" rx="26" ry="6" fill="#000" opacity=".45"/>
      <!-- Pants & Shoes -->
      <rect x="-14" y="-30" width="11" height="34" rx="3" fill="#1b2535"/>
      <rect x="3" y="-30" width="11" height="34" rx="3" fill="#1b2535"/>
      <ellipse cx="-8.5" cy="4" rx="7" ry="3" fill="#111"/>
      <ellipse cx="8.5" cy="4" rx="7" ry="3" fill="#111"/>
      <!-- Shirt inside -->
      <path d="M-10 -72 L0 -52 L10 -72Z" fill="#2d527c"/>
      <!-- White Lab Coat -->
      <path d="M-20 2 L-17 -68 Q0 -76 17 -68 L20 2 L12 0 L8 -42 L-8 -42 L-12 0Z" fill="#f2f6f9" stroke="#b8cddb" stroke-width=".8"/>
      <!-- Pocket & Pens -->
      <rect x="5" y="-50" width="8" height="10" rx="1" fill="#e2ecf3" stroke="#b8cddb" stroke-width=".6"/>
      <line x1="7" y1="-54" x2="7" y2="-50" stroke="#b3202b" stroke-width="1.5"/>
      <line x1="10" y1="-55" x2="10" y2="-50" stroke="#2d527c" stroke-width="1.5"/>
      <!-- Safety Goggles around neck -->
      <path d="M-12 -65 Q0 -57 12 -65" fill="none" stroke="#444" stroke-width="2"/>
      <rect x="-10" y="-66" width="8" height="6" rx="2" fill="#88d8e8" opacity=".75" stroke="#333" stroke-width=".8"/>
      <rect x="2" y="-66" width="8" height="6" rx="2" fill="#88d8e8" opacity=".75" stroke="#333" stroke-width=".8"/>
      <!-- Head & Hair -->
      <circle cx="0" cy="-83" r="13" fill="#c9a98a"/>
      <path d="M-13 -82 Q-4 -102 11 -88 Q13 -98 0 -98 Q-12 -98 -13 -82Z" fill="#231d1a"/>
      <!-- Holding Test Tube -->
      <path d="M-16 -60 L-22 -36 L-16 -34" fill="none" stroke="#f2f6f9" stroke-width="6" stroke-linecap="round"/>
      <rect x="-24" y="-38" width="5" height="18" rx="2.5" fill="#aee6f5" opacity=".8" stroke="#68b4c8"/>
      <rect x="-24" y="-28" width="5" height="8" rx="2" fill="#2a8298"/>
    </g>`;
  }

  if (k === 'joko') {
    return `<g class="person-g" transform="translate(${x},${y})">
      <!-- Shadow -->
      <ellipse cx="0" cy="5" rx="26" ry="6" fill="#000" opacity=".45"/>
      <!-- Work Trousers & Boots -->
      <rect x="-14" y="-34" width="11" height="38" rx="3" fill="#2e353b"/>
      <rect x="3" y="-34" width="11" height="38" rx="3" fill="#2e353b"/>
      <ellipse cx="-8.5" cy="4" rx="7.5" ry="3.5" fill="#1c1917"/>
      <ellipse cx="8.5" cy="4" rx="7.5" ry="3.5" fill="#1c1917"/>
      <!-- Green Work Polo Shirt -->
      <path d="M-20 -34 L-17 -68 Q0 -76 17 -68 L20 -34 Q0 -30 -20 -34Z" fill="#2d4a36"/>
      <polygon points="-6,-68 0,-56 6,-68" fill="#1e3425"/>
      <circle cx="0" cy="-60" r="1" fill="#c4a25f"/>
      <circle cx="0" cy="-52" r="1" fill="#c4a25f"/>
      <!-- Utility Toolbelt & Keyring -->
      <rect x="-19" y="-37" width="38" height="6" fill="#443224"/>
      <rect x="-4" y="-38" width="8" height="8" fill="none" stroke="#d8b268" stroke-width="1.5"/>
      <circle cx="12" cy="-28" r="3" fill="none" stroke="#bbb" stroke-width="1"/>
      <line x1="12" y1="-25" x2="12" y2="-17" stroke="#bbb" stroke-width="1.5"/>
      <line x1="14" y1="-25" x2="16" y2="-18" stroke="#bbb" stroke-width="1.2"/>
      <!-- Gloves in pocket -->
      <path d="M-15 -32 Q-18 -22 -14 -18 Q-10 -22 -12 -32Z" fill="#e0b838"/>
      <!-- Head & Salt-and-pepper Hair -->
      <circle cx="0" cy="-82" r="13" fill="#bfa183"/>
      <path d="M-13 -81 Q0 -98 13 -81 Q8 -92 0 -92 Q-8 -92 -13 -81Z" fill="#3a3836"/>
      <path d="M-11 -82 Q-4 -88 4 -88" stroke="#7a7876" stroke-width="1.2" fill="none"/>
    </g>`;
  }

  // Fallback generic
  return `<g class="person-g" transform="translate(${x},${y})">
    <ellipse cx="0" cy="2" rx="26" ry="6" fill="#000" opacity=".35"/>
    <path d="M-22 0 L-18 -62 Q0 -76 18 -62 L22 0Z" fill="#2b3a57"/>
    <circle cx="0" cy="-82" r="14" fill="#c9a98a"/>
  </g>`;
}

function floorLines() {
  let s = '';
  for (let i = -8; i <= 24; i++) {
    const x = i * 70;
    s += `<line x1="${x}" y1="460" x2="${400 + (x - 400) * .6}" y2="298" stroke="#fff" opacity=".035"/>`;
  }
  return s;
}

function backdrop(c1, c2) {
  return `
    <defs>
      <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${c1}"/>
        <stop offset="1" stop-color="${c2}"/>
      </linearGradient>
      <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#9ccdd1" stop-opacity=".25"/>
        <stop offset="1" stop-color="#9ccdd1" stop-opacity=".05"/>
      </linearGradient>
      <radialGradient id="globe-ocean" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#2c6282"/>
        <stop offset="45%" stop-color="#18415d"/>
        <stop offset="85%" stop-color="#0c2336"/>
        <stop offset="100%" stop-color="#06131f"/>
      </radialGradient>
      <radialGradient id="globe-shade" cx="40%" cy="35%" r="62%">
        <stop offset="0%" stop-color="#fff" stop-opacity=".18"/>
        <stop offset="50%" stop-color="#000" stop-opacity="0"/>
        <stop offset="85%" stop-color="#000" stop-opacity=".45"/>
        <stop offset="100%" stop-color="#000" stop-opacity=".82"/>
      </radialGradient>
    </defs>
    <!-- Wall: -350 to 1450 (1800 wide, seamless panorama) -->
    <rect x="-350" y="0" width="1800" height="300" fill="url(#wl)"/>
    <!-- Floor: -350 to 1450 (never cuts off) -->
    <polygon points="-350,298 1450,298 1450,460 -350,460" fill="#14110e"/>
    ${floorLines()}
    <!-- Baseboard: -350 to 1450 -->
    <rect x="-350" y="294" width="1800" height="7" fill="#080a0f"/>
    <line x1="-350" y1="294" x2="1450" y2="294" stroke="#c4a25f" stroke-width="0.8" opacity="0.3"/>
  `;
}

function decor(name) {
  if (window.G && G.caseId === 3 && window.CASE3) {
    return window.CASE3.decor(name);
  }
  if (window.G && G.caseId === 2 && window.CASE2) {
    return window.CASE2.decor(name);
  }
  if (name === 'library') {
    let sh = '';
    const bookColors = ['#6e2634', '#1f4852', '#7a633a', '#24355a', '#3f593b', '#5c3321'];

    // 1. Classical Wainscoting & Pilaster Architectural Framework (Panoramic Room Structure)
    sh += `
      <!-- Wainscoting Upper Rail & Baseboard Trim across panorama -->
      <rect x="-350" y="218" width="1800" height="6" fill="#1b120c" stroke="#332115" stroke-width="0.8"/>
      <rect x="-350" y="224" width="1800" height="70" fill="#110b07"/>
      <line x1="-350" y1="260" x2="1450" y2="260" stroke="#2a1a10" stroke-width="1"/>
      
      <!-- Architectural Pilasters / Columns dividing functional zones -->
      <!-- Left corner wall pilaster -->
      <rect x="-180" y="0" width="18" height="294" fill="#16100c" stroke="#2d1e15" stroke-width="1"/>
      <!-- Divider between Left Wing and Bookcase Unit 1 -->
      <rect x="0" y="0" width="14" height="294" fill="#18110d" stroke="#301f16" stroke-width="1"/>
      <rect x="2" y="2" width="10" height="290" fill="#120c09"/>
      <!-- Divider between Bookcase 1 and Bookcase 2 -->
      <rect x="214" y="0" width="12" height="294" fill="#18110d" stroke="#301f16" stroke-width="1"/>
      <!-- Divider between Bookcase 2 and Bookcase 3 -->
      <rect x="440" y="0" width="12" height="294" fill="#18110d" stroke="#301f16" stroke-width="1"/>
      <!-- Divider between Bookcase 3 and Security Pillar -->
      <rect x="664" y="0" width="12" height="294" fill="#18110d" stroke="#301f16" stroke-width="1"/>
      <!-- Divider between Security Pillar and Observatory Window Bay -->
      <rect x="772" y="0" width="14" height="294" fill="#18110d" stroke="#301f16" stroke-width="1"/>
      <rect x="774" y="2" width="10" height="290" fill="#120c09"/>
      <!-- Right corner wall pilaster -->
      <rect x="970" y="0" width="18" height="294" fill="#16100c" stroke="#2d1e15" stroke-width="1"/>
    `;

    // 2. CENTRAL BOOKCASES (x: 14 to 664) - Strictly separated from windows, thermometer, clock, and card reader!
    // Bookcase Unit 1 (x: 14 to 214) -> Behind Bu Laras' Desk (x: 28..238)
    // Bookcase Unit 2 (x: 226 to 440) -> Behind Vitrin Naskah (x: 290..510)
    // Bookcase Unit 3 (x: 452 to 664) -> Behind Bu Laras (x: 550..610) & Trash Bin (x: 642..708)
    const shelfX = [14, 226, 452];
    const shelfW = [200, 214, 212];
    shelfX.forEach((x, i) => {
      const w = shelfW[i];
      sh += `
        <!-- Bookcase Unit #${i + 1} Frame -->
        <rect x="${x}" y="14" width="${w}" height="202" fill="#131b2b" stroke="#253550" stroke-width="2"/>
        <rect x="${x + 4}" y="18" width="${w - 8}" height="194" fill="#0b101a"/>
        <!-- Top Carved Cornice Header -->
        <rect x="${x - 2}" y="10" width="${w + 4}" height="6" fill="#241a13" stroke="#483324" stroke-width="0.8"/>
      `;
      const numBooksPerShelf = Math.floor((w - 16) / 16);
      for (let r = 0; r < 4; r++) {
        const sy = 66 + r * 48;
        sh += `<rect x="${x + 2}" y="${sy}" width="${w - 4}" height="6" fill="#2b1f16" stroke="#483324" stroke-width=".6"/>`;
        for (let b = 0; b < numBooksPerShelf; b++) {
          const bx = x + 8 + b * 16;
          const bh = 32 + ((b * 7 + r * 3) % 10);
          const by = sy - bh;
          const bc = bookColors[(b + r * 2 + i * 4) % bookColors.length];
          sh += `
            <rect x="${bx}" y="${by}" width="13" height="${bh}" rx="1" fill="${bc}"/>
            <line x1="${bx + 2}" y1="${by + 4}" x2="${bx + 11}" y2="${by + 4}" stroke="#d8b268" stroke-width=".8" opacity=".7"/>
            <line x1="${bx + 2}" y1="${by + 8}" x2="${bx + 11}" y2="${by + 8}" stroke="#d8b268" stroke-width=".8" opacity=".7"/>
          `;
        }
      }
    });

    // 3. FAR-LEFT WING (x: -180 to 0) -> Completely free of books, dedicated classical reading nook!
    sh += `
      <g id="lib-left-wing">
        <!-- Rich Wall Boiserie Wood Panels -->
        <rect x="-172" y="20" width="162" height="190" fill="#0f1624" stroke="#1d2a3d" stroke-width="1.2"/>
        <rect x="-166" y="26" width="150" height="178" fill="#090e18"/>

        <!-- Tall Classical Grandfather Clock (x: -160 to -116) -->
        <g id="grandfather-clock">
          <!-- Carved Top Pediment & Brass Finial -->
          <polygon points="-138,44 -164,56 -112,56" fill="#231711" stroke="#3d281d" stroke-width="1.2"/>
          <circle cx="-138" cy="44" r="3.5" fill="#c4a25f" stroke="#ebdcb9" stroke-width="0.8"/>
          <!-- Clock Bonnet & Dial -->
          <rect x="-160" y="55" width="44" height="275" rx="3" fill="#1a120e" stroke="#332117" stroke-width="1.5"/>
          <rect x="-156" y="59" width="36" height="46" rx="2" fill="#241912"/>
          <circle cx="-138" cy="82" r="16" fill="#e8dac0" stroke="#c4a25f" stroke-width="1.5"/>
          <circle cx="-138" cy="82" r="13" fill="none" stroke="#2a1f18" stroke-width="0.7"/>
          <!-- Roman Numerals Accents -->
          <line x1="-138" y1="82" x2="-138" y2="72" stroke="#1a120e" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="-138" y1="82" x2="-130" y2="82" stroke="#1a120e" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="-138" cy="82" r="2.2" fill="#c4a25f"/>
          <!-- Pendulum glass housing with beveled window -->
          <rect x="-154" y="115" width="32" height="150" rx="2" fill="#090705" stroke="#3d2a1d" stroke-width="1.2"/>
          <line x1="-138" y1="120" x2="-138" y2="210" stroke="#c4a25f" stroke-width="2"/>
          <circle cx="-138" cy="216" r="11" fill="#c4a25f" stroke="#ebdcb9" stroke-width="1.2"/>
          <!-- Weight Chains -->
          <line x1="-146" y1="118" x2="-146" y2="180" stroke="#8c784f" stroke-width="1"/>
          <line x1="-130" y1="118" x2="-130" y2="195" stroke="#8c784f" stroke-width="1"/>
          <rect x="-148" y="180" width="4" height="16" rx="1" fill="#c4a25f"/>
          <rect x="-132" y="195" width="4" height="16" rx="1" fill="#c4a25f"/>
          <!-- Pedestal base -->
          <rect x="-164" y="325" width="52" height="16" rx="2" fill="#140d0a" stroke="#2a1a12"/>
        </g>

        <!-- Framed Arkana Vintage Blueprint on Wall (x: -106 to -56) -->
        <rect x="-106" y="105" width="50" height="68" rx="2" fill="#0d1826" stroke="#c4a25f" stroke-width="1.5"/>
        <rect x="-102" y="109" width="42" height="60" fill="#08101a"/>
        <line x1="-96" y1="120" x2="-66" y2="120" stroke="#4878a8" stroke-width="0.8"/>
        <line x1="-96" y1="140" x2="-66" y2="140" stroke="#4878a8" stroke-width="0.8"/>
        <line x1="-81" y1="120" x2="-81" y2="155" stroke="#4878a8" stroke-width="0.8"/>
        <circle cx="-81" cy="132" r="8" fill="none" stroke="#4878a8" stroke-width="0.7"/>
        <text x="-81" y="163" font-size="4.5" font-family="JetBrains Mono" fill="#c4a25f" text-anchor="middle">SMA ARKANA</text>
        
        <!-- Brass Wall Picture Lamp Sconce -->
        <rect x="-91" y="96" width="20" height="4" rx="1.5" fill="#c4a25f" stroke="#ebdcb9" stroke-width="0.6"/>
        <line x1="-81" y1="100" x2="-81" y2="105" stroke="#c4a25f" stroke-width="1.5"/>
        <polygon points="-91,100 -71,100 -62,130 -100,130" fill="#ffe9a0" opacity=".08"/>

        <!-- Potted Indoor Ficus Plant in Brass Urn (x: -96 to -64) -->
        <ellipse cx="-80" cy="338" rx="18" ry="4" fill="#000" opacity=".5"/>
        <polygon points="-94,336 -66,336 -70,298 -90,298" fill="#a6843e" stroke="#c4a25f" stroke-width="1"/>
        <ellipse cx="-80" cy="298" rx="11" ry="3.5" fill="#3a2818"/>
        <path d="M-80 298 Q-88 272 -96 256 Q-82 268 -80 294" fill="#2d5a3c" stroke="#1d3d27"/>
        <path d="M-80 294 Q-73 268 -64 252 Q-74 266 -80 294" fill="#3d7a52" stroke="#1d3d27"/>
        <path d="M-80 290 Q-80 252 -80 240 Q-84 258 -80 290" fill="#4d9665" stroke="#1d3d27"/>
        
        <!-- Polished Brass & Mahogany Umbrella Stand with Walking Cane (x: -45 to -20) -->
        <ellipse cx="-33" cy="336" rx="12" ry="3.5" fill="#000" opacity=".4"/>
        <rect x="-42" y="278" width="18" height="58" rx="2" fill="#181f2b" stroke="#c4a25f" stroke-width="1.2"/>
        <line x1="-42" y1="290" x2="-24" y2="290" stroke="#c4a25f" stroke-width="1"/>
        <line x1="-42" y1="315" x2="-24" y2="315" stroke="#c4a25f" stroke-width="1"/>
        <!-- Walking Cane Handle -->
        <path d="M-33 280 L-33 246 Q-33 238 -25 238 Q-19 238 -19 246" fill="none" stroke="#4a2e1b" stroke-width="2.5"/>
        <circle cx="-19" cy="246" r="2" fill="#c4a25f"/>
      </g>
    `;

    // 4. DEDICATED RFID SECURITY PILASTER (x: 676 to 772) -> Zero books behind!
    sh += `
      <g id="lib-security-column">
        <!-- Structural Wall Panel in Slate and Fluted Mahogany -->
        <rect x="676" y="14" width="96" height="280" fill="#141a24" stroke="#253244" stroke-width="1.5"/>
        <rect x="684" y="24" width="80" height="260" fill="#0e131b"/>
        
        <!-- Header Bronze Plaque -->
        <rect x="688" y="34" width="72" height="16" rx="2" fill="#281e14" stroke="#c4a25f" stroke-width="0.8"/>
        <text x="724" y="45" font-size="5" font-family="JetBrains Mono" fill="#d4b472" font-weight="700" text-anchor="middle">AKSES ARSIP</text>
        
        <!-- Warning Status Indicator LEDs -->
        <circle cx="704" cy="62" r="3" fill="#27ae60"/>
        <circle cx="704" cy="62" r="1.5" fill="#fff" opacity=".8"/>
        <circle cx="744" cy="62" r="3" fill="#334460"/>
        <line x1="694" y1="75" x2="754" y2="75" stroke="#253244" stroke-width="1"/>
      </g>
    `;

    // 5. OBSERVATORY BAY & WINDOW WING (x: 772 to 980) -> Zero books behind window, thermometer, or globe!
    sh += `
      <g id="lib-right-wing">
        <!-- Rich Wall Boiserie Wood Panels -->
        <rect x="786" y="20" width="184" height="190" fill="#0f1624" stroke="#1d2a3d" stroke-width="1.2"/>
        <rect x="792" y="26" width="172" height="178" fill="#090e18"/>

        <!-- Arched Library Picture Window with Night Rain & Curtains (x: 812 to 898) -->
        <g id="arched-window">
          <!-- Masonry Arch Surround -->
          <path d="M812 222 L812 85 Q855 35 898 85 L898 222Z" fill="#101826" stroke="#24334a" stroke-width="2"/>
          <path d="M816 218 L816 87 Q855 40 894 87 L894 218Z" fill="#070d17"/>
          <!-- Window glass with subtle moonlight reflection -->
          <circle cx="855" cy="98" r="26" fill="#9ccdd1" opacity=".07"/>
          <!-- Window frame mullions & pointed arch tracery -->
          <line x1="855" y1="40" x2="855" y2="218" stroke="#24334a" stroke-width="2"/>
          <line x1="816" y1="126" x2="894" y2="126" stroke="#24334a" stroke-width="1.5"/>
          <line x1="816" y1="172" x2="894" y2="172" stroke="#24334a" stroke-width="1.5"/>
          <!-- Slanted rain streaks on glass -->
          <line x1="824" y1="58" x2="832" y2="105" stroke="#6e9fcf" stroke-width="0.8" opacity=".22"/>
          <line x1="872" y1="70" x2="880" y2="118" stroke="#6e9fcf" stroke-width="0.8" opacity=".22"/>
          <line x1="835" y1="135" x2="843" y2="185" stroke="#6e9fcf" stroke-width="0.8" opacity=".22"/>
          <line x1="876" y1="145" x2="884" y2="198" stroke="#6e9fcf" stroke-width="0.8" opacity=".22"/>
          <!-- Deep Burgundy Velvet Window Drapes with Gold Tassels -->
          <path d="M808 42 Q798 120 802 222 Q812 160 814 42Z" fill="#581e28" stroke="#3d121a" stroke-width="1"/>
          <path d="M902 42 Q912 120 908 222 Q898 160 896 42Z" fill="#581e28" stroke="#3d121a" stroke-width="1"/>
          <ellipse cx="804" cy="155" rx="3.5" ry="5" fill="#c4a25f"/>
          <ellipse cx="906" cy="155" rx="3.5" ry="5" fill="#c4a25f"/>
          <!-- Polished Hardwood Sill -->
          <rect x="808" y="218" width="94" height="6" rx="1.5" fill="#2a1c13" stroke="#483222" stroke-width="0.8"/>
        </g>

        <!-- Antique Brass Wall Barometer & Thermometer on Mahogany Board (x: 918 to 942) -->
        <g id="wall-barometer">
          <rect x="918" y="86" width="24" height="118" rx="4" fill="#20150e" stroke="#483222" stroke-width="1.2"/>
          <rect x="921" y="89" width="18" height="112" rx="2" fill="#160e09"/>
          <!-- Top Aneroid Barometer Dial -->
          <circle cx="930" cy="106" r="8" fill="#ded4b8" stroke="#c4a25f" stroke-width="1.2"/>
          <line x1="930" y1="106" x2="934" y2="102" stroke="#8b0000" stroke-width="1" stroke-linecap="round"/>
          <circle cx="930" cy="106" r="1.5" fill="#222"/>
          <!-- Thermometer Glass Column with Celsius Scale -->
          <rect x="924" y="122" width="12" height="74" rx="2" fill="#ded4b8" stroke="#c4a25f" stroke-width="0.8"/>
          <line x1="930" y1="126" x2="930" y2="188" stroke="#b3202b" stroke-width="1.8"/>
          <circle cx="930" cy="188" r="3.5" fill="#b3202b"/>
          <!-- Degree tick lines -->
          <line x1="926" y1="135" x2="928" y2="135" stroke="#333" stroke-width="0.7"/>
          <line x1="926" y1="145" x2="928" y2="145" stroke="#333" stroke-width="0.7"/>
          <line x1="926" y1="155" x2="928" y2="155" stroke="#333" stroke-width="0.7"/>
          <line x1="926" y1="165" x2="928" y2="165" stroke="#333" stroke-width="0.7"/>
          <line x1="926" y1="175" x2="928" y2="175" stroke="#333" stroke-width="0.7"/>
        </g>

        <!-- Framed Founder Portrait in Gilded Antique Frame (x: 948 to 972) -->
        <rect x="948" y="105" width="22" height="32" rx="2" fill="#18110b" stroke="#c4a25f" stroke-width="1.2"/>
        <rect x="951" y="108" width="16" height="26" fill="#0d0906"/>
        <circle cx="959" cy="118" r="5" fill="#5c4530"/>
        <path d="M953 132 Q959 125 965 132" fill="#3a2b1e"/>

        <!-- MUSEUM-GRADE 3D ANTIQUE WORLD GLOBE (x: 840 to 892, y: 228 to 345) -->
        <g id="antique-3d-globe">
          <!-- Floor Contact Shadow -->
          <ellipse cx="866" cy="340" rx="26" ry="7" fill="#000" opacity=".6"/>
          <ellipse cx="866" cy="339" rx="18" ry="4" fill="#000" opacity=".4"/>
          <!-- Tripod Cabriole Legs with Polished Brass Claw Feet -->
          <path d="M866 324 Q852 334 844 340" fill="none" stroke="#23140b" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="843" cy="340" r="2.5" fill="#c4a25f"/>
          <path d="M866 324 Q880 334 888 340" fill="none" stroke="#23140b" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="889" cy="340" r="2.5" fill="#c4a25f"/>
          <path d="M866 324 L866 341" stroke="#1d1009" stroke-width="4" stroke-linecap="round"/>
          <circle cx="866" cy="341" r="2.5" fill="#c4a25f"/>
          <!-- Central Turned Baluster Pedestal -->
          <rect x="862" y="295" width="8" height="30" rx="2" fill="#2c1a0e" stroke="#442a17" stroke-width="1"/>
          <ellipse cx="866" cy="322" rx="7" ry="2.5" fill="#3d2414" stroke="#c4a25f" stroke-width=".8"/>
          <ellipse cx="866" cy="308" rx="6" ry="2" fill="#3d2414"/>
          <ellipse cx="866" cy="296" rx="8" ry="3" fill="#c4a25f" stroke="#ebdcb9" stroke-width=".8"/>
          
          <!-- Brass Meridian Fork and Full Calibrated 360 Ring (Tilted at 23.5 deg) -->
          <g transform="rotate(-23.5 866 258)">
            <!-- Outer Brass Gimbal Ring -->
            <circle cx="866" cy="258" r="27" fill="none" stroke="#825d20" stroke-width="3.2"/>
            <circle cx="866" cy="258" r="27" fill="none" stroke="#e5c578" stroke-width="1.8"/>
            <circle cx="866" cy="258" r="28" fill="none" stroke="#5a3f12" stroke-width="0.7"/>
            <!-- Polar Axis Spindle Pin -->
            <line x1="866" y1="227" x2="866" y2="289" stroke="#ebdcb9" stroke-width="2.5"/>
            <circle cx="866" cy="227" r="3" fill="#c4a25f" stroke="#ffe9a0" stroke-width="0.8"/>
            <circle cx="866" cy="289" r="3" fill="#c4a25f" stroke="#ffe9a0" stroke-width="0.8"/>
            
            <!-- 3D Spherical Globe Ball with Radius 22 -->
            <clipPath id="globe-clip">
              <circle cx="866" cy="258" r="22"/>
            </clipPath>
            <g clip-path="url(#globe-clip)">
              <!-- Ocean 3D Spherical Radial Gradient -->
              <circle cx="866" cy="258" r="22" fill="url(#globe-ocean)"/>
              <!-- Longitude Meridians -->
              <ellipse cx="866" cy="258" rx="8" ry="22" fill="none" stroke="#d4b472" stroke-width="0.6" opacity=".5"/>
              <ellipse cx="866" cy="258" rx="16" ry="22" fill="none" stroke="#d4b472" stroke-width="0.6" opacity=".5"/>
              <line x1="866" y1="236" x2="866" y2="280" stroke="#d4b472" stroke-width="0.8" opacity=".6"/>
              <!-- Latitude Parallels -->
              <line x1="844" y1="258" x2="888" y2="258" stroke="#ebdcb9" stroke-width="0.9" opacity=".7"/> <!-- Equator -->
              <ellipse cx="866" cy="249" rx="19.5" ry="4" fill="none" stroke="#d4b472" stroke-width="0.6" stroke-dasharray="2 2" opacity=".6"/> <!-- Tropic North -->
              <ellipse cx="866" cy="267" rx="19.5" ry="4" fill="none" stroke="#d4b472" stroke-width="0.6" stroke-dasharray="2 2" opacity=".6"/> <!-- Tropic South -->
              <ellipse cx="866" cy="242" rx="14" ry="3" fill="none" stroke="#d4b472" stroke-width="0.5" opacity=".4"/>
              <ellipse cx="866" cy="274" rx="14" ry="3" fill="none" stroke="#d4b472" stroke-width="0.5" opacity=".4"/>
              
              <!-- Continents (Detailed Antique Map Inset) -->
              <!-- Eurasia & East Asia -->
              <path d="M852 245 Q860 238 870 240 Q880 244 883 250 Q878 254 870 252 Q862 254 855 248Z" fill="#889f6d" stroke="#5b7045" stroke-width="0.5"/>
              <!-- Africa -->
              <path d="M850 254 Q858 253 862 257 Q863 268 858 273 Q852 268 850 258Z" fill="#cbb382" stroke="#8c784f" stroke-width="0.5"/>
              <!-- Nusantara / Indonesia Archipelagos -->
              <circle cx="873" cy="258" r="1.3" fill="#d4b472"/> <!-- Sumatra -->
              <ellipse cx="876" cy="260" rx="2" ry="0.8" fill="#d4b472"/> <!-- Java -->
              <circle cx="877" cy="257" r="1.5" fill="#d4b472"/> <!-- Borneo -->
              <path d="M881 257 L883 259 L881 261" fill="none" stroke="#d4b472" stroke-width="0.8"/> <!-- Sulawesi -->
              <circle cx="885" cy="259" r="1.2" fill="#d4b472"/> <!-- Papua -->
              <!-- Australia -->
              <path d="M876 268 Q884 266 886 273 Q880 276 875 272Z" fill="#a48d68" stroke="#68553d" stroke-width="0.5"/>
              
              <!-- Spherical 3D Shading Overlay -->
              <circle cx="866" cy="258" r="22" fill="url(#globe-shade)"/>
              <!-- Specular Curved Gloss Highlight -->
              <ellipse cx="859" cy="249" rx="7" ry="4" transform="rotate(-30 859 249)" fill="#ffffff" opacity=".45"/>
              <circle cx="857" cy="248" r="2.2" fill="#ffffff" opacity=".7"/>
            </g>
            <!-- Meridian Calibrations (tiny tick marks on the brass ring) -->
            <circle cx="866" cy="258" r="25.5" fill="none" stroke="#483212" stroke-width="0.4" stroke-dasharray="1 3"/>
          </g>
        </g>
      </g>
    `;

    return sh + `
      <!-- Vitrin Naskah Kuno -->
      <g id="vitrin-group">
        <ellipse cx="400" cy="308" rx="118" ry="14" fill="#000" opacity=".6"/>
        <rect x="290" y="246" width="220" height="60" rx="3" fill="#281a13" stroke="#4a3122" stroke-width="1.5"/>
        <rect x="296" y="252" width="208" height="48" fill="#1d130e"/>
        <rect x="350" y="268" width="100" height="18" rx="2" fill="#c4a25f" stroke="#e9d39b" stroke-width=".8"/>
        <text x="400" y="280" font-size="7.5" font-family="JetBrains Mono" fill="#1d130e" font-weight="700" text-anchor="middle">HERBARIUM ARKANA</text>
        <polygon points="310,246 490,246 502,212 298,212" fill="#30152b" stroke="#52244a" stroke-width="1"/>
        <polygon points="334,242 466,242 478,216 346,216" fill="#ded4b8" stroke="#8a7956" stroke-width=".8"/>
        <line x1="352" y1="222" x2="456" y2="222" stroke="#68573d" stroke-width="1"/>
        <line x1="350" y1="228" x2="460" y2="228" stroke="#68573d" stroke-width="1"/>
        <line x1="348" y1="234" x2="440" y2="234" stroke="#68573d" stroke-width="1"/>
        <path d="M434 232 Q442 220 454 224 Q462 235 448 240 Q436 242 434 232Z" fill="#381b11" stroke="#220e07"/>
        <circle cx="446" cy="232" r="5" fill="#180a05"/>
        <rect x="290" y="160" width="220" height="88" fill="url(#gl)" stroke="#c4a25f" stroke-width="1.5"/>
        <line x1="305" y1="240" x2="365" y2="165" stroke="#fff" stroke-width="2.5" opacity=".25"/>
        <line x1="325" y1="242" x2="375" y2="178" stroke="#fff" stroke-width="1" opacity=".2"/>
        <circle cx="400" cy="164" r="3.5" fill="#c4a25f"/>
      </g>

      <!-- Meja Kerja Pustakawan (Bu Laras) -->
      <g id="desk-group">
        <ellipse cx="132" cy="336" rx="100" ry="10" fill="#000" opacity=".5"/>
        <rect x="36" y="260" width="14" height="74" fill="#241810" stroke="#3d281a"/>
        <rect x="212" y="260" width="14" height="74" fill="#241810" stroke="#3d281a"/>
        <rect x="46" y="262" width="170" height="38" fill="#1f140e" stroke="#3a2517"/>
        <rect x="140" y="266" width="68" height="14" fill="#281a13" stroke="#483222"/>
        <circle cx="174" cy="273" r="2" fill="#c4a25f"/>
        <rect x="140" y="282" width="68" height="14" fill="#281a13" stroke="#483222"/>
        <circle cx="174" cy="289" r="2" fill="#c4a25f"/>
        <rect x="28" y="248" width="210" height="14" rx="2" fill="#3a2618" stroke="#5a3d28" stroke-width="1.2"/>
        <path d="M56 248 L56 232 Q56 222 68 222 L86 222" fill="none" stroke="#c4a25f" stroke-width="3"/>
        <rect x="50" y="246" width="14" height="3" fill="#c4a25f"/>
        <rect x="74" y="217" width="28" height="11" rx="4" fill="#1b6348" stroke="#258a64" stroke-width="1"/>
        <polygon points="76,228 116,228 140,248 52,248" fill="#ffe9a0" opacity=".18"/>
        <rect x="110" y="240" width="34" height="8" rx="1" fill="#cbb382" stroke="#8c784f"/>
        <rect x="108" y="235" width="36" height="6" rx="1" fill="#8f2c3f" stroke="#5c1c29"/>
        <ellipse cx="165" cy="246" rx="9" ry="3" fill="#eee" stroke="#ccc"/>
        <ellipse cx="165" cy="244" rx="6" ry="2" fill="#6a3a18"/>
      </g>

      <!-- RFID Card Reader on Wall (centered in pillar x:676-772, center=724) -->
      <g id="card-reader">
        <rect x="696" y="136" width="56" height="102" rx="4" fill="#182030" stroke="#334460" stroke-width="1.5"/>
        <rect x="704" y="146" width="40" height="24" rx="2" fill="#080c14" stroke="#24334a"/>
        <rect x="708" y="152" width="22" height="3" fill="#52b8ac"/>
        <rect x="708" y="158" width="32" height="3" fill="#52b8ac" opacity=".6"/>
        <circle cx="712" cy="182" r="2.5" fill="#384964"/>
        <circle cx="724" cy="182" r="2.5" fill="#384964"/>
        <circle cx="736" cy="182" r="2.5" fill="#384964"/>
        <circle cx="712" cy="192" r="2.5" fill="#384964"/>
        <circle cx="724" cy="192" r="2.5" fill="#384964"/>
        <circle cx="736" cy="192" r="2.5" fill="#384964"/>
        <path d="M718 212 A8 8 0 0 1 730 212 M715 215 A12 12 0 0 1 733 215" fill="none" stroke="#52b8ac" stroke-width="1.2"/>
        <circle cx="724" cy="225" r="3.5" fill="#00e5a3"/>
      </g>

      <!-- Modern Pedal Trash Can with Closed Lid -->
      <g id="trash-bin">
        <ellipse cx="675" cy="406" rx="30" ry="6" fill="#000" opacity=".4"/>
        <path d="M644 336 L649 404 L701 404 L706 336Z" fill="#222b38" stroke="#3e4f66" stroke-width="1.5"/>
        <!-- Stainless vertical sheen reflection -->
        <path d="M654 336 L657 404 L668 404 L664 336Z" fill="#323f52" opacity=".6"/>
        <path d="M686 336 L688 404 L693 404 L691 336Z" fill="#323f52" opacity=".4"/>
        <!-- Foot pedal -->
        <rect x="668" y="401" width="14" height="4" rx="1.5" fill="#c4a25f" stroke="#8a703d" stroke-width=".7"/>
        <!-- Closed Lid with subtle domed curve and handle -->
        <ellipse cx="675" cy="336" rx="33" ry="8" fill="#2b3747" stroke="#546b8a" stroke-width="1.5"/>
        <path d="M642 336 Q675 321 708 336" fill="#38475c" stroke="#6b84a6" stroke-width="1.2"/>
        <ellipse cx="675" cy="333" rx="20" ry="4" fill="#44556e" opacity=".5"/>
        <rect x="666" y="323" width="18" height="4" rx="2" fill="#c4a25f" stroke="#8a703d" stroke-width=".8"/>
      </g>
    ` + person(580, 330, 'laras');
  }

  if (name === 'lab') {
    let s = `
      <!-- Architectural Pilasters / Columns -->
      <rect x="-180" y="0" width="16" height="294" fill="#141c28" stroke="#222f42" stroke-width="1"/>
      <rect x="0" y="0" width="14" height="294" fill="#141c28" stroke="#222f42" stroke-width="1"/>
      <rect x="772" y="0" width="14" height="294" fill="#141c28" stroke="#222f42" stroke-width="1"/>
      <rect x="970" y="0" width="16" height="294" fill="#141c28" stroke="#222f42" stroke-width="1"/>

      <!-- Periodic Table Poster (x: 38 to 212) -->
      <g id="periodic-poster">
        <rect x="38" y="38" width="174" height="169" rx="3" fill="#1b2436" stroke="#c4a25f" stroke-width="1.5"/>
        <rect x="42" y="42" width="166" height="161" fill="#101726"/>
        <rect x="42" y="42" width="166" height="20" fill="#182338"/>
        <text x="125" y="56" font-size="8" font-family="Outfit" font-weight="700" fill="#d8b268" text-anchor="middle" letter-spacing=".08em">TABEL PERIODIK UNSUR</text>
    `;
    const elemGrid = [
      ['H', '1', '#e06666'], ['He', '2', '#b4a7d6'],
      ['Li', '3', '#e06666'], ['Be', '4', '#f6b26b'], ['B', '5', '#93c47d'], ['C', '6', '#93c47d'], ['N', '7', '#93c47d'], ['O', '8', '#93c47d'], ['F', '9', '#76a5af'], ['Ne', '10', '#b4a7d6'],
      ['Na', '11', '#e06666', true], ['Mg', '12', '#f6b26b'], ['Al', '13', '#93c47d'], ['Si', '14', '#93c47d'], ['P', '15', '#93c47d'], ['S', '16', '#76a5af', true], ['Cl', '17', '#76a5af', true], ['Ar', '18', '#b4a7d6'],
      ['K', '19', '#e06666'], ['Ca', '20', '#f6b26b'], ['Fe', '26', '#ffd966'], ['Cu', '29', '#ffd966'], ['Zn', '30', '#ffd966'], ['Br', '35', '#76a5af'], ['Ag', '47', '#ffd966'], ['Ba', '56', '#f6b26b'],
      ['Pb', '82', '#ffd966', true], ['Bi', '83', '#93c47d']
    ];
    let row = 0, col = 0;
    elemGrid.forEach((el) => {
      const ex = 48 + col * 19;
      const ey = 68 + row * 23;
      s += `
        <rect x="${ex}" y="${ey}" width="16" height="20" rx="1.5" fill="${el[2]}" opacity="${el[3] ? '1' : '.65'}" stroke="${el[3] ? '#ffd700' : 'none'}" stroke-width="${el[3] ? '1.5' : '0'}"/>
        <text x="${ex + 8}" y="${ey + 11}" font-size="7" font-weight="700" font-family="JetBrains Mono" fill="#111" text-anchor="middle">${el[0]}</text>
        <text x="${ex + 8}" y="${ey + 17}" font-size="5" font-family="JetBrains Mono" fill="#222" text-anchor="middle">${el[1]}</text>
      `;
      col++;
      if (col >= 8) { col = 0; row++; }
    });
    s += `</g>`;

    // Reagent Shelf & 8 Apothecary Bottles (x: 248 to 502)
    s += `
      <g id="reagent-shelf">
        <rect x="248" y="96" width="254" height="10" rx="2" fill="#281a13" stroke="#4a3122" stroke-width="1.2"/>
        <polygon points="252,106 258,118 266,106" fill="#3a271c"/>
        <polygon points="494,106 488,118 480,106" fill="#3a271c"/>
    `;
    for (let i = 0; i < 8; i++) {
      const bx = 260 + i * 30;
      const col = ['#88c0d0', '#d08770', '#ebcb8b', '#a3be8c', '#b48ead', '#88c0d0', '#bf616a', '#5e81ac'][i];
      s += `
        <rect x="${bx + 4}" y="54" width="10" height="7" rx="1.5" fill="#c4a25f" stroke="#8a703d" stroke-width=".6"/>
        <rect x="${bx}" y="61" width="18" height="35" rx="3" fill="#172230" stroke="#3b4d66" stroke-width=".8"/>
        <rect x="${bx + 2}" y="70" width="14" height="24" rx="2" fill="${col}" opacity=".65"/>
        <rect x="${bx + 2}" y="73" width="14" height="12" fill="#fff" opacity=".9"/>
        <line x1="${bx + 4}" y1="78" x2="${bx + 12}" y2="78" stroke="#111" stroke-width=".8"/>
      `;
    }
    s += `</g>`;

    // Chemical Safety Cabinet (Lemari B3) (x: 597 to 773)
    s += `
      <g id="cabinet-b3">
        <rect x="597" y="77" width="176" height="251" rx="4" fill="#131c2a" stroke="#2c3e58" stroke-width="2"/>
        <rect x="602" y="82" width="166" height="241" fill="#0d1420"/>
        <line x1="685" y1="82" x2="685" y2="323" stroke="#25354c" stroke-width="2"/>
        <rect x="618" y="94" width="134" height="18" fill="#d9534f" rx="2"/>
        <text x="685" y="106" font-size="8" font-family="JetBrains Mono" font-weight="700" fill="#fff" text-anchor="middle" letter-spacing=".08em">⚠ BAHAN B3 BERBAHAYA</text>
        <g transform="translate(685, 150)">
          <polygon points="0,-16 16,0 0,16 -16,0" fill="#222" stroke="#555"/>
          <polygon points="0,-16 16,0 0,0 -16,0" fill="#d9534f"/>
          <polygon points="-16,0 0,0 0,16 -16,0" fill="#f0ad4e"/>
          <polygon points="0,0 16,0 0,16 0,0" fill="#5bc0de"/>
        </g>
        <rect x="668" y="196" width="34" height="28" rx="4" fill="#c4a25f" stroke="#ebdcb9" stroke-width="1.2"/>
        <path d="M674 196 V186 A11 11 0 0 1 696 186 V196" fill="none" stroke="#d8d8d8" stroke-width="3"/>
        <circle cx="685" cy="208" r="4" fill="#222"/>
        <rect x="656" y="238" width="58" height="24" rx="3" fill="#1b2535" stroke="#334662"/>
        <text x="685" y="254" font-size="8" font-family="JetBrains Mono" fill="#52b8ac" font-weight="700" text-anchor="middle">KODE?</text>
      </g>
    `;

    // Lab Analysis Workbench with Titration Stand & Flask (x: 230 to 560)
    s += `
      <g id="lab-workbench">
        <polygon points="220,350 580,350 560,330 240,330" fill="#090f19" opacity=".7"/>
        <rect x="235" y="285" width="320" height="50" fill="#182333" stroke="#2c3e58" stroke-width="1.5"/>
        <rect x="230" y="280" width="330" height="8" rx="2" fill="#2b3b50" stroke="#486080" stroke-width="1"/>
        <rect x="270" y="278" width="40" height="6" rx="1.5" fill="#1c2430" stroke="#3e4e66"/>
        <line x1="290" y1="280" x2="290" y2="180" stroke="#c0c8d4" stroke-width="3"/>
        <line x1="290" y1="210" x2="310" y2="210" stroke="#8a99ad" stroke-width="2.5"/>
        <rect x="308" y="170" width="6" height="74" fill="#aee6f5" opacity=".7" stroke="#68b4c8" stroke-width=".8"/>
        <line x1="308" y1="185" x2="311" y2="185" stroke="#222" stroke-width=".8"/>
        <line x1="308" y1="195" x2="312" y2="195" stroke="#222" stroke-width=".8"/>
        <line x1="308" y1="205" x2="311" y2="205" stroke="#222" stroke-width=".8"/>
        <line x1="308" y1="215" x2="313" y2="215" stroke="#b3202b" stroke-width="1"/>
        <circle cx="311" cy="245" r="2" fill="#c4a25f"/>
        <circle cx="311" cy="254" r="1.5" fill="#f09ca8"/>
        <polygon points="296,280 326,280 318,258 304,258" fill="#d9edf7" opacity=".7" stroke="#90c8e0" stroke-width="1"/>
        <polygon points="298,279 324,279 320,268 302,268" fill="#f2a2af" opacity=".8"/>
        <rect x="360" y="265" width="68" height="16" rx="2" fill="#5c432d" stroke="#3d2a19"/>
        <rect x="366" y="244" width="8" height="24" rx="4" fill="#aee6f5" opacity=".8" stroke="#68b4c8"/>
        <rect x="367" y="255" width="6" height="12" rx="3" fill="#2d6ea8"/>
        <rect x="380" y="244" width="8" height="24" rx="4" fill="#aee6f5" opacity=".8" stroke="#68b4c8"/>
        <rect x="381" y="257" width="6" height="10" rx="3" fill="#e8c848"/>
        <rect x="394" y="244" width="8" height="24" rx="4" fill="#aee6f5" opacity=".8" stroke="#68b4c8"/>
        <rect x="395" y="259" width="6" height="8" rx="3" fill="#f4f4f4"/>
        <rect x="408" y="244" width="8" height="24" rx="4" fill="#aee6f5" opacity=".8" stroke="#68b4c8"/>
        <rect x="409" y="254" width="6" height="13" rx="3" fill="#a83232"/>
        <path d="M450 280 L466 280 L464 256 L452 256Z" fill="#b0dce8" opacity=".7" stroke="#70b4c8"/>
        <path d="M458 256 L458 244 Q468 242 472 248" fill="none" stroke="#70b4c8" stroke-width="2"/>
      </g>
    `;

    return s + `
      <!-- FAR-LEFT WING: Safety Emergency Shower & Eye Wash Station (x: -160 to -60) -->
      <g id="lab-left-wing">
        <rect x="-140" y="30" width="8" height="230" fill="#7f8c8d" stroke="#546263"/>
        <line x1="-140" y1="40" x2="-100" y2="40" stroke="#7f8c8d" stroke-width="8" stroke-linecap="round"/>
        <polygon points="-112,44 -88,44 -80,56 -120,56" fill="#27ae60" stroke="#1e8449"/>
        <line x1="-100" y1="56" x2="-100" y2="135" stroke="#f1c40f" stroke-width="2"/>
        <polygon points="-100,135 -108,150 -92,150" fill="none" stroke="#f1c40f" stroke-width="3"/>
        <ellipse cx="-100" cy="336" rx="22" ry="5" fill="#000" opacity=".5"/>
        <rect x="-104" y="235" width="8" height="100" fill="#95a5a6" stroke="#546263"/>
        <ellipse cx="-100" cy="235" rx="24" ry="9" fill="#bdc3c7" stroke="#7f8c8d" stroke-width="1.5"/>
        <ellipse cx="-100" cy="234" rx="18" ry="6" fill="#7f8c8d"/>
        <circle cx="-107" cy="232" r="3" fill="#27ae60"/>
        <circle cx="-93" cy="232" r="3" fill="#27ae60"/>
        <rect x="-120" y="70" width="40" height="40" rx="3" fill="#27ae60" stroke="#1e8449"/>
        <rect x="-104" y="76" width="8" height="28" fill="#fff" rx="1"/>
        <rect x="-114" y="86" width="28" height="8" fill="#fff" rx="1"/>
        <rect x="-70" y="275" width="24" height="60" rx="4" fill="#d35400" stroke="#a04000"/>
        <rect x="-65" y="265" width="14" height="12" fill="#333" rx="2"/>
        <rect x="-67" y="295" width="18" height="18" rx="1" fill="#f1c40f"/>
        <text x="-58" y="307" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#111" text-anchor="middle">☠</text>
      </g>

      <!-- FAR-RIGHT WING: Fume Hood & Fire Safety Station (x: 812 to 965) -->
      <g id="lab-right-wing">
        <g id="fume-hood">
          <rect x="815" y="45" width="95" height="285" rx="3" fill="#1b2433" stroke="#2e3f57" stroke-width="1.5"/>
          <rect x="822" y="52" width="81" height="45" fill="#111824"/>
          <rect x="836" y="15" width="53" height="30" fill="#2a384c" stroke="#3b4d66"/>
          <line x1="846" y1="65" x2="878" y2="65" stroke="#486080" stroke-width="1.5"/>
          <line x1="846" y1="73" x2="878" y2="73" stroke="#486080" stroke-width="1.5"/>
          <line x1="846" y1="81" x2="878" y2="81" stroke="#486080" stroke-width="1.5"/>
          <rect x="822" y="105" width="81" height="130" fill="url(#gl)" stroke="#527094" stroke-width="1"/>
          <line x1="822" y1="180" x2="903" y2="180" stroke="#7090b8" stroke-width="2"/>
          <rect x="856" y="177" width="14" height="6" rx="1" fill="#c4a25f"/>
          <polygon points="850,225 866,225 862,205 854,205" fill="#e74c3c" opacity=".8"/>
          <polygon points="870,225 886,225 882,210 874,210" fill="#f1c40f" opacity=".8"/>
          <rect x="820" y="240" width="85" height="85" fill="#161e2a" stroke="#28374d"/>
        </g>
        <g id="fire-station">
          <ellipse cx="937" cy="336" rx="16" ry="4" fill="#000" opacity=".5"/>
          <rect x="930" y="170" width="14" height="65" rx="5" fill="#c0392b" stroke="#962d22"/>
          <rect x="933" y="160" width="8" height="12" fill="#222" rx="2"/>
          <line x1="937" y1="158" x2="945" y2="150" stroke="#7f8c8d" stroke-width="3" stroke-linecap="round"/>
          <circle cx="937" cy="180" r="3.5" fill="#f1c40f"/>
          <text x="937" y="210" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff" text-anchor="middle">APAR</text>
          <rect x="924" y="105" width="26" height="32" rx="2" fill="#ecf0f1" stroke="#bdc3c7"/>
          <rect x="934" y="112" width="6" height="18" fill="#e74c3c" rx="1"/>
          <rect x="928" y="118" width="18" height="6" fill="#e74c3c" rx="1"/>
        </g>
      </g>
    ` + person(160, 335, 'dimas');
  }

  if (name === 'store') {
    return `
      <!-- Architectural Pilasters / Columns -->
      <rect x="-180" y="0" width="16" height="294" fill="#181414" stroke="#2c2222" stroke-width="1"/>
      <rect x="0" y="0" width="14" height="294" fill="#181414" stroke="#2c2222" stroke-width="1"/>
      <rect x="772" y="0" width="14" height="294" fill="#181414" stroke="#2c2222" stroke-width="1"/>
      <rect x="970" y="0" width="16" height="294" fill="#181414" stroke="#2c2222" stroke-width="1"/>

      <!-- Wall guidelines across the panorama -->
      <line x1="-350" y1="120" x2="1450" y2="120" stroke="#25211f" stroke-width="1.5" stroke-dasharray="120 4"/>
      <line x1="-350" y1="210" x2="1450" y2="210" stroke="#25211f" stroke-width="1.5" stroke-dasharray="140 4"/>

      <!-- FAR-LEFT WING: Industrial Janitor Tall Locker & Pegboard (x: -160 to -60) -->
      <g id="store-left-wing">
        <rect x="-160" y="55" width="70" height="275" rx="3" fill="#1c2430" stroke="#2d3a4d" stroke-width="1.5"/>
        <line x1="-125" y1="55" x2="-125" y2="330" stroke="#2d3a4d" stroke-width="1.5"/>
        <line x1="-152" y1="75" x2="-132" y2="75" stroke="#0e131a" stroke-width="2"/>
        <line x1="-152" y1="83" x2="-132" y2="83" stroke="#0e131a" stroke-width="2"/>
        <line x1="-152" y1="91" x2="-132" y2="91" stroke="#0e131a" stroke-width="2"/>
        <line x1="-118" y1="75" x2="-98" y2="75" stroke="#0e131a" stroke-width="2"/>
        <line x1="-118" y1="83" x2="-98" y2="83" stroke="#0e131a" stroke-width="2"/>
        <line x1="-118" y1="91" x2="-98" y2="91" stroke="#0e131a" stroke-width="2"/>
        <rect x="-132" y="170" width="5" height="16" rx="1.5" fill="#c4a25f"/>
        <rect x="-123" y="170" width="5" height="16" rx="1.5" fill="#c4a25f"/>
        <text x="-125" y="125" font-size="7" font-family="JetBrains Mono" fill="#52b8ac" font-weight="700" text-anchor="middle">#02</text>
        <rect x="-80" y="90" width="34" height="120" rx="2" fill="#2d2218" stroke="#483726"/>
        <circle cx="-63" cy="110" r="3.5" fill="#c4a25f"/>
        <line x1="-63" y1="113" x2="-63" y2="128" stroke="#c4a25f" stroke-width="1.5"/>
        <polygon points="-72,200 -54,200 -60,175 -66,175" fill="#e67e22" stroke="#d35400"/>
        <rect x="-74" y="200" width="22" height="4" fill="#e67e22"/>
      </g>

      <!-- FAR-RIGHT WING: Commercial Slop Sink & Supply Wire Shelving (x: 815 to 965) -->
      <g id="store-right-wing">
        <g id="slop-sink">
          <rect x="815" y="210" width="68" height="120" rx="3" fill="#243142" stroke="#3d4f66" stroke-width="1.5"/>
          <rect x="820" y="215" width="58" height="50" rx="2" fill="#182230" stroke="#2c3b4e"/>
          <rect x="815" y="170" width="68" height="40" fill="#1c2635" stroke="#2c3b4e"/>
          <path d="M849 195 V165 Q849 155 859 155 Q869 155 869 168 V178" fill="none" stroke="#bdc3c7" stroke-width="3"/>
          <rect x="844" y="195" width="10" height="6" fill="#c4a25f" rx="1"/>
          <ellipse cx="849" cy="285" rx="16" ry="12" fill="none" stroke="#27ae60" stroke-width="4"/>
          <ellipse cx="849" cy="288" rx="14" ry="10" fill="none" stroke="#1e8449" stroke-width="3"/>
        </g>
        <g id="wire-shelving">
          <rect x="898" y="60" width="65" height="270" rx="2" fill="none" stroke="#546e7a" stroke-width="2"/>
          <line x1="898" y1="125" x2="963" y2="125" stroke="#546e7a" stroke-width="1.5"/>
          <line x1="898" y1="190" x2="963" y2="190" stroke="#546e7a" stroke-width="1.5"/>
          <line x1="898" y1="255" x2="963" y2="255" stroke="#546e7a" stroke-width="1.5"/>
          <rect x="904" y="90" width="16" height="34" rx="2" fill="#ecf0f1" stroke="#bdc3c7"/>
          <rect x="908" y="84" width="8" height="8" rx="1" fill="#3498db"/>
          <rect x="926" y="90" width="16" height="34" rx="2" fill="#ecf0f1" stroke="#bdc3c7"/>
          <rect x="930" y="84" width="8" height="8" rx="1" fill="#e74c3c"/>
          <rect x="906" y="168" width="22" height="20" rx="1" fill="#f1c40f" stroke="#f39c12"/>
          <rect x="934" y="162" width="24" height="26" rx="2" fill="#8e44ad" stroke="#6c3483"/>
          <rect x="904" y="215" width="54" height="38" rx="2" fill="#795548" stroke="#5d4037"/>
          <text x="931" y="237" font-size="6" font-family="JetBrains Mono" fill="#d7ccc8" text-anchor="middle">REFILL</text>
        </g>
      </g>

      <!-- Papan Catatan Piket (Clipboard on Wall) -->
      <g id="cleaning-clipboard">
        <rect x="58" y="78" width="174" height="129" rx="4" fill="#3a2a1c" stroke="#5a422e" stroke-width="1.5"/>
        <rect x="70" y="90" width="150" height="108" fill="#f4ede0" stroke="#d5c8b2"/>
        <rect x="110" y="72" width="70" height="16" rx="3" fill="#c4a25f" stroke="#ebdcb9" stroke-width="1"/>
        <circle cx="145" cy="80" r="3" fill="#222"/>
        <text x="145" y="106" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="#222" text-anchor="middle">JADWAL PIKET KEBERSIHAN</text>
        <line x1="80" y1="114" x2="210" y2="114" stroke="#8a7966" stroke-width="1"/>
        <rect x="82" y="122" width="6" height="6" fill="#52b8ac"/>
        <text x="96" y="128" font-size="7" font-family="JetBrains Mono" fill="#333">17.10 - Lantai Perpustakaan</text>
        <rect x="82" y="136" width="6" height="6" fill="#52b8ac"/>
        <text x="96" y="142" font-size="7" font-family="JetBrains Mono" fill="#333">18.30 - Koridor &amp; Kaca Lab</text>
        <rect x="82" y="150" width="6" height="6" fill="#52b8ac"/>
        <text x="96" y="156" font-size="7" font-family="JetBrains Mono" fill="#333">19.15 - Selesai &amp; Mengunci</text>
        <rect x="156" y="164" width="52" height="18" rx="2" fill="none" stroke="#b3202b" stroke-width="1.5"/>
        <text x="182" y="176" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#b3202b" text-anchor="middle">PARAF PETUGAS</text>
      </g>

      <!-- Industrial Janitor Trolley & Mop -->
      <g id="janitor-cart">
        <ellipse cx="625" cy="342" rx="95" ry="12" fill="#000" opacity=".55"/>
        <rect x="518" y="240" width="212" height="88" rx="4" fill="#232d3b" stroke="#3d4d62" stroke-width="2"/>
        <path d="M532 240 L532 170 Q532 165 544 165 L560 165" fill="none" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>
        <rect x="550" y="235" width="64" height="60" rx="4" fill="#f1c40f" stroke="#c99700" stroke-width="1.5"/>
        <rect x="585" y="215" width="35" height="30" rx="3" fill="#2c3e50" stroke="#1a252f"/>
        <line x1="610" y1="215" x2="630" y2="185" stroke="#7f8c8d" stroke-width="4" stroke-linecap="round"/>
        <polygon points="582,254 594,274 570,274" fill="#222"/>
        <text x="582" y="271" font-size="7" font-family="JetBrains Mono" font-weight="700" fill="#f1c40f" text-anchor="middle">!</text>
        <line x1="575" y1="240" x2="550" y2="140" stroke="#c0ca33" stroke-width="5" stroke-linecap="round"/>
        <path d="M542 168 Q538 185 544 195 Q548 185 546 168Z" fill="#ffeb3b" stroke="#fbc02d"/>
        <rect x="635" y="240" width="34" height="55" rx="4" fill="#27ae60" stroke="#1e8449" stroke-width="1.2"/>
        <rect x="642" y="230" width="20" height="12" rx="2" fill="#1e8449"/>
        <rect x="637" y="254" width="30" height="22" fill="#fff" rx="1"/>
        <text x="652" y="265" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="#c0392b" text-anchor="middle">HCl</text>
        <text x="652" y="272" font-size="5" font-family="JetBrains Mono" fill="#333" text-anchor="middle">ASAM PEKAT</text>
        <rect x="680" y="250" width="18" height="38" rx="2" fill="#3498db" stroke="#2980b9"/>
        <rect x="682" y="242" width="12" height="10" fill="#2c3e50"/>
        <line x1="692" y1="246" x2="702" y2="246" stroke="#2c3e50" stroke-width="2"/>
        <circle cx="546" cy="336" r="14" fill="#1b2430" stroke="#34495e" stroke-width="2"/>
        <circle cx="546" cy="336" r="5" fill="#95a5a6"/>
        <circle cx="706" cy="336" r="14" fill="#1b2430" stroke="#34495e" stroke-width="2"/>
        <circle cx="706" cy="336" r="5" fill="#95a5a6"/>
      </g>
    ` + person(365, 335, 'joko');
  }
  return '';
}

/* ---------- INTERACTIVE PAN & ZOOM (PINCH / DRAG / WHEEL / 2-FINGER GLIDE) ---------- */
const DEFAULT_STAGE_ZOOM = 1.12;
const MIN_STAGE_ZOOM = 1.0;
const MAX_STAGE_ZOOM = 2.5;

let stageZoom = DEFAULT_STAGE_ZOOM;
let targetZoom = DEFAULT_STAGE_ZOOM;
let stagePanX = 0;
let stagePanY = 0;
let isPanning = false;
let panStartX = 0;
let panStartY = 0;
let hasPanned = false;
let activePointers = new Map();
let initialPinchDist = 0;
let initialPinchZoom = DEFAULT_STAGE_ZOOM;
let zoomRaf = null;

let activeStretchX = 0;
let activeStretchY = 0;
let activeShiftX = 0;
let activeShiftY = 0;
let releaseSnapTimer = null;

function updateStageTransform(animate = false) {
  const svg = document.querySelector('#stage svg');
  if (!svg) return;

  svg.style.transition = animate ? 'transform 0.28s cubic-bezier(0.25, 1, 0.5, 1)' : 'none';
  svg.style.transformOrigin = 'center center';

  const scaleX = stageZoom * (1 + activeStretchX);
  const scaleY = stageZoom * (1 + activeStretchY);
  const curPanX = stagePanX + activeShiftX;
  const curPanY = stagePanY + activeShiftY;

  svg.style.transform = `translate(${curPanX}px, ${curPanY}px) scale(${scaleX}, ${scaleY})`;

  const zoomDisplay = document.querySelector('#stageZoomDisplay');
  if (zoomDisplay) zoomDisplay.textContent = Math.round(stageZoom * 100) + '%';
}

function releaseBoundaryStretch() {
  if (activeStretchX > 0 || activeStretchY > 0) {
    activeStretchX = 0;
    activeStretchY = 0;
    activeShiftX = 0;
    activeShiftY = 0;
    // Kembali normal smooth tepat 1x (tanpa pantulan berulang, tanpa kedip hitam)
    updateStageTransform(true);
    clearTimeout(releaseSnapTimer);
    releaseSnapTimer = setTimeout(() => {
      const svg = document.querySelector('#stage svg');
      if (svg) svg.style.transition = 'none';
    }, 290);
  }
}

function clampPan(rawX = stagePanX, rawY = stagePanY) {
  const container = document.querySelector('#stage-container');
  if (!container) return;
  const cw = container.clientWidth || 800;
  const ch = container.clientHeight || 450;
  const maxPanX = Math.max(0, ((stageZoom - 1) * cw) / 2);
  const maxPanY = Math.max(0, ((stageZoom - 1) * ch) / 2);

  // Kalo ditarik mentok, melar jelas terlihat (~4.8%) dan menahan di dinding
  if (rawX < -maxPanX) {
    // Mentok kanan: menahan di dinding kanan, melar dari kanan ke kiri
    const overshoot = (-maxPanX) - rawX;
    activeStretchX = Math.min(0.048, overshoot / 320);
    activeShiftX = -((cw * stageZoom * activeStretchX) / 2);
    stagePanX = -maxPanX;
  } else if (rawX > maxPanX) {
    // Mentok kiri: menahan di dinding kiri, melar dari kiri ke kanan
    const overshoot = rawX - maxPanX;
    activeStretchX = Math.min(0.048, overshoot / 320);
    activeShiftX = ((cw * stageZoom * activeStretchX) / 2);
    stagePanX = maxPanX;
  } else {
    activeStretchX = 0;
    activeShiftX = 0;
    stagePanX = rawX;
  }

  if (rawY < -maxPanY) {
    // Mentok bawah: menahan di bawah, melar dari bawah ke atas
    const overshoot = (-maxPanY) - rawY;
    activeStretchY = Math.min(0.048, overshoot / 280);
    activeShiftY = -((ch * stageZoom * activeStretchY) / 2);
    stagePanY = -maxPanY;
  } else if (rawY > maxPanY) {
    // Mentok atas: menahan di atas, melar dari atas ke bawah
    const overshoot = rawY - maxPanY;
    activeStretchY = Math.min(0.048, overshoot / 280);
    activeShiftY = ((ch * stageZoom * activeStretchY) / 2);
    stagePanY = maxPanY;
  } else {
    activeStretchY = 0;
    activeShiftY = 0;
    stagePanY = rawY;
  }
}

function smoothZoomTo(newTarget, onComplete) {
  targetZoom = Math.max(MIN_STAGE_ZOOM, Math.min(MAX_STAGE_ZOOM, newTarget));
  if (zoomRaf) return;

  function step() {
    const diff = targetZoom - stageZoom;
    if (Math.abs(diff) > 0.001) {
      stageZoom += diff * 0.18;
      clampPan();
      updateStageTransform(false);
      zoomRaf = requestAnimationFrame(step);
    } else {
      stageZoom = targetZoom;
      clampPan();
      updateStageTransform(false);
      zoomRaf = null;
      if (typeof onComplete === 'function') onComplete();
    }
  }
  zoomRaf = requestAnimationFrame(step);
}

function smoothResetStage() {
  targetZoom = DEFAULT_STAGE_ZOOM;
  let targetPanX = 0;
  let targetPanY = 0;
  if (zoomRaf) { cancelAnimationFrame(zoomRaf); zoomRaf = null; }

  function step() {
    const diffZ = targetZoom - stageZoom;
    const diffX = targetPanX - stagePanX;
    const diffY = targetPanY - stagePanY;
    if (Math.abs(diffZ) > 0.001 || Math.abs(diffX) > 0.4 || Math.abs(diffY) > 0.4) {
      stageZoom += diffZ * 0.18;
      stagePanX += diffX * 0.18;
      stagePanY += diffY * 0.18;
      clampPan();
      updateStageTransform(false);
      zoomRaf = requestAnimationFrame(step);
    } else {
      stageZoom = targetZoom;
      stagePanX = 0;
      stagePanY = 0;
      clampPan();
      updateStageTransform(false);
      zoomRaf = null;
    }
  }
  zoomRaf = requestAnimationFrame(step);
}

function resetStageZoom(animate = true) {
  smoothResetStage();
}

function setStageZoom(newZoom, animate = false) {
  smoothZoomTo(newZoom);
}

function initStageInteractions() {
  const container = document.querySelector('#stage-container');
  if (!container || container._hasInteractions) return;
  container._hasInteractions = true;

  const bIn = document.querySelector('#bStageZoomIn');
  const bOut = document.querySelector('#bStageZoomOut');
  const bReset = document.querySelector('#bStageZoomReset');

  if (bIn) bIn.onclick = (e) => { e.stopPropagation(); smoothZoomTo(targetZoom + 0.25); };
  if (bOut) bOut.onclick = (e) => { e.stopPropagation(); smoothZoomTo(targetZoom - 0.25); };
  if (bReset) bReset.onclick = (e) => { e.stopPropagation(); smoothResetStage(); };

  // Touchpad 2-finger glide (pan) & Pinch (simultaneous smooth zoom & pan)
  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    stopInertia();

    if (e.ctrlKey) {
      // Laptop trackpad pinch: simultaneous zoom + directional pan centered at cursor
      const zoomFactor = Math.exp(-e.deltaY * 0.005);
      const oldZoom = stageZoom;
      const newZoom = Math.max(MIN_STAGE_ZOOM, Math.min(MAX_STAGE_ZOOM, stageZoom * zoomFactor));

      const rect = container.getBoundingClientRect();
      const cursorX = e.clientX - (rect.left + rect.width / 2);
      const cursorY = e.clientY - (rect.top + rect.height / 2);
      const ratio = newZoom / oldZoom;

      let newPanX = cursorX - (cursorX - stagePanX) * ratio;
      let newPanY = cursorY - (cursorY - stagePanY) * ratio;

      // Geser bersamaan jika ada pergerakan horizontal/vertikal jari
      if (Math.abs(e.deltaX) > 0.05) {
        newPanX -= e.deltaX * 0.85;
      }

      stageZoom = newZoom;
      targetZoom = newZoom;
      clampPan(newPanX, newPanY);
      updateStageTransform(false);
    } else {
      // Usapan 2 jari touchpad tanpa tekan: Pan bebas ke segala arah
      const targetX = stagePanX - e.deltaX * 1.05;
      const targetY = stagePanY - e.deltaY * 1.05;

      const cw = container.clientWidth || 800;
      const ch = container.clientHeight || 450;
      const maxPanX = Math.max(0, ((stageZoom - 1) * cw) / 2);
      const maxPanY = Math.max(0, ((stageZoom - 1) * ch) / 2);

      if (targetX < -maxPanX || targetX > maxPanX) {
        
      } else {
        container._wheelOvershootX = 0;
      }

      if (targetY < -maxPanY || targetY > maxPanY) {
        
      } else {
        container._wheelOvershootY = 0;
      }

      clampPan(targetX, targetY);
      updateStageTransform(false);
    }

    clearTimeout(container._wheelSnapTimer);
    container._wheelSnapTimer = setTimeout(() => {
      releaseBoundaryStretch();
    }, 110);
  }, { passive: false });

  // Direct Touch Events (for Touchscreen laptop / mobile) -> 100% simultaneous 2-finger pan & zoom
  let touchStartDist = 0;
  let touchStartZoom = 1;
  let touchLastMidX = 0;
  let touchLastMidY = 0;
  let isMultiTouch = false;

  container.addEventListener('touchstart', (e) => {
    stopInertia();
    if (e.touches.length >= 2) {
      e.preventDefault();
      isMultiTouch = true;
      hasPanned = true;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      touchStartDist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
      touchStartZoom = stageZoom;
      touchLastMidX = (t1.clientX + t2.clientX) / 2;
      touchLastMidY = (t1.clientY + t2.clientY) / 2;
    }
  }, { passive: false });

  container.addEventListener('touchmove', (e) => {
    if (e.touches.length >= 2 && isMultiTouch) {
      e.preventDefault();
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const curDist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
      const curMidX = (t1.clientX + t2.clientX) / 2;
      const curMidY = (t1.clientY + t2.clientY) / 2;

      // 1. Zoom dari jarak kedua jari
      if (touchStartDist > 0) {
        const newZoom = Math.max(MIN_STAGE_ZOOM, Math.min(MAX_STAGE_ZOOM, touchStartZoom * (curDist / touchStartDist)));
        stageZoom = newZoom;
        targetZoom = newZoom;
      }

      // 2. Geser (pan) bersamaan dari perpindahan titik tengah kedua jari
      const deltaMidX = curMidX - touchLastMidX;
      const deltaMidY = curMidY - touchLastMidY;
      touchLastMidX = curMidX;
      touchLastMidY = curMidY;

      clampPan(stagePanX + deltaMidX, stagePanY + deltaMidY);
      updateStageTransform(false);
    }
  }, { passive: false });

  const onTouchEnd = (e) => {
    if (e.touches.length < 2) {
      isMultiTouch = false;
      touchStartDist = 0;
    }
    if (e.touches.length === 0) {
      releaseBoundaryStretch();
    }
  };
  container.addEventListener('touchend', onTouchEnd);
  container.addEventListener('touchcancel', onTouchEnd);

  // Pointer events (multi-touch & drag) with momentum inertia
  let velX = 0, velY = 0;
  let lastMoveTime = 0;
  let lastMoveX = 0, lastMoveY = 0;
  let lastMidX = 0, lastMidY = 0;
  let inertiaRaf = null;

  function stopInertia() {
    if (inertiaRaf) { cancelAnimationFrame(inertiaRaf); inertiaRaf = null; }
  }

  function startInertia() {
    stopInertia();
    const cw = container.clientWidth || 800;
    const ch = container.clientHeight || 450;
    const maxPanX = Math.max(0, ((stageZoom - 1) * cw) / 2);
    const maxPanY = Math.max(0, ((stageZoom - 1) * ch) / 2);

    // Jika sudah di dinding batas, hentikan inersia ke arah dinding
    if ((stagePanX <= -maxPanX && velX < 0) || (stagePanX >= maxPanX && velX > 0)) velX = 0;
    if ((stagePanY <= -maxPanY && velY < 0) || (stagePanY >= maxPanY && velY > 0)) velY = 0;

    if (Math.abs(velX) < 0.3 && Math.abs(velY) < 0.3) {
      return;
    }

    function loop() {
      velX *= 0.91;
      velY *= 0.91;

      let nextX = stagePanX + velX;
      let nextY = stagePanY + velY;

      // Inersia berhenti bersih di batas tanpa memantul atau bergetar
      if (nextX <= -maxPanX || nextX >= maxPanX) {
        velX = 0;
        nextX = Math.max(-maxPanX, Math.min(maxPanX, nextX));
      }
      if (nextY <= -maxPanY || nextY >= maxPanY) {
        velY = 0;
        nextY = Math.max(-maxPanY, Math.min(maxPanY, nextY));
      }

      stagePanX = nextX;
      stagePanY = nextY;
      activeStretchX = 0;
      activeStretchY = 0;
      updateStageTransform(false);

      if (Math.abs(velX) > 0.15 || Math.abs(velY) > 0.15) {
        inertiaRaf = requestAnimationFrame(loop);
      } else {
        inertiaRaf = null;
      }
    }
    inertiaRaf = requestAnimationFrame(loop);
  }

  container.addEventListener('pointerdown', (e) => {
    stopInertia();
    velX = 0; velY = 0;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 1) {
      isPanning = true;
      hasPanned = false;
      panStartX = e.clientX - stagePanX;
      panStartY = e.clientY - stagePanY;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;
      lastMoveTime = performance.now();
    } else if (activePointers.size === 2) {
      isPanning = false;
      const pts = Array.from(activePointers.values());
      initialPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      initialPinchZoom = stageZoom;
      lastMidX = (pts[0].x + pts[1].x) / 2;
      lastMidY = (pts[0].y + pts[1].y) / 2;
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointers.size === 2) {
      // 2 JARI BERSAMAAN: GESER (PAN) SEKALIGUS ZOOM!
      const pts = Array.from(activePointers.values());
      const currentDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const currentMidX = (pts[0].x + pts[1].x) / 2;
      const currentMidY = (pts[0].y + pts[1].y) / 2;

      // Zoom dari jarak pinch
      if (initialPinchDist > 0) {
        hasPanned = true;
        const newZoom = Math.max(MIN_STAGE_ZOOM, Math.min(MAX_STAGE_ZOOM, initialPinchZoom * (currentDist / initialPinchDist)));
        stageZoom = newZoom;
        targetZoom = newZoom;
      }

      // Geser bersamaan dari pergerakan titik tengah kedua jari
      const deltaMidX = currentMidX - lastMidX;
      const deltaMidY = currentMidY - lastMidY;
      lastMidX = currentMidX;
      lastMidY = currentMidY;

      clampPan(stagePanX + deltaMidX, stagePanY + deltaMidY);
      updateStageTransform(false);
    } else if (isPanning && activePointers.size === 1) {
      const dx = e.clientX - panStartX;
      const dy = e.clientY - panStartY;
      if (Math.abs(dx - stagePanX) > 6 || Math.abs(dy - stagePanY) > 6) {
        hasPanned = true;
      }

      // Track velocity for inertia
      const now = performance.now();
      const dt = Math.max(1, now - lastMoveTime);
      velX = (e.clientX - lastMoveX) / dt * 16;
      velY = (e.clientY - lastMoveY) / dt * 16;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;
      lastMoveTime = now;

      clampPan(dx, dy);
      updateStageTransform(false);
    }
  });

  const onPointerUp = (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) {
      isPanning = false;
      if (activeStretchX > 0 || activeStretchY > 0) {
        releaseBoundaryStretch();
      } else {
        startInertia();
      }
    } else if (activePointers.size === 1) {
      const remaining = Array.from(activePointers.values())[0];
      panStartX = remaining.x - stagePanX;
      panStartY = remaining.y - stagePanY;
      velX = 0; velY = 0;
    }
  };
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  const hint = document.querySelector('#stagePanHint');
  if (hint) {
    setTimeout(() => {
      hint.style.opacity = '0';
      setTimeout(() => hint.remove(), 600);
    }, 4000);
  }
}

function ambientOverlay(sceneName) {
  const isLab = sceneName === 'lab' || sceneName === 'studio' || sceneName === 'lab_organik';
  const isCold = sceneName === 'gudang_pigmen' || sceneName === 'utility' || sceneName === 'store';
  const moteCol = isLab ? '#52b8ac' : (isCold ? '#8ecae6' : '#d8b268');
  const beamCol = isLab ? 'rgba(82,184,172,0.06)' : (isCold ? 'rgba(142,202,230,0.05)' : 'rgba(216,178,104,0.07)');
  const pts = [
    [-110, 95, 2.2, 0], [-30, 180, 1.6, 1.2], [75, 110, 2.0, 2.1],
    [185, 220, 1.5, 0.7], [285, 90, 2.3, 1.6], [395, 165, 1.8, 2.8],
    [495, 120, 2.1, 0.4], [610, 210, 1.6, 1.9], [710, 98, 2.2, 2.5],
    [835, 155, 1.9, 1.1], [915, 195, 1.7, 2.3]
  ];
  return `<g class="stage-ambient" pointer-events="none" aria-hidden="true">
    <polygon points="120,0 240,0 320,340 40,340" fill="${beamCol}"/>
    <polygon points="560,0 690,0 770,340 480,340" fill="${beamCol}"/>
    ${pts.map(([cx, cy, r, d], i) => `<circle class="ambient-mote" cx="${cx}" cy="${cy}" r="${r}" fill="${moteCol}" style="animation-delay:${d}s;animation-duration:${5.5 + (i % 4)}s"/>`).join('')}
  </g>`;
}

function renderScene() {
  if (!G || $('#game').hidden) return;
  const sc = SCENES[G.scene];
  const col = {
    library: ['#101a2e', '#0c1424'],
    lab: ['#0f2230', '#0b1826'],
    store: ['#1d1a1a', '#12100f'],
    gallery: ['#191424', '#0e0c18'],
    studio: ['#0f2230', '#0b1826'],
    utility: ['#1b1c1f', '#101216'],
    atelier_pigmen: ['#221319', '#120a0e'],
    lab_organik: ['#10202b', '#0a141c'],
    gudang_pigmen: ['#1a1922', '#0f0e14']
  }[G.scene] || ['#101a2e', '#0c1424'];

  let hs = sc.spots.map(h => {
    const cx = h.x + h.w / 2;
    const cy = h.y + 14;
    const seen = G.seen[h.id];
    return `
      <g class="hot" tabindex="0" role="button" aria-label="${h.label}" data-id="${h.id}">
        <rect x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" fill="transparent"/>
        <rect class="ring" x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" rx="5"/>
        ${seen ? '' : `
          <circle class="pulse-r" cx="${cx}" cy="${cy}" r="9"/>
          <circle class="pulse" cx="${cx}" cy="${cy}" r="4.5"/>
        `}
        <text x="${cx}" y="${h.y - 7}" text-anchor="middle">${h.label.toUpperCase()}</text>
      </g>
    `;
  }).join('');

  const stage = $('#stage');
  stage.classList.remove('scene-fade-in');
  void stage.offsetWidth;
  stage.classList.add('scene-fade-in');

  stage.innerHTML = `
    <svg viewBox="-180 0 1160 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lokasi: ${sc.name}">
      ${backdrop(col[0], col[1])}
      ${decor(G.scene)}
      ${ambientOverlay(G.scene)}
      ${hs}
    </svg>
  `;

  updateStageTransform(false);
  initStageInteractions();

  // Apply default zoom so the scene fills the stage without side bars
  if (stageZoom < DEFAULT_STAGE_ZOOM) {
    stageZoom = DEFAULT_STAGE_ZOOM;
    targetZoom = DEFAULT_STAGE_ZOOM;
    clampPan();
    updateStageTransform(false);
  }

  stage.querySelectorAll('.hot').forEach(g => {
    g.onclick = (e) => {
      if (hasPanned) {
        hasPanned = false;
        return;
      }
      act(g.dataset.id);
    };
    g.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        act(g.dataset.id);
      }
    };
  });

  const sceneBadge = $('#sceneBadge');
  if (sceneBadge) sceneBadge.textContent = sc.name;

  $('#tabs').innerHTML = Object.entries(SCENES).map(([k, v]) =>
    `<button class="tab ${k === G.scene ? 'on' : ''}" data-s="${k}">${v.name}</button>`
  ).join('');

  $('#tabs').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      if (G.scene !== b.dataset.s) {
        if (window.SFX) SFX.click();
        G.scene = b.dataset.s;
        save();
        stageZoom = DEFAULT_STAGE_ZOOM;
        stagePanX = 0;
        stagePanY = 0;
        renderScene();
        showRoamingPulse('Pindah ke ' + SCENES[G.scene].name);
      }
    };
  });

  $('#spots').innerHTML = sc.spots.map(h =>
    `<button class="btn sm spot-btn ${G.seen[h.id] ? 'ghost' : 'spot-unseen'}" data-id="${h.id}">
      <span class="spot-indicator"></span>${h.label}
    </button>`
  ).join('');

  $('#spots').querySelectorAll('button').forEach(b => {
    b.onclick = () => act(b.dataset.id);
  });

  hud();
}

/* ---------- EVIDENCE VIEWER (FLIP) ---------- */
function viewEv(id, extra) {
  const e = evInfo(id);
  const m = modal(e.title, `
    <div class="flip" id="flip">
      <div class="flip-in">
        <div class="face"><div class="paper">${e.front}</div></div>
        <div class="face bk"><div class="paper">${e.back}</div></div>
      </div>
    </div>
    <div id="exb" class="row" style="justify-content:center;margin-top:14px"></div>
  `, `<button class="btn" id="bflip">🔄 Balik Benda</button>`);

  $('#bflip').onclick = () => $('#flip').classList.toggle('back');

  (extra || []).forEach(([lab, fn, cls]) => {
    const b = document.createElement('button');
    b.className = 'btn ' + (cls || '');
    b.textContent = lab;
    b.onclick = fn;
    $('#exb').appendChild(b);
  });
}

function openInv() {
  const items = G.inv.map(id => {
    const e = evInfo(id);
    return `
      <button class="item" data-e="${id}">
        <small>${e.sub}</small>
        <b class="mono" style="font-size:.85rem;font-weight:600">${e.title}</b>
      </button>
    `;
  }).join('');

  const smp = G.samples.map(s => `
    <div class="item">
      <small>Sampel</small>
      <b class="mono" style="font-size:.85rem;font-weight:600">${LAB[s].short}</b>
    </div>
  `).join('');

  const m = modal('Inventaris Forensik', `
    <h3 style="font-size:1.15rem;color:var(--gold)">Barang Bukti &amp; Dokumen (${G.inv.length})</h3>
    <div class="inv">${items || '<p style="color:var(--muted)">Belum ada bukti yang dikumpulkan.</p>'}</div>
    <h3 style="font-size:1.15rem;color:var(--gold);margin-top:16px">Sampel Laboratorium (${G.samples.length})</h3>
    <div class="inv">${smp || '<p style="color:var(--muted)">Belum ada sampel yang diambil.</p>'}</div>
  `);

  m.querySelectorAll('[data-e]').forEach(b => b.onclick = () => viewEv(b.dataset.e));
}

/* ---------- JOURNAL ---------- */
function openJournal(tab) {
  const tabs = [
    ['tujuan', 'Tujuan'],
    ['profil', 'Profil Saksi'],
    ['ach', 'Pencapaian']
  ];

  let body = '';
  if (tab === 'tujuan') {
    body = `
      <ul class="obj">${OBJ.map(o => `<li class="${o.done() ? 'done' : ''}"><span class="obj-text">${o.t}</span></li>`).join('')}</ul>
      <p class="mono" style="color:var(--muted);font-size:.8rem;margin-top:12px">Petunjuk terpakai: ${G.hints}. Tautan benar: ${G.links.length}. Skor: ${G.score}.</p>
    `;
  }
  if (tab === 'profil') {
    body = Object.values(PEOPLE).map(p => `
      <div class="note">
        <h4>${p.name}</h4>
        <p class="mono" style="font-size:.8rem;color:var(--muted)">${p.role} · ID staf ${p.id}</p>
        <p>${p.bio}</p>
      </div>
    `).join('');
  }

  if (tab === 'ach') {
    body = ACH.map(a => `
      <div class="ach ${G.ach.includes(a[0]) ? '' : 'off'}">
        <i></i>
        <div>
          <b>${a[1]}</b><br>
          <span style="color:var(--muted)">${a[2]}</span>
        </div>
      </div>
    `).join('');
  }

  const m = modal('Jurnal Investigator', `
    <div class="jtabs">${tabs.map(([k, n]) => `<button class="btn sm ${k === tab ? 'primary' : ''}" data-j="${k}">${n}</button>`).join('')}</div>
    ${body}
  `);

  m.querySelectorAll('[data-j]').forEach(b => b.onclick = () => openJournal(b.dataset.j));
}

/* ---------- HINT ---------- */
function giveHint() {
  const o = OBJ.find(x => !x.done());
  if (!o) {
    modal('Petunjuk', '<p>Semua tujuan penyelidikan telah berhasil Anda selesaikan.</p>');
    return;
  }
  const lvl = Math.min(G.hl[o.id] || 0, 2);
  G.hl[o.id] = lvl + 1;
  G.hints++;
  add(-5, 'Petunjuk dibuka (−5 poin)');
  touch();
  modal('Petunjuk Investigasi', `
    <p class="mono" style="color:var(--muted);font-size:.8rem">${o.t}</p>
    <div class="fb info">${o.h[lvl]}</div>
    <p style="color:var(--muted);font-size:.86rem">Tingkat ${lvl + 1} dari 3. Setiap petunjuk mengurangi 5 poin skor.</p>
  `);
}

/* =========================================================
   TYPEWRITER EFFECT: TRANSISI MENGETIK DIALOG VISUAL NOVEL
   ========================================================= */
let typeTimer = null;
function startTypewriter(element, htmlContent, onComplete, speed = 18) {
  clearTimeout(typeTimer);
  window._skipTypewriter = null;

  // Pisahkan pertanyaan user jika ada (agar langsung tampil tanpa diketik)
  let prefix = '';
  let toType = htmlContent;
  const qEndIdx = htmlContent.indexOf('</div>');
  if (htmlContent.startsWith('<div class="q">') && qEndIdx !== -1) {
    prefix = htmlContent.slice(0, qEndIdx + 6);
    toType = htmlContent.slice(qEndIdx + 6).trim();
  }

  // Tokenisasi toType ke dalam karakter dan tag HTML
  const tokens = [];
  let i = 0;
  while (i < toType.length) {
    if (toType[i] === '<') {
      const closeIdx = toType.indexOf('>', i);
      if (closeIdx !== -1) {
        tokens.push(toType.slice(i, closeIdx + 1));
        i = closeIdx + 1;
        continue;
      }
    }
    if (toType[i] === '&') {
      const semiIdx = toType.indexOf(';', i);
      if (semiIdx !== -1 && semiIdx - i < 10) {
        tokens.push(toType.slice(i, semiIdx + 1));
        i = semiIdx + 1;
        continue;
      }
    }
    tokens.push(toType[i]);
    i++;
  }

  let tokenIdx = 0;
  let isDone = false;

  function finishInstantly() {
    if (isDone) return;
    isDone = true;
    clearTimeout(typeTimer);
    element.innerHTML = prefix + toType;
    if (onComplete) onComplete();
  }
  window._skipTypewriter = finishInstantly;

  element.innerHTML = prefix + '<span class="type-cursor"></span>';
  let typedBuffer = '';

  function next() {
    if (isDone) return;
    if (tokenIdx >= tokens.length) {
      isDone = true;
      element.innerHTML = prefix + toType;
      if (onComplete) onComplete();
      return;
    }

    const tok = tokens[tokenIdx++];
    typedBuffer += tok;
    element.innerHTML = prefix + typedBuffer + '<span class="type-cursor"></span>';

    if (tok.startsWith('<') || tok.startsWith('&')) {
      next();
    } else {
      if (tok.trim() && window.SFX) SFX.type();
      let delay = speed;
      if (tok === '.' || tok === '?' || tok === '!') delay = speed * 6;
      else if (tok === ',' || tok === ';') delay = speed * 3;
      else if (tok === '—' || tok === '…') delay = speed * 5;
      
      typeTimer = setTimeout(next, delay);
    }
  }

  next();
}

/* ---------- DIALOG / VISUAL NOVEL SYSTEM ---------- */
function portrait(c, label, who, mood = 'neutral') {
  if (window.G && G.caseId === 3 && window.CASE3 && typeof window.CASE3.portrait === 'function') {
    const custom3 = window.CASE3.portrait(who, c, label, mood);
    if (custom3) return custom3;
  }
  if (window.G && G.caseId === 2 && window.CASE2 && typeof window.CASE2.portrait === 'function') {
    const custom = window.CASE2.portrait(who, c, label, mood);
    if (custom) return custom;
  }
  const shocked = mood === 'shocked';
  return `
    <svg viewBox="0 0 96 112" width="80" height="96" aria-hidden="true" class="vn-portrait-svg">
      <rect width="96" height="112" fill="#17233a"/>
      <path d="M8 112 Q10 66 48 62 Q86 66 88 112Z" fill="${c}"/>
      <circle cx="48" cy="40" r="20" fill="#c9a98a"/>
      <path d="M28 36 Q48 8 68 36 Q58 22 48 22 Q38 22 28 36Z" fill="#2a2320"/>
      <circle cx="40" cy="40" r="${shocked ? '3.1' : '2'}" fill="#1e1816"/>
      <circle cx="56" cy="40" r="${shocked ? '3.1' : '2'}" fill="#1e1816"/>
      ${shocked
        ? `<path d="M35 33 L44 35" stroke="#2a2320" stroke-width="1.6" stroke-linecap="round"/>
           <path d="M52 35 L61 33" stroke="#2a2320" stroke-width="1.6" stroke-linecap="round"/>
           <ellipse cx="48" cy="50" rx="4" ry="3" fill="#5e322b"/>
           <path d="M70 28 Q74 35 70 39 Q66 35 70 28Z" fill="#70d6e0"/>`
        : `<path d="M43 50 Q48 52 53 50" fill="none" stroke="#6c4938" stroke-width="1.5" stroke-linecap="round"/>`}
      <text x="48" y="106" text-anchor="middle" font-size="9" fill="#efe6d0" font-family="JetBrains Mono">${label}</text>
    </svg>
  `;
}

const PORT = {
  laras: '#3a4f6a',
  dimas: '#4a3b5a',
  joko: '#4a5a3b',
  sekar: '#7b2231',
  mahesa: '#5b1f2c',
  nadia: '#2a5f66',
  bima: '#3a4c5e',
  narr: '#2b3a57'
};

function dlgShow(who, name, role, html, choices, mood = 'neutral') {
  const d = $('#dialog');
  const gameSec = $('#game');
  const stage = $('#stage');

  if (gameSec) gameSec.classList.add('in-dialogue');
  if (stage) stage.classList.add('in-dialogue');

  const isNarr = who === 'narr';

  d.hidden = false;
  d.classList.remove('dialog-closing');
  d.innerHTML = `
    <div class="dlg ${isNarr ? 'dlg-narr' : ''}" tabindex="0">
      ${!isNarr ? `
        <div class="portrait ${mood === 'shocked' ? 'is-shocked' : ''}">
          ${portrait(PORT[who] || '#2b3a57', who.toUpperCase(), who, mood)}
        </div>
      ` : ''}
      <div class="dlg-content">
        <div class="who">${isNarr ? '📜 ' + name : name} ${role ? `<small>${role}</small>` : ''}</div>
        <div class="txt" id="dlgTxt"></div>
        <div class="choices" id="chs" style="opacity:0;pointer-events:none;transition:opacity .25s ease;"></div>
      </div>
      <div class="dlg-skip-hint mono" id="dlgSkipHint">Klik untuk percepat ⏩</div>
    </div>
  `;

  const c = d.querySelector('#chs');
  choices.forEach(([lab, fn, cls]) => {
    const b = document.createElement('button');
    b.className = 'choice ' + (cls || '');
    b.innerHTML = lab;
    b.onclick = fn;
    c.appendChild(b);
  });

  const txtEl = d.querySelector('#dlgTxt');
  const hintEl = d.querySelector('#dlgSkipHint');
  const showChoices = () => {
    if (c) {
      c.style.opacity = '1';
      c.style.pointerEvents = 'auto';
    }
    if (hintEl) hintEl.style.opacity = '0';
  };

  // Ketik dialog muncul satu per satu
  startTypewriter(txtEl, html, showChoices, 20);

  // Klik atau tap pada kotak dialog untuk langsung menyelesaikan ketikan (instant skip)
  const dlgBox = d.querySelector('.dlg');
  if (dlgBox) {
    dlgBox.onclick = (e) => {
      if (e.target.closest('.choice')) return;
      if (window._skipTypewriter) {
        window._skipTypewriter();
      }
    };
  }
}

function dlgHide(callback) {
  clearTimeout(typeTimer);
  window._skipTypewriter = null;

  const d = $('#dialog');
  const gameSec = $('#game');
  const stage = $('#stage');

  d.classList.add('dialog-closing');

  setTimeout(() => {
    d.hidden = true;
    d.innerHTML = '';
    d.classList.remove('dialog-closing');
    if (gameSec) gameSec.classList.remove('in-dialogue');
    if (stage) stage.classList.remove('in-dialogue');

    showRoamingPulse('Mode Roaming Aktif — Sentuh titik untuk mencari petunjuk');
    if (callback) callback();
  }, 220);
}

function sequence(lines, done) {
  let i = 0;
  const step = () => {
    if (i >= lines.length) {
      dlgHide(done);
      return;
    }
    const [who, name, role, text] = lines[i++];
    dlgShow(who, name, role, text, [
      [i < lines.length ? 'Lanjut ▶' : 'Mulai Penyelidikan 🔍', step, 'primary']
    ]);
  };
  step();
}

function talk(id) {
  const P = PEOPLE[id];
  const T = TALK[id];
  const u = Auth.getCurrentUser();
  const userName = (u && u.name) ? u.name : 'Investigator';
  let last = '';
  let mood = 'neutral';

  const menu = () => {
    const ch = T.topics.map(t => {
      const k = id + ':' + t.id;
      const done = G.topics[k];
      return [t.q, () => ask(t), done ? 'done' : ''];
    });
    ch.push(['🔍 Tunjukkan bukti…', showEv, '']);
    ch.push(['✕ Selesai bicara', () => {
      dlgHide(() => renderScene());
    }, 'ghost']);
    dlgShow(id, P.name, P.role, last || `“Halo ${userName}, silakan tanyakan apa yang perlu Anda ketahui.”`, ch, mood);
  };

  const ask = t => {
    const k = id + ':' + t.id;
    if (!G.topics[k]) {
      G.topics[k] = 1;
      add(2, 'Topik interogasi baru (+2)');
    }
    if (t.st) {
      addEv(t.st);
    }
    mood = 'neutral';
    last = `<div class="q">${userName}: ${t.q}</div>“${t.a}”`;
    touch();
    menu();
  };

  const showEv = () => {
    const ch = G.inv.map(e => [
      evInfo(e).title,
      () => {
        const r = T.present[e];
        const k = id + ':p:' + e;
        if (r) {
          mood = 'shocked';
          if (!G.topics[k]) {
            G.topics[k] = 1;
            add(3, 'Reaksi saksi tercatat (+3)');
          }
          last = `<div class="q">${userName} menunjukkan: ${evInfo(e).title}</div>“${r.a}”`;
        } else {
          mood = 'neutral';
          last = `<div class="q">${userName} menunjukkan: ${evInfo(e).title}</div>“Saya tidak punya komentar soal itu.”`;
        }
        touch();
        menu();
      }
    ]);
    ch.push(['◀ Kembali', () => { mood = 'neutral'; menu(); }, 'ghost']);
    dlgShow(id, P.name, P.role, 'Pilih bukti dari inventaris untuk ditunjukkan kepada saksi.', ch, mood);
  };

  menu();
}

/* ---------- NOTEBOOK KIMIA ---------- */
function openNotebook() {
  if (window.G && G.caseId === 3 && window.CASE3) {
    return window.CASE3.openNotebook();
  }
  if (window.G && G.caseId === 2 && window.CASE2) {
    return window.CASE2.openNotebook();
  }
  const body = `
    <div style="font-family:var(--f-mono);font-size:.8rem;color:var(--muted);letter-spacing:.08em;margin-bottom:12px">
      NOTEBOOK KIMIA — PANDUAN INVESTIGATOR
    </div>
    <p style="font-size:.88rem;margin-top:0;color:var(--cream);line-height:1.6">
      Notebook ini berisi prinsip ilmiah, spektrum indikator, dan metode perhitungan untuk membantumu menganalisis bukti di laboratorium.
      Semua contoh menggunakan <b style="color:var(--gold)">senyawa fiktif (Senyawa X/Y/Z)</b> — kamu yang bertugas mencocokkan rumus ini dengan zat nyata dalam kasus!
    </p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:6px">

      <div style="background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:12px">
        <div style="color:var(--gold);font-weight:700;font-size:.95rem;margin-bottom:6px">🧪 1. Konsep & Rumus Titrasi</div>
        <p style="margin:0;font-size:.85rem;line-height:1.6">
          Titrasi mengukur konsentrasi asam/basa yang belum diketahui dengan meneteskan larutan standar secara teliti hingga <b>titik ekuivalen</b> (mol H⁺ tepat bereaksi habis dengan mol OH⁻).
        </p>
        <div style="background:#0d1626;border-radius:6px;padding:8px;margin-top:8px;font-family:var(--f-mono)">
          <div style="color:var(--teal);font-size:.76rem;margin-bottom:4px">RUMUS DASAR TITRASI:</div>
          <div style="color:var(--cream);font-size:.88rem;font-weight:700">a × M_asam × V_asam = b × M_basa × V_basa</div>
          <div style="color:var(--muted);font-size:.74rem;margin-top:5px;line-height:1.5">
            a = valensi asam (jumlah ion H⁺ per molekul)<br>
            b = valensi basa (jumlah ion OH⁻ per molekul)<br>
            M = konsentrasi (Molaritas, mol/L)<br>
            V = volume terpakai (mL atau L)
          </div>
        </div>
        <div style="background:#0d1626;border-radius:6px;padding:8px;margin-top:6px">
          <div style="color:var(--teal);font-size:.76rem;margin-bottom:4px">CONTOH PERHITUNGAN (Senyawa X):</div>
          <div style="color:var(--muted);font-size:.78rem;line-height:1.5">
            10 mL sampel Asam X (diprotik, a = 2) dititrasi dengan NaOH standar 0,2 M (b = 1). Titik akhir tercapai pada volume NaOH 20 mL.<br>
            → 2 × M_X × 10 = 1 × 0,2 × 20<br>
            → 20 × M_X = 4,0<br>
            → M_X = 4,0 ÷ 20 = <b style="color:var(--gold)">0,2 M</b>
          </div>
        </div>
      </div>

      <div style="background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:12px">
        <div style="color:var(--gold);font-weight:700;font-size:.95rem;margin-bottom:6px">🌈 2. Spektrum Warna Indikator pH</div>
        <p style="margin:0 0 6px;font-size:.84rem;color:var(--muted)">Warna indikator universal mencerminkan keasaman (pH) larutan:</p>
        <div style="font-size:.83rem;line-height:1.75">
          <div style="display:flex;align-items:center;gap:8px;margin:2px 0">
            <span style="display:inline-block;width:14px;height:14px;background:#c0392b;border-radius:3px"></span>
            <b>Merah Tua / Pekat</b> → pH 0–1 → Asam sangat kuat & pekat
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin:2px 0">
            <span style="display:inline-block;width:14px;height:14px;background:#e74c3c;border-radius:3px"></span>
            <b>Merah Cerah</b> → pH 2–3 → Asam kuat encer
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin:2px 0">
            <span style="display:inline-block;width:14px;height:14px;background:#e67e22;border-radius:3px"></span>
            <b>Jingga / Oranye</b> → pH 4–5 → Asam lemah / encer
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin:2px 0">
            <span style="display:inline-block;width:14px;height:14px;background:#f1c40f;border-radius:3px"></span>
            <b>Kuning</b> → pH 6 → Asam sangat lemah (hampir netral)
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin:2px 0">
            <span style="display:inline-block;width:14px;height:14px;background:#27ae60;border-radius:3px"></span>
            <b>Hijau</b> → pH 7 → Larutan Netral (air murni)
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin:2px 0">
            <span style="display:inline-block;width:14px;height:14px;background:#2980b9;border-radius:3px"></span>
            <b>Biru / Ungu</b> → pH 8–14 → Basa lemah hingga basa kuat
          </div>
        </div>
      </div>

      <div style="background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:12px">
        <div style="color:var(--gold);font-weight:700;font-size:.95rem;margin-bottom:6px">⚗️ 3. Uji Pengendapan Ion (Precipitation)</div>
        <p style="margin:0 0 6px;font-size:.84rem;color:var(--muted)">Reagen khusus menghasilkan endapan spesifik sebagai sidik jari ion:</p>
        <div style="font-size:.83rem;line-height:1.65">
          <div style="border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px">
            <b style="color:var(--teal)">BaCl₂ (Barium Klorida)</b> → Uji <b>SO₄²⁻ (Sulfat)</b><br>
            Membentuk <b>endapan putih BaSO₄</b> yang tidak larut dalam asam.
          </div>
          <div style="border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px">
            <b style="color:var(--teal)">AgNO₃ (Perak Nitrat)</b> → Uji <b>Cl⁻ (Klorida)</b><br>
            Membentuk <b>endapan putih AgCl</b> seperti dadih susu.
          </div>
          <div style="border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px">
            <b style="color:var(--teal)">KI (Kalium Iodida)</b> → Uji <b>Pb²⁺ (Timbal)</b><br>
            Membentuk <b>endapan kuning cerah PbI₂</b> yang khas.
          </div>
          <div style="color:var(--muted);font-size:.76rem;margin-top:4px">
            💡 <i>Catatan Forensik:</i> Hasil reaksi <b>negatif</b> (tidak ada endapan) membuktikan bahwa ion tersebut TIDAK terkandung dalam sampel!
          </div>
        </div>
      </div>

      <div style="background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:12px">
        <div style="color:var(--gold);font-weight:700;font-size:.95rem;margin-bottom:6px">🔬 4. Asam dan Kerusakan Kertas</div>
        <p style="margin:0 0 8px;font-size:.85rem;line-height:1.6">
          Kertas terbuat dari <b>serat selulosa</b> ((C₆H₁₀O₅)ₙ). Asam kuat tertentu memiliki sifat <b>dehidrator hebat</b> — menarik gugus H dan O dari molekul selulosa:
        </p>
        <div style="background:#0d1626;border-radius:6px;padding:8px">
          <div style="color:var(--teal);font-size:.76rem;margin-bottom:4px">REAKSI DEHIDRASI SELULOSA:</div>
          <div style="color:var(--muted);font-size:.78rem;line-height:1.5">
            (C₆H₁₀O₅)ₙ → 6n C (arang karbon hitam) + 5n H₂O<br>
            • Serat kertas berubah rapuh, menghitam, dan hangus berlubang.<br>
            • Bahkan asam dengan konsentrasi sedang saat mengering perlahan di udara akan semakin pekat dan memicu efek dehidrasi ini!
          </div>
        </div>
      </div>

      <div style="background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:12px">
        <div style="color:var(--gold);font-weight:700;font-size:.95rem;margin-bottom:6px">🏭 5. Karakteristik Sumber Kimia</div>
        <div style="font-size:.83rem;line-height:1.7">
          <div style="border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px">
            <b>Cairan Aki (Accu Acid):</b> Berisi asam kuat diprotik dengan molaritas pekat (sekitar 3–5 M). Sering mengandung jejak <b>ion Timbal (Pb²⁺)</b> akibat kikisan pelat elektroda aki.
          </div>
          <div style="border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px">
            <b>Pembersih Porselen/Lantai:</b> Umumnya asam monoprotik encer (sekitar 2–3 M), berbau tajam menyengat, bebas dari ion logam berat timbal.
          </div>
          <div style="border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px">
            <b>Larutan Praktikum Lab:</b> Disiapkan dengan konsentrasi sangat encer (&lt;1 M) untuk keamanan proses belajar siswa.
          </div>
        </div>
      </div>

      <div style="background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:12px">
        <div style="color:var(--gold);font-weight:700;font-size:.95rem;margin-bottom:6px">📐 6. Langkah Menghitung Molaritas</div>
        <div style="background:#0d1626;border-radius:6px;padding:8px;font-family:var(--f-mono);margin-bottom:6px">
          <div style="color:var(--teal);font-size:.76rem;margin-bottom:4px">LANGKAH LOGIS:</div>
          <div style="color:var(--cream);font-size:.82rem;line-height:1.6">
            1. Hitung mol basa: n = M_basa × V_basa (L)<br>
            2. Samakan mol pereaksi: a × mol_asam = b × mol_basa<br>
            3. Hitung Molaritas asam: M = mol_asam ÷ V_asam (L)
          </div>
        </div>
        <div style="background:#0d1626;border-radius:6px;padding:8px">
          <div style="color:var(--teal);font-size:.76rem;margin-bottom:4px">CONTOH (Asam Monoprotik Z, a=1):</div>
          <div style="color:var(--muted);font-size:.78rem;line-height:1.5">
            V_sampel = 10 mL (0,01 L), butuh 15 mL NaOH 2 M (b=1)<br>
            → mol OH⁻ = 2 × 0,015 = 0,030 mol<br>
            → mol Asam Z = 0,030 mol<br>
            → M_Asam Z = 0,030 ÷ 0,010 = <b style="color:var(--gold)">3,0 M</b>
          </div>
        </div>
      </div>

    </div>
  `;
  const footer = `
    <a class="btn primary" href="/materi.html?topik=titrasi-asam-basa" target="_blank" rel="noopener">📚 Buka Materi Titrasi Lengkap ↗</a>
    <a class="btn ghost" href="/materi.html?topik=stoikiometri" target="_blank" rel="noopener">Molaritas ↗</a>
    <button class="btn" id="nbClose1">Tutup</button>
  `;
  modal('📓 Notebook Kimia — Panduan Investigator', body, footer, 'wide');
  const nbClose1 = $('#nbClose1');
  if (nbClose1) nbClose1.onclick = closeModal;
}

/* ---------- PROLOG / INTRO KASUS ---------- */
function intro() {
  if (window.G && G.caseId === 3 && window.CASE3) {
    return window.CASE3.intro();
  }
  if (window.G && G.caseId === 2 && window.CASE2) {
    return window.CASE2.intro();
  }
  const u = Auth.getCurrentUser();
  const userName = (u && u.name) ? u.name : 'Investigator';

  sequence([
    ['sekar', 'Bu Sekar Ayu', 'Kepala Sekolah', `“Selamat pagi, ${userName}! Terima kasih sudah segera hadir. Halaman empat belas dari Naskah Herbarium Arkana dirusak semalam oleh tumpahan cairan misterius. Pukul delapan nanti tim kurator museum akan tiba untuk menguji keaslian setiap halaman.”`],
    ['narr', 'Narasi', '', `Selasa pagi, 06.50. Hujan tipis menggantung di udara. Anda, Siswa Investigator ${userName}, dipanggil mendadak ke perpustakaan SMA Arkana untuk menyelidiki insiden ini.`],
    ['sekar', 'Bu Sekar Ayu', 'Kepala Sekolah', `“Ada tiga orang yang memiliki akses ke gedung perpustakaan semalam: Bu Laras, pustakawan kami; Dimas, asisten lab; dan Pak Joko, petugas kebersihan. Kami mengandalkan ketelitianmu, ${userName}, agar tidak menuduh siapa pun tanpa bukti ilmiah yang kuat.”`],
    ['sekar', 'Bu Sekar Ayu', 'Kepala Sekolah', `“Gunakan ilmu kimia forensik Anda, ${userName}. Ambil sampel noda, analisis di laboratorium sekolah, dan mintai keterangan mereka. Anda juga bisa membuka tombol '📓 Notebook' di bilah atas sebagai panduan rumus kimia, indikator warna, dan cara perhitungan. Ini surat resmi dari museum. Semoga berhasil membongkar kasus ini!”`],
    ['narr', 'Narasi', '', `“Chemistry is not just a subject. It is the key to uncovering the hidden truth.” Selamat bertugas, ${userName}! Semua eksperimen dalam game ini adalah simulasi virtual yang aman.`]
  ], () => {
    addEv('ev_letter', true);
    ['p_laras', 'p_dimas', 'p_joko'].forEach(p => addEv(p, true));
    toast('Surat museum dan profil saksi masuk inventaris');
    renderScene();
    showRoamingPulse(`Mode Roaming Aktif — Selamat bertugas, ${userName}!`);
  });
}

/* ---------- START GAME & SCREEN ROUTING ---------- */
function startGame(fresh_, caseId = activeCaseId) {
  const u = Auth.getCurrentUser();
  if (u && u.role === 'admin') {
    // Admin tidak memainkan game, diarahkan langsung ke panel pemantauan siswa
    showAdminScreen();
    return;
  }

  activateCase(caseId);
  G = fresh_ ? fresh(activeCaseId) : loadSave(activeCaseId) || fresh(activeCaseId);
  if (!G.caseId) G.caseId = activeCaseId;
  $('#menu').hidden = true;
  $('#admin').hidden = true;
  $('#game').hidden = false;
  window.scrollTo(0, 0);
  renderScene();
  hud();

  if (fresh_) {
    save(true);
    intro();
  } else {
    showRoamingPulse('Penyelidikan dilanjutkan');
  }
}

function updateMenuUserChip() {
  const chipText = $('#menuUserChipText');
  const bMenuAdmin = $('#bMenuAdmin');
  const bMenuSwitchAccount = $('#bMenuSwitchAccount');
  const bCont = $('#bCont');
  const bNew = $('#bNew');
  const bCont2 = $('#bCont2');
  const bNew2 = $('#bNew2');
  const bCont3 = $('#bCont3');
  const bNew3 = $('#bNew3');
  const u = Auth.getCurrentUser();

  if (chipText) {
    if (u) {
      chipText.innerHTML = `<b>${u.name}</b> <small class="mono">(${u.role === 'admin' ? 'Guru / Admin' : (u.kelas ? 'Kelas ' + u.kelas : 'Siswa')})</small>`;
    } else {
      chipText.textContent = 'Belum Masuk (Tamu)';
    }
  }

  if (u && u.role === 'admin') {
    if (bNew) {
      bNew.textContent = '🛠 Buka Pemantauan Siswa';
      bNew.className = 'btn primary';
    }
    if (bCont) bCont.hidden = true;
    if (bNew2) {
      bNew2.textContent = '🛠 Buka Pemantauan Siswa';
      bNew2.className = 'btn primary';
    }
    if (bCont2) bCont2.hidden = true;
    if (bNew3) {
      bNew3.textContent = '🛠 Buka Pemantauan Siswa';
      bNew3.className = 'btn primary';
    }
    if (bCont3) bCont3.hidden = true;
  } else if (u) {
    const hasSave1 = !!loadSave(1);
    if (bCont) {
      bCont.hidden = !hasSave1;
      bCont.textContent = '▶ Lanjutkan';
      bCont.className = 'btn primary';
    }
    if (bNew) {
      bNew.textContent = hasSave1 ? 'Ulang Kasus Baru' : 'Mulai Kasus Baru';
      bNew.className = hasSave1 ? 'btn ghost' : 'btn primary';
    }

    const hasSave2 = !!loadSave(2);
    if (bCont2) {
      bCont2.hidden = !hasSave2;
      bCont2.textContent = '▶ Lanjutkan';
      bCont2.className = 'btn primary';
    }
    if (bNew2) {
      bNew2.textContent = hasSave2 ? 'Ulang Kasus Baru' : 'Mulai Kasus Baru';
      bNew2.className = hasSave2 ? 'btn ghost' : 'btn primary';
    }

    const hasSave3 = !!loadSave(3);
    if (bCont3) {
      bCont3.hidden = !hasSave3;
      bCont3.textContent = '▶ Lanjutkan';
      bCont3.className = 'btn primary';
    }
    if (bNew3) {
      bNew3.textContent = hasSave3 ? 'Ulang Kasus Baru' : 'Mulai Kasus Baru';
      bNew3.className = hasSave3 ? 'btn ghost' : 'btn primary';
    }
  } else {
    if (bCont) {
      bCont.hidden = false;
      bCont.textContent = 'Masuk & Lanjutkan';
      bCont.className = 'btn primary';
    }
    if (bNew) {
      bNew.textContent = 'Daftar / Kasus Baru';
      bNew.className = 'btn ghost';
    }
    if (bCont2) bCont2.hidden = true;
    if (bNew2) {
      bNew2.textContent = 'Mulai Kasus 2';
      bNew2.className = 'btn primary';
    }
    if (bCont3) bCont3.hidden = true;
    if (bNew3) {
      bNew3.textContent = 'Mulai Kasus 3';
      bNew3.className = 'btn primary';
    }
  }

  if (bMenuAdmin) {
    bMenuAdmin.style.display = 'inline-flex';
  }
  if (bMenuSwitchAccount) {
    bMenuSwitchAccount.hidden = !u;
  }

  const updateCaseBadge = (caseId, elId) => {
    const el = $(elId);
    if (!el) return;
    if (!u || u.role === 'admin') {
      el.hidden = true;
      return;
    }
    const sv = loadSave(caseId);
    if (!sv || (!sv.done && !sv.score && !(sv.inv && sv.inv.length))) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    if (sv.done && sv.ending === 'sempurna') {
      el.className = 'case-progress-badge is-perfect';
      el.textContent = `✔ Tuntas Sempurna · ${sv.score || 0} Poin`;
    } else if (sv.done) {
      el.className = 'case-progress-badge is-done';
      el.textContent = `✔ Tuntas · ${sv.score || 0} Poin`;
    } else {
      el.className = 'case-progress-badge is-active';
      el.textContent = `⏳ Progres · ${sv.score || 0} Poin · ${sv.links ? sv.links.length : 0}/10 Tautan`;
    }
  };
  updateCaseBadge(1, '#case1Progress');
  updateCaseBadge(2, '#case2Progress');
  updateCaseBadge(3, '#case3Progress');
}

function showMenu() {
  $('#game').hidden = true;
  $('#admin').hidden = true;
  $('#menu').hidden = false;
  dlgHide();
  $('#layer').className = '';
  updateMenuUserChip();
}

function showAdminScreen() {
  const currentUser = Auth.getCurrentUser();
  if (!currentUser || currentUser.role !== 'admin') {
    window.location.href = '/admin-login.html';
    return;
  }

  window.location.href = '/admin.html';
}

/* ---------- FULLSCREEN & LANDSCAPE HANDLING ---------- */
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
}

async function forceLandscape() {
  try {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else if (document.documentElement.webkitRequestFullscreen) {
        await document.documentElement.webkitRequestFullscreen();
      }
    }
    if (screen.orientation && screen.orientation.lock) {
      await screen.orientation.lock('landscape');
    }
  } catch (e) {
    console.log('Orientation lock requested:', e);
  }
}

/* ---------- INISIALISASI GAME ---------- */
window.addEventListener('DOMContentLoaded', async () => {
  await Auth.init();

  const bForceLandscape = $('#bForceLandscape');
  if (bForceLandscape) bForceLandscape.onclick = forceLandscape;

  const bToggleFS = $('#bToggleFS');
  if (bToggleFS) bToggleFS.onclick = toggleFullscreen;

  const bGameFS = $('#bGameFS');
  if (bGameFS) bGameFS.onclick = toggleFullscreen;

  const bMenuSfx = $('#bMenuSfx');
  const bGameSfx = $('#bGameSfx');
  if (window.SFX) {
    SFX.syncButtons();
    if (bMenuSfx) bMenuSfx.onclick = () => SFX.toggleMute();
    if (bGameSfx) bGameSfx.onclick = () => SFX.toggleMute();
  }

  // Helper untuk memulai atau melanjutkan kasus tertentu (1 atau 2)
  const handleStartNewCase = (caseId) => {
    const u = Auth.getCurrentUser();
    if (u && u.role === 'admin') {
      showAdminScreen();
      return;
    }
    if (!u) {
      Auth.showModernAuthModal((loggedIn) => {
        const saved = extractCaseSave(Auth.getUserSaveData(loggedIn.username), caseId);
        if (saved && (saved.score > 0 || (saved.inv && saved.inv.length) || (saved.samples && saved.samples.length))) {
          if (confirm(`Akun @${loggedIn.username} memiliki data Kasus ${caseId} tersimpan (Skor: ${saved.score || 0} Poin). Lanjutkan penyelidikan sebelumnya? Klik OK untuk Lanjutkan, atau Cancel untuk Mulai Baru dari awal.`)) {
            startGame(false, caseId);
            return;
          }
        }
        startGame(true, caseId);
      }, 'user', 'register');
    } else {
      const saved = loadSave(caseId);
      if (saved && (saved.score > 0 || (saved.inv && saved.inv.length) || (saved.samples && saved.samples.length))) {
        if (confirm(`Mulai Kasus ${caseId} baru akan mereset progres Kasus ${caseId} Anda saat ini (Skor: ${saved.score || 0} Poin). Apakah Anda yakin ingin mengulang dari awal?`)) {
          startGame(true, caseId);
        }
      } else {
        startGame(true, caseId);
      }
    }
  };

  const handleContinueCase = (caseId) => {
    const u = Auth.getCurrentUser();
    if (u && u.role === 'admin') {
      showAdminScreen();
      return;
    }
    if (!u) {
      Auth.showModernAuthModal(() => startGame(false, caseId), 'user');
    } else {
      startGame(false, caseId);
    }
  };

  // Tombol Menu Utama Kasus 1 & Kasus 2
  const case1Door = $('#case1Door');
  if (case1Door) case1Door.onclick = () => $('#bNew').click();
  $('#bNew').onclick = () => handleStartNewCase(1);
  $('#bCont').onclick = () => handleContinueCase(1);

  const case2Door = $('#case2Door');
  if (case2Door) case2Door.onclick = () => {
    if (loadSave(2) && $('#bCont2') && !$('#bCont2').hidden) $('#bCont2').click();
    else if ($('#bNew2')) $('#bNew2').click();
  };
  const bNew2 = $('#bNew2');
  if (bNew2) bNew2.onclick = () => handleStartNewCase(2);
  const bCont2 = $('#bCont2');
  if (bCont2) bCont2.onclick = () => handleContinueCase(2);

  const case3Door = $('#case3Door');
  if (case3Door) case3Door.onclick = () => {
    if (loadSave(3) && $('#bCont3') && !$('#bCont3').hidden) $('#bCont3').click();
    else if ($('#bNew3')) $('#bNew3').click();
  };
  const bNew3 = $('#bNew3');
  if (bNew3) bNew3.onclick = () => handleStartNewCase(3);
  const bCont3 = $('#bCont3');
  if (bCont3) bCont3.onclick = () => handleContinueCase(3);

  $('#bHow').onclick = howTo;

  const escHtml = (str) => String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  function computeRankFromScore(bestScore) {
    let r = (typeof RANKS !== 'undefined' && RANKS[0]) ? RANKS[0][1] : 'Trainee';
    if (typeof RANKS !== 'undefined') {
      for (const [s, n] of RANKS) {
        if (bestScore >= s) r = n;
      }
    }
    return r;
  }

  function openBadgeCard() {
    if (window.SFX && SFX.click) SFX.click();
    const u = window.Auth ? Auth.getCurrentUser() : null;
    const fullName = (u && u.name) ? u.name : 'Investigator Tamu';
    const uname = (u && u.username) ? `@${u.username}` : '@tamu';
    const kelas = (u && u.kelas) ? u.kelas : 'Umum';

    const casesMeta = [
      { id: 1, title: 'Kasus 1: Halaman Empat Belas', topic: 'Asam-Basa & Titrasi' },
      { id: 2, title: 'Kasus 2: Tinta yang Menghilang', topic: 'Redoks & Sel Volta' },
      { id: 3, title: 'Kasus 3: Merah Vermilion', topic: 'Kesetimbangan & Karbon' }
    ];

    const saves = casesMeta.map((cm) => {
      const s = loadSave(cm.id);
      const score = s && typeof s.score === 'number' ? s.score : 0;
      const done = !!(s && s.done);
      return { ...cm, score, done, started: score > 0 || !!(s && ((s.inv && s.inv.length) || (s.samples && s.samples.length))) };
    });

    const totalScore = saves.reduce((acc, x) => acc + x.score, 0);
    const bestScore = Math.max(0, ...saves.map((x) => x.score));
    const doneCount = saves.filter((x) => x.done).length;
    const overallRank = computeRankFromScore(bestScore);

    const body = `
      <div class="badge-card">
        <div class="badge-head">
          <div class="badge-crest" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="44" height="44">
              <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="none" stroke="#c4a25f" stroke-width="2.5"/>
              <path d="M24 18h16M27 18v12l-9 16a3 3 0 0 0 2.6 4.5h22.8A3 3 0 0 0 46 46l-9-16V18" fill="none" stroke="#5ea8a0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 40h20" stroke="#c4a25f" stroke-width="2"/>
            </svg>
          </div>
          <div>
            <div class="badge-eyebrow">Agensi Investigasi Kimia Forensik · THE CHEMYSTERY</div>
            <div class="badge-name">${escHtml(fullName)}</div>
            <div class="badge-meta">${escHtml(uname)} · Kelas ${escHtml(kelas)}</div>
          </div>
        </div>
        <div class="badge-stats">
          <div class="badge-stat">
            <div class="badge-stat-k">Pangkat Investigator</div>
            <div class="badge-stat-v">${escHtml(overallRank)}</div>
          </div>
          <div class="badge-stat">
            <div class="badge-stat-k">Total Skor Gabungan</div>
            <div class="badge-stat-v">${totalScore} Poin</div>
          </div>
          <div class="badge-stat">
            <div class="badge-stat-k">Kasus Dituntaskan</div>
            <div class="badge-stat-v">${doneCount} / 3 Kasus</div>
          </div>
        </div>
        <div class="badge-cases">
          ${saves.map((c) => {
            const sealClass = c.done ? 'is-done' : (c.started ? 'is-prog' : '');
            const sealText = c.done ? '✓ TUNTAS' : (c.started ? '⏳ BERJALAN' : 'BELUM MULAI');
            return `
              <div class="badge-case-item ${c.done ? 'is-done' : ''}">
                <span class="badge-seal ${sealClass}">${sealText}</span>
                <div style="font-weight:700;font-size:.86rem;color:var(--cream)">${c.title}</div>
                <div style="font-size:.74rem;color:var(--muted)">${c.topic}</div>
                <div style="font-family:var(--f-mono);font-size:.78rem;color:var(--gold);margin-top:auto">Skor: ${c.score}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    const footer = `
      <button class="btn primary" id="bPrintBadge">🖨️ Cetak / Simpan PDF</button>
      <button class="btn" id="bCloseBadge">Tutup</button>
    `;
    modal('🏅 Kartu Lencana Investigator', body, footer, 'wide');
    const bp = $('#bPrintBadge');
    if (bp) bp.onclick = () => window.print();
    const bc = $('#bCloseBadge');
    if (bc) bc.onclick = closeModal;
  }
  window.openBadgeCard = openBadgeCard;

  async function openLeaderboard(selectedKelas = '') {
    if (window.SFX && SFX.click) SFX.click();
    const u = window.Auth ? Auth.getCurrentUser() : null;
    const kelasOptions = window.KELAS_OPTIONS || [];
    const renderBody = (entries, activeKelas, loading = false, errMsg = '') => {
      const myKelasBtn = (u && u.kelas)
        ? `<button class="btn sm ${activeKelas === u.kelas ? 'primary' : 'ghost'}" id="lbMyKelas">Kelas Saya (${escHtml(u.kelas)})</button>`
        : '';
      const rows = loading
        ? `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:18px">Memuat papan peringkat...</td></tr>`
        : errMsg
          ? `<tr><td colspan="5" style="text-align:center;color:var(--crimson);padding:18px">${escHtml(errMsg)}</td></tr>`
          : (!entries || !entries.length)
            ? `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:18px">Belum ada data investigator untuk filter ini.</td></tr>`
            : entries.map((e, idx) => {
                const pos = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
                const isMe = u && u.username === e.username;
                return `
                  <tr class="lb-row ${isMe ? 'is-me' : ''}">
                    <td class="lb-pos">${pos}</td>
                    <td>
                      <div class="lb-user">${escHtml(e.name)} ${isMe ? '<span style="color:var(--teal);font-size:.74rem">(Anda)</span>' : ''}</div>
                      <div class="lb-uname">@${escHtml(e.username)} · ${escHtml(e.rank)}</div>
                    </td>
                    <td><span class="lb-kelas">${escHtml(e.kelas || '-')}</span></td>
                    <td>
                      <div class="lb-cases">
                        <span class="lb-case-pill ${e.caseDone?.c1 ? 'is-done' : ''}">K1: ${e.caseScores?.c1 ?? 0}</span>
                        <span class="lb-case-pill ${e.caseDone?.c2 ? 'is-done' : ''}">K2: ${e.caseScores?.c2 ?? 0}</span>
                        <span class="lb-case-pill ${e.caseDone?.c3 ? 'is-done' : ''}">K3: ${e.caseScores?.c3 ?? 0}</span>
                      </div>
                    </td>
                    <td class="lb-score">${e.totalScore}</td>
                  </tr>
                `;
              }).join('');

      return `
        <div class="lb-toolbar">
          <div class="lb-filter">
            <label for="lbKelasSelect" style="font-size:.8rem;color:var(--muted)">Filter Kelas:</label>
            <select id="lbKelasSelect" class="lb-select">
              <option value="">Semua Kelas</option>
              ${kelasOptions.map((k) => `<option value="${k}" ${activeKelas === k ? 'selected' : ''}>${k}</option>`).join('')}
            </select>
            ${myKelasBtn}
          </div>
          <span class="mono" style="font-size:.74rem;color:var(--muted)">Peringkat berdasarkan Total Skor K1 + K2 + K3</span>
        </div>
        <div class="lb-wrap">
          <table class="lb-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Investigator</th>
                <th>Kelas</th>
                <th>Rincian Kasus</th>
                <th style="text-align:right">Total</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    };

    const showState = (entries, activeKelas, loading = false, errMsg = '') => {
      modal('🏆 Papan Peringkat Investigator', renderBody(entries, activeKelas, loading, errMsg), `<button class="btn" id="lbClose">Tutup</button>`, 'wide');
      const closeBtn = $('#lbClose');
      if (closeBtn) closeBtn.onclick = closeModal;
      const sel = $('#lbKelasSelect');
      if (sel) sel.onchange = () => openLeaderboard(sel.value);
      const mk = $('#lbMyKelas');
      if (mk && u && u.kelas) mk.onclick = () => openLeaderboard(u.kelas);
    };

    showState([], selectedKelas, true);
    if (window.location.protocol === 'file:') {
      showState([], selectedKelas, false, 'Halaman dibuka sebagai file lokal. Jalankan Flask dan buka http://127.0.0.1:5000/index.html.');
      return;
    }
    try {
      const qs = selectedKelas ? `?kelas=${encodeURIComponent(selectedKelas)}` : '';
      const res = await fetch(`/api/leaderboard${qs}`, { credentials: 'same-origin' });
      const raw = await res.text();
      let data = null;
      try {
        data = raw ? JSON.parse(raw) : null;
      } catch (parseErr) {
        data = null;
      }
      if (!res.ok || !data || !data.ok) {
        const msg = (data && data.error)
          ? data.error
          : (res.status === 404 || !data)
            ? 'Endpoint /api/leaderboard tidak ditemukan di server ini. Pastikan membuka aplikasi lewat server Flask (http://127.0.0.1:5000).'
            : `Gagal memuat papan peringkat (HTTP ${res.status}).`;
        showState([], selectedKelas, false, msg);
        return;
      }
      showState(data.entries || [], selectedKelas, false);
    } catch (err) {
      showState([], selectedKelas, false, 'Tidak dapat terhubung ke server Flask. Pastikan python app.py berjalan di http://127.0.0.1:5000.');
    }
  }

  const bLeaderboard = $('#bLeaderboard');
  if (bLeaderboard) bLeaderboard.onclick = () => openLeaderboard('');
  const bMenuBadge = $('#bMenuBadge');
  if (bMenuBadge) bMenuBadge.onclick = openBadgeCard;
  const bMenuMateri = $('#bMenuMateri');
  if (bMenuMateri) {
    bMenuMateri.onclick = () => {
      window.location.href = '/materi.html';
    };
  }
  const bMenuSandbox = $('#bMenuSandbox');
  if (bMenuSandbox) {
    bMenuSandbox.onclick = () => {
      if (window.openChemSandbox) window.openChemSandbox();
    };
  }

  const bMenuAdmin = $('#bMenuAdmin');
  if (bMenuAdmin) {
    bMenuAdmin.onclick = () => {
      window.location.href = '/admin-login.html';
    };
  }

  const bMenuSwitchAccount = $('#bMenuSwitchAccount');
  if (bMenuSwitchAccount) {
    bMenuSwitchAccount.onclick = () => {
      window.location.href = '/akun.html?mode=login';
    };
  }

  // Alihkan tautan autentikasi lama ke halaman akun yang terpisah.
  showMenu();
  const params = new URLSearchParams(window.location.search);
  const authAction = params.get('auth');
  if (authAction === 'login' || authAction === 'register') {
    window.location.replace(`/akun.html?mode=${authAction}`);
  } else if (authAction === 'admin') {
    window.location.replace('/admin-login.html');
  } else if (params.get('sandbox') === '1' && window.openChemSandbox) {
    window.openChemSandbox();
  }
});
