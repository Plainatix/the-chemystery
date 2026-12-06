/* ===================== TABEL PERIODIK INTERAKTIF 118 UNSUR (GAYA PERIODIC-TABLE.IO) ===================== */
(function() {
  const CATEGORIES = {
    nonmetal:   { label: 'Nonlogam Reaktif', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.16)' },
    noble:      { label: 'Gas Mulia', color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.17)' },
    alkali:     { label: 'Logam Alkali', color: '#f87171', bg: 'rgba(248, 113, 113, 0.17)' },
    alkaline:   { label: 'Alkali Tanah', color: '#fb923c', bg: 'rgba(251, 146, 60, 0.17)' },
    metalloid:  { label: 'Metaloid', color: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.17)' },
    halogen:    { label: 'Halogen', color: '#facc15', bg: 'rgba(250, 204, 21, 0.16)' },
    transition: { label: 'Logam Transisi', color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.15)' },
    post:       { label: 'Logam Pasca-Transisi', color: '#4ade80', bg: 'rgba(74, 222, 128, 0.15)' },
    lanthanide: { label: 'Lantanida', color: '#f472b6', bg: 'rgba(244, 114, 182, 0.16)' },
    actinide:   { label: 'Aktinida', color: '#fb7185', bg: 'rgba(251, 113, 133, 0.16)' }
  };

  const FORENSIC_NOTES = {
    1:  'Kasus 1 & 3: Ion H⁺ penentu pH asam kuat (H₂SO₄, HCl) dan penyusun senyawa organik.',
    6:  'Kasus 3: Tulang punggung senyawa karbon (Alkana, Alkena C=C, Ester −COO−).',
    7:  'Kasus 3: Gas N₂ & NO₂/N₂O₄ pada simulasi kesetimbangan & Asas Le Chatelier.',
    8:  'Kasus 1–3: Membentuk ion sulfat (SO₄²⁻), hipoklorit (ClO⁻), dan gugus fungsi oksigen.',
    11: 'Kasus 1: Nomor atom Na (Z = 11 → 2·8·1) menjadi digit ke-3 kode lemari bahan.',
    16: 'Kasus 1: Belerang (Z = 16 → 2·8·6, valensi 6) menjadi digit ke-1 kode lemari & inti ion SO₄²⁻.',
    17: 'Kasus 1 & 2: Klorin (Z = 17 → 2·8·7, gol VIIA) terdeteksi via AgCl dan reduksi pemutih ClO⁻.',
    19: 'Kasus 1 & 2: Ion K⁺ dalam pereaksi KI (uji Pb²⁺) dan jembatan garam KNO₃.',
    25: 'Kasus 2: Mangan dalam KMnO₄ ungu (+7) yang meluntur jadi Mn²⁺ (+2) saat bertemu reduktor.',
    26: 'Kasus 2: Besi (Fe) dalam tinta empedu besi & elektroda Deret Volta (−0,44 V).',
    29: 'Kasus 2: Tembaga (Cu, E° = +0,34 V) sebagai Katoda pasangan Zn pada Sel Volta brankas.',
    30: 'Kasus 2: Seng (Zn, E° = −0,76 V) sebagai Anoda pasangan Cu pada Sel Volta brankas.',
    35: 'Kasus 3: Bromin (Br₂) berwarna cokelat untuk menguji ikatan rangkap Alkena (C=C).',
    47: 'Kasus 1 & 2: Perak (Ag⁺) dalam AgNO₃ membentuk endapan putih AgCl dengan ion Cl⁻.',
    53: 'Kasus 1 & 2: Iodin (I⁻) membentuk endapan kuning PbI₂ dengan Pb²⁺ dan biru dengan amilum.',
    56: 'Kasus 1: Barium (Ba²⁺) dalam BaCl₂ membentuk endapan putih BaSO₄ dengan SO₄²⁻.',
    80: 'Kasus 3: Raksa (Hg) dalam pigmen merah Vermilion (HgS, raksa(II) sulfida).',
    82: 'Kasus 1: Timbal (Pb²⁺) mengendap kuning dengan KI, bukti asam aki bekas!'
  };

  // [Z, Simbol, Nama Indonesia, Massa Atom Ar, Row, Col, Kategori, Wujud, Konfigurasi Singkat]
  const ELEMENTS = [
    [1,'H','Hidrogen','1,008',1,1,'nonmetal','Gas','1'],
    [2,'He','Helium','4,003',1,18,'noble','Gas','2'],
    [3,'Li','Litium','6,94',2,1,'alkali','Padat','2·1'],
    [4,'Be','Berilium','9,012',2,2,'alkaline','Padat','2·2'],
    [5,'B','Boron','10,81',2,13,'metalloid','Padat','2·3'],
    [6,'C','Karbon','12,011',2,14,'nonmetal','Padat','2·4'],
    [7,'N','Nitrogen','14,007',2,15,'nonmetal','Gas','2·5'],
    [8,'O','Oksigen','15,999',2,16,'nonmetal','Gas','2·6'],
    [9,'F','Fluorin','18,998',2,17,'halogen','Gas','2·7'],
    [10,'Ne','Neon','20,180',2,18,'noble','Gas','2·8'],
    [11,'Na','Natrium','22,990',3,1,'alkali','Padat','2·8·1'],
    [12,'Mg','Magnesium','24,305',3,2,'alkaline','Padat','2·8·2'],
    [13,'Al','Aluminium','26,982',3,13,'post','Padat','2·8·3'],
    [14,'Si','Silikon','28,085',3,14,'metalloid','Padat','2·8·4'],
    [15,'P','Fosforus','30,974',3,15,'nonmetal','Padat','2·8·5'],
    [16,'S','Belerang','32,06',3,16,'nonmetal','Padat','2·8·6'],
    [17,'Cl','Klorin','35,45',3,17,'halogen','Gas','2·8·7'],
    [18,'Ar','Argon','39,948',3,18,'noble','Gas','2·8·8'],
    [19,'K','Kalium','39,098',4,1,'alkali','Padat','2·8·8·1'],
    [20,'Ca','Kalsium','40,078',4,2,'alkaline','Padat','2·8·8·2'],
    [21,'Sc','Skandium','44,956',4,3,'transition','Padat','2·8·9·2'],
    [22,'Ti','Titanium','47,867',4,4,'transition','Padat','2·8·10·2'],
    [23,'V','Vanadium','50,942',4,5,'transition','Padat','2·8·11·2'],
    [24,'Cr','Kromium','51,996',4,6,'transition','Padat','2·8·13·1'],
    [25,'Mn','Mangan','54,938',4,7,'transition','Padat','2·8·13·2'],
    [26,'Fe','Besi','55,845',4,8,'transition','Padat','2·8·14·2'],
    [27,'Co','Kobalt','58,933',4,9,'transition','Padat','2·8·15·2'],
    [28,'Ni','Nikel','58,693',4,10,'transition','Padat','2·8·16·2'],
    [29,'Cu','Tembaga','63,546',4,11,'transition','Padat','2·8·18·1'],
    [30,'Zn','Seng','65,38',4,12,'transition','Padat','2·8·18·2'],
    [31,'Ga','Galium','69,723',4,13,'post','Padat','2·8·18·3'],
    [32,'Ge','Germanium','72,630',4,14,'metalloid','Padat','2·8·18·4'],
    [33,'As','Arsenik','74,922',4,15,'metalloid','Padat','2·8·18·5'],
    [34,'Se','Selenium','78,971',4,16,'nonmetal','Padat','2·8·18·6'],
    [35,'Br','Bromin','79,904',4,17,'halogen','Cair','2·8·18·7'],
    [36,'Kr','Kripton','83,798',4,18,'noble','Gas','2·8·18·8'],
    [37,'Rb','Rubidium','85,468',5,1,'alkali','Padat','2·8·18·8·1'],
    [38,'Sr','Stronsium','87,62',5,2,'alkaline','Padat','2·8·18·8·2'],
    [39,'Y','Itrium','88,906',5,3,'transition','Padat','2·8·18·9·2'],
    [40,'Zr','Zirkonium','91,224',5,4,'transition','Padat','2·8·18·10·2'],
    [41,'Nb','Niobium','92,906',5,5,'transition','Padat','2·8·18·12·1'],
    [42,'Mo','Molibdenum','95,95',5,6,'transition','Padat','2·8·18·13·1'],
    [43,'Tc','Teknesium','[98]',5,7,'transition','Padat','2·8·18·13·2'],
    [44,'Ru','Rutenium','101,07',5,8,'transition','Padat','2·8·18·15·1'],
    [45,'Rh','Rodium','102,91',5,9,'transition','Padat','2·8·18·16·1'],
    [46,'Pd','Paladium','106,42',5,10,'transition','Padat','2·8·18·18'],
    [47,'Ag','Perak','107,87',5,11,'transition','Padat','2·8·18·18·1'],
    [48,'Cd','Kadmium','112,41',5,12,'transition','Padat','2·8·18·18·2'],
    [49,'In','Indium','114,82',5,13,'post','Padat','2·8·18·18·3'],
    [50,'Sn','Timah','118,71',5,14,'post','Padat','2·8·18·18·4'],
    [51,'Sb','Antimon','121,76',5,15,'metalloid','Padat','2·8·18·18·5'],
    [52,'Te','Telurium','127,60',5,16,'metalloid','Padat','2·8·18·18·6'],
    [53,'I','Iodin','126,90',5,17,'halogen','Padat','2·8·18·18·7'],
    [54,'Xe','Xenon','131,29',5,18,'noble','Gas','2·8·18·18·8'],
    [55,'Cs','Sesium','132,91',6,1,'alkali','Padat','2·8·18·18·8·1'],
    [56,'Ba','Barium','137,33',6,2,'alkaline','Padat','2·8·18·18·8·2'],
    [57,'La','Lantanum','138,91',9,3,'lanthanide','Padat','2·8·18·18·9·2'],
    [58,'Ce','Serium','140,12',9,4,'lanthanide','Padat','2·8·18·19·9·2'],
    [59,'Pr','Praseodimium','140,91',9,5,'lanthanide','Padat','2·8·18·21·8·2'],
    [60,'Nd','Neodimium','144,24',9,6,'lanthanide','Padat','2·8·18·22·8·2'],
    [61,'Pm','Prometium','[145]',9,7,'lanthanide','Padat','2·8·18·23·8·2'],
    [62,'Sm','Samarium','150,36',9,8,'lanthanide','Padat','2·8·18·24·8·2'],
    [63,'Eu','Europium','151,96',9,9,'lanthanide','Padat','2·8·18·25·8·2'],
    [64,'Gd','Gadolinium','157,25',9,10,'lanthanide','Padat','2·8·18·25·9·2'],
    [65,'Tb','Terbium','158,93',9,11,'lanthanide','Padat','2·8·18·27·8·2'],
    [66,'Dy','Disprosium','162,50',9,12,'lanthanide','Padat','2·8·18·28·8·2'],
    [67,'Ho','Holmium','164,93',9,13,'lanthanide','Padat','2·8·18·29·8·2'],
    [68,'Er','Erbium','167,26',9,14,'lanthanide','Padat','2·8·18·30·8·2'],
    [69,'Tm','Tulium','168,93',9,15,'lanthanide','Padat','2·8·18·31·8·2'],
    [70,'Yb','Iterbium','173,05',9,16,'lanthanide','Padat','2·8·18·32·8·2'],
    [71,'Lu','Lutesium','174,97',9,17,'lanthanide','Padat','2·8·18·32·9·2'],
    [72,'Hf','Hafnium','178,49',6,4,'transition','Padat','2·8·18·32·10·2'],
    [73,'Ta','Tantalum','180,95',6,5,'transition','Padat','2·8·18·32·11·2'],
    [74,'W','Wolfram','183,84',6,6,'transition','Padat','2·8·18·32·12·2'],
    [75,'Re','Renium','186,21',6,7,'transition','Padat','2·8·18·32·13·2'],
    [76,'Os','Osmium','190,23',6,8,'transition','Padat','2·8·18·32·14·2'],
    [77,'Ir','Iridium','192,22',6,9,'transition','Padat','2·8·18·32·15·2'],
    [78,'Pt','Platina','195,08',6,10,'transition','Padat','2·8·18·32·17·1'],
    [79,'Au','Emas','196,97',6,11,'transition','Padat','2·8·18·32·18·1'],
    [80,'Hg','Raksa','200,59',6,12,'transition','Cair','2·8·18·32·18·2'],
    [81,'Tl','Talium','204,38',6,13,'post','Padat','2·8·18·32·18·3'],
    [82,'Pb','Timbal','207,2',6,14,'post','Padat','2·8·18·32·18·4'],
    [83,'Bi','Bismut','208,98',6,15,'post','Padat','2·8·18·32·18·5'],
    [84,'Po','Polonium','[209]',6,16,'post','Padat','2·8·18·32·18·6'],
    [85,'At','Astatin','[210]',6,17,'metalloid','Padat','2·8·18·32·18·7'],
    [86,'Rn','Radon','[222]',6,18,'noble','Gas','2·8·18·32·18·8'],
    [87,'Fr','Fransium','[223]',7,1,'alkali','Padat','2·8·18·32·18·8·1'],
    [88,'Ra','Radium','[226]',7,2,'alkaline','Padat','2·8·18·32·18·8·2'],
    [89,'Ac','Aktinium','[227]',10,3,'actinide','Padat','2·8·18·32·18·9·2'],
    [90,'Th','Torium','232,04',10,4,'actinide','Padat','2·8·18·32·18·10·2'],
    [91,'Pa','Protaktinium','231,04',10,5,'actinide','Padat','2·8·18·32·20·9·2'],
    [92,'U','Uranium','238,03',10,6,'actinide','Padat','2·8·18·32·21·9·2'],
    [93,'Np','Neptunium','[237]',10,7,'actinide','Padat','2·8·18·32·22·9·2'],
    [94,'Pu','Plutonium','[244]',10,8,'actinide','Padat','2·8·18·32·24·8·2'],
    [95,'Am','Amerisium','[243]',10,9,'actinide','Padat','2·8·18·32·25·8·2'],
    [96,'Cm','Kurium','[247]',10,10,'actinide','Padat','2·8·18·32·25·9·2'],
    [97,'Bk','Berkelium','[247]',10,11,'actinide','Padat','2·8·18·32·27·8·2'],
    [98,'Cf','Kalifornium','[251]',10,12,'actinide','Padat','2·8·18·32·28·8·2'],
    [99,'Es','Einsteinium','[252]',10,13,'actinide','Padat','2·8·18·32·29·8·2'],
    [100,'Fm','Fermium','[257]',10,14,'actinide','Padat','2·8·18·32·30·8·2'],
    [101,'Md','Mendelevium','[258]',10,15,'actinide','Padat','2·8·18·32·31·8·2'],
    [102,'No','Nobelium','[259]',10,16,'actinide','Padat','2·8·18·32·32·8·2'],
    [103,'Lr','Lawrensium','[266]',10,17,'actinide','Padat','2·8·18·32·32·8·3'],
    [104,'Rf','Rutherfordium','[267]',7,4,'transition','Padat','2·8·18·32·32·10·2'],
    [105,'Db','Dubnium','[268]',7,5,'transition','Padat','2·8·18·32·32·11·2'],
    [106,'Sg','Seaborgium','[269]',7,6,'transition','Padat','2·8·18·32·32·12·2'],
    [107,'Bh','Bohrium','[270]',7,7,'transition','Padat','2·8·18·32·32·13·2'],
    [108,'Hs','Hasium','[277]',7,8,'transition','Padat','2·8·18·32·32·14·2'],
    [109,'Mt','Meitnerium','[278]',7,9,'transition','Padat','2·8·18·32·32·15·2'],
    [110,'Ds','Darmstadtium','[281]',7,10,'transition','Padat','2·8·18·32·32·17·1'],
    [111,'Rg','Roentgenium','[282]',7,11,'transition','Padat','2·8·18·32·32·18·1'],
    [112,'Cn','Kopernisium','[285]',7,12,'transition','Cair','2·8·18·32·32·18·2'],
    [113,'Nh','Nihonium','[286]',7,13,'post','Padat','2·8·18·32·32·18·3'],
    [114,'Fl','Flerovium','[289]',7,14,'post','Padat','2·8·18·32·32·18·4'],
    [115,'Mc','Moskovium','[290]',7,15,'post','Padat','2·8·18·32·32·18·5'],
    [116,'Lv','Livermorium','[293]',7,16,'post','Padat','2·8·18·32·32·18·6'],
    [117,'Ts','Tenesin','[294]',7,17,'halogen','Padat','2·8·18·32·32·18·7'],
    [118,'Og','Oganeson','[294]',7,18,'noble','Gas','2·8·18·32·32·18·8']
  ];

  function getPeriodAndGroup(el) {
    const [, , , , row, col, cat] = el;
    const periode = row <= 7 ? row : (row === 9 ? 6 : 7);
    if (cat === 'lanthanide') return `Periode 6 · Deret Lantanida (Golongan IIIB)`;
    if (cat === 'actinide') return `Periode 7 · Deret Aktinida (Golongan IIIB)`;
    const groupNames = {
      1: 'IA (1)', 2: 'IIA (2)', 3: 'IIIB (3)', 4: 'IVB (4)', 5: 'VB (5)', 6: 'VIB (6)',
      7: 'VIIB (7)', 8: 'VIIIB (8)', 9: 'VIIIB (9)', 10: 'VIIIB (10)', 11: 'IB (11)', 12: 'IIB (12)',
      13: 'IIIA (13)', 14: 'IVA (14)', 15: 'VA (15)', 16: 'VIA (16)', 17: 'VIIA (17)', 18: 'VIIIA (18)'
    };
    return `Periode ${periode} · Golongan ${groupNames[col] || col}`;
  }

  function buildAtomCenterStage(selEl, catMeta) {
    const [z, sym, name, mass, , , , , shellsStr] = selEl;
    const shellArr = shellsStr.split('·').map(n => parseInt(n, 10)).filter(Boolean);
    const valensi = shellArr[shellArr.length - 1] || z;
    const numericMass = parseFloat(String(mass).replace('[', '').replace(']', '').replace(',', '.')) || z * 2;
    const massNum = Math.round(numericMass);
    const neutrons = Math.max(0, massNum - z);

    // Visual nucleon cluster (protons + neutrons) proportional to Z & N, capped for visual clarity
    const totalVisNucleons = Math.min(26, Math.max(1, z + neutrons));
    const visProtons = Math.max(1, Math.round((z / Math.max(1, z + neutrons)) * totalVisNucleons));
    const nucleons = [];
    for (let i = 0; i < totalVisNucleons; i++) {
      const angle = i * 2.39996; // golden angle spiral
      const rad = i === 0 ? 0 : Math.min(9.5, 2.1 * Math.sqrt(i));
      const nx = 78 + rad * Math.cos(angle);
      const ny = 78 + rad * Math.sin(angle);
      const isProton = i < visProtons;
      nucleons.push(`<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${totalVisNucleons > 12 ? 2.4 : 3.2}" fill="${isProton ? '#f87171' : '#94a3b8'}" stroke="#090e18" stroke-width="0.45"/>`);
    }

    const nShells = shellArr.length;
    const minR = nShells <= 2 ? 26 : 20;
    const maxR = 66;
    const orbitsHtml = shellArr.map((count, sIdx) => {
      const r = nShells === 1 ? 42 : minR + ((sIdx + 1) / nShells) * (maxR - minR);
      const isValence = sIdx === nShells - 1;
      const dur = (5.5 + sIdx * 2.8).toFixed(1);
      const dir = sIdx % 2 === 0 ? 'normal' : 'reverse';
      const eR = count > 20 ? 1.85 : count > 10 ? 2.3 : 3.0;
      const eColor = isValence ? '#facc15' : '#38bdf8';

      const electrons = Array.from({ length: count }, (_, eIdx) => {
        const theta = (2 * Math.PI * eIdx) / count;
        const ex = 78 + r * Math.cos(theta);
        const ey = 78 + r * Math.sin(theta);
        return `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${eR}" fill="${eColor}" ${isValence ? 'class="pt-atom-valence-dot"' : ''}/>`;
      }).join('');

      return `
        <circle cx="78" cy="78" r="${r.toFixed(1)}" fill="none" stroke="${isValence ? 'rgba(250,204,21,.42)' : 'rgba(82,184,172,.28)'}" stroke-width="${isValence ? '1.15' : '0.85'}" stroke-dasharray="3 2.5"/>
        <g class="pt-atom-orbit" style="animation-duration:${dur}s;animation-direction:${dir}">
          ${electrons}
        </g>
      `;
    }).join('');

    return `
      <div class="pt-atom-stage" style="--pt-c:${catMeta.color}">
        <div class="pt-atom-canvas-wrap">
          <svg viewBox="0 0 156 156" class="pt-atom-svg" role="img" aria-label="Animasi model atom Bohr ${name} dengan ${z} proton dan ${z} elektron">
            <defs>
              <radialGradient id="ptCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="${catMeta.color}" stop-opacity=".38"/>
                <stop offset="100%" stop-color="${catMeta.color}" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="78" cy="78" r="22" fill="url(#ptCoreGlow)"/>
            ${orbitsHtml}
            <g class="pt-atom-nucleus">${nucleons.join('')}</g>
          </svg>
        </div>
        <div class="pt-atom-info">
          <div class="pt-atom-head">
            <span class="pt-atom-title">⚛️ Atom ${name} (${sym})</span>
            <span class="pt-atom-tag mono">Z = ${z} · A ≈ ${massNum}</span>
          </div>
          <div class="pt-atom-counts">
            <span class="pt-cnt pt-cnt--p"><b>${z}</b> Proton (p⁺)</span>
            <span class="pt-cnt pt-cnt--n"><b>${neutrons}</b> Neutron (n⁰)</span>
            <span class="pt-cnt pt-cnt--e"><b>${z}</b> Elektron (e⁻)</span>
          </div>
          <div class="pt-atom-shells mono">
            Kulit (${nShells}): <b>${shellsStr}</b> · Valensi: <b style="color:#facc15">${valensi}</b>
          </div>
          <div class="pt-atom-sub">Klik unsur lain di tabel untuk melihat orbit proton &amp; elektronnya bergerak langsung.</div>
        </div>
      </div>
    `;
  }

  window.renderPeriodicTableWidget = function(host) {
    if (!host || host.dataset.ptMounted) return;
    host.dataset.ptMounted = '1';

    let selectedZ = 16; // Default Belerang (S) — relevan dengan Kasus 1
    let activeCat = 'all';

    const buildTopCardsHTML = (selEl) => {
      const [z, sym, name, mass, , , cat, state, shells] = selEl;
      const catMeta = CATEGORIES[cat];
      const valensi = shells.split('·').pop();
      const forensic = FORENSIC_NOTES[z];
      return `
        <!-- KIRI: KARTU ANATOMI CARA MEMBACA KOTAK UNSUR -->
        <div class="pt-anatomy-card">
          <div class="pt-anatomy-title">🔍 Cara Membaca Kotak Unsur (Seperti periodic-table.io)</div>
          <div class="pt-anatomy-demo">
            <div class="pt-sample-tile" style="border-color:${catMeta.color};background:${catMeta.bg}">
              <div class="pt-sample-top">
                <span class="pt-sample-z">${z}</span>
                <span class="pt-sample-shells">${shells}</span>
              </div>
              <div class="pt-sample-sym" style="color:${catMeta.color}">${sym}</div>
              <div class="pt-sample-name">${name}</div>
              <div class="pt-sample-mass">${mass}</div>
            </div>

            <ul class="pt-callout-list">
              <li><span class="pt-badge-num">1</span><div><b>${z} — Nomor Atom (Z):</b> Jumlah proton di inti atom (= jumlah elektron pada atom netral).</div></li>
              <li><span class="pt-badge-num">2</span><div><b>${shells} — Susunan Elektron per Kulit:</b> Angka terakhir (<b>${valensi}</b>) adalah <b>elektron valensi</b>.</div></li>
              <li><span class="pt-badge-num">3</span><div><b>${sym} — Lambang Unsur:</b> Singkatan resmi internasional (IUPAC) dari nama unsur.</div></li>
              <li><span class="pt-badge-num">4</span><div><b>${name} — Nama Unsur (B. Indonesia):</b> Identitas unsur dalam Bahasa Indonesia.</div></li>
              <li><span class="pt-badge-num">5</span><div><b>${mass} — Massa Atom Relatif (A<sub>r</sub>):</b> Massa rata-rata atom; dibulatkan menjadi <b>Nomor Massa (A)</b> untuk mencari neutron (<code>n = A − Z</code>).</div></li>
              <li><span class="pt-badge-num">6</span><div><b>Warna Kotak — Kategori:</b> Menunjukkan kelompok sifat unsur (<b>${catMeta.label}</b>).</div></li>
            </ul>
          </div>
        </div>

        <!-- KANAN: KARTU DETAIL UNSUR YANG DIKLIK -->
        <div class="pt-inspector-card" style="border-color:${catMeta.color}">
          <div class="pt-inspector-head">
            <span class="pt-inspector-cat" style="color:${catMeta.color};border-color:${catMeta.color}">${catMeta.label}</span>
            <span class="pt-inspector-state">${state} (suhu kamar)</span>
          </div>
          <div class="pt-inspector-main">
            <div class="pt-inspector-sym" style="color:${catMeta.color}">${sym}</div>
            <div>
              <div class="pt-inspector-name">${name} <span class="mono">(Z = ${z})</span></div>
              <div class="pt-inspector-pos">${getPeriodAndGroup(selEl)}</div>
            </div>
          </div>
          <div class="pt-inspector-stats">
            <div><span>Massa Atom (A<sub>r</sub>)</span><b>${mass}</b></div>
            <div><span>Konfigurasi Kulit</span><b>${shells}</b></div>
            <div><span>Elektron Valensi</span><b>${valensi}</b></div>
          </div>
          ${forensic ? `<div class="pt-forensic-note">🔎 <b>Catatan Forensik Game:</b> ${forensic}</div>` : `<div class="pt-forensic-note" style="opacity:.82">💡 Klik kotak unsur mana saja pada tabel di bawah untuk memeriksa data atomnya.</div>`}
        </div>
      `;
    };

    const initialEl = ELEMENTS.find(e => e[0] === selectedZ) || ELEMENTS[15];
    host.innerHTML = `
      <div class="pt-anatomy-layout" data-pt-top>${buildTopCardsHTML(initialEl)}</div>

      <!-- LEGEND KATEGORI WARNA -->
      <div class="pt-legend" role="group" aria-label="Filter kategori unsur">
        <button type="button" class="pt-legend-btn is-active" data-ptcat="all">Semua (118)</button>
        ${Object.entries(CATEGORIES).map(([k, v]) => `
          <button type="button" class="pt-legend-btn" data-ptcat="${k}">
            <span class="pt-legend-dot" style="background:${v.color}"></span>${v.label}
          </button>
        `).join('')}
      </div>

      <!-- TABEL PERIODIK 18 KOLOM (DI-RENDER SEKALI AGAR TIDAK RESET SCROLL) -->
      <div class="pt-scroll-hint">↔ Geser tabel ke kiri/kanan pada layar kecil untuk melihat semua 18 golongan</div>
      <div class="pt-scroll-wrap">
        <div class="pt-grid" role="grid" aria-label="Tabel Periodik Unsur Kimia">
          ${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(c => {
            const golRoman = {1:'IA',2:'IIA',3:'IIIB',4:'IVB',5:'VB',6:'VIB',7:'VIIB',8:'VIIIB',9:'VIIIB',10:'VIIIB',11:'IB',12:'IIB',13:'IIIA',14:'IVA',15:'VA',16:'VIA',17:'VIIA',18:'VIIIA'}[c];
            return `<div class="pt-col-hdr" style="grid-row:1;grid-column:${c + 1}"><b>${c}</b><small>${golRoman}</small></div>`;
          }).join('')}
          ${[1,2,3,4,5,6,7].map(r => `<div class="pt-row-hdr" style="grid-row:${r + 1};grid-column:1">P${r}</div>`).join('')}
          <div class="pt-atom-slot" data-pt-atom>${buildAtomCenterStage(initialEl, CATEGORIES[initialEl[6]])}</div>
          <div class="pt-series-marker" style="grid-row:7;grid-column:4">57–71<br><small>La–Lu</small></div>
          <div class="pt-series-marker" style="grid-row:8;grid-column:4">89–103<br><small>Ac–Lr</small></div>
          <div class="pt-row-hdr pt-row-hdr--series" style="grid-row:10;grid-column:1 / span 3">Lantanida</div>
          <div class="pt-row-hdr pt-row-hdr--series" style="grid-row:11;grid-column:1 / span 3">Aktinida</div>
          ${ELEMENTS.map(el => {
            const [ez, esym, ename, emass, erow, ecol, ecat] = el;
            const cm = CATEGORIES[ecat];
            const isSel = ez === selectedZ;
            return `
              <button type="button"
                class="pt-cell ${isSel ? 'is-selected' : ''}"
                data-ptz="${ez}"
                data-ptcat-item="${ecat}"
                title="${ez} ${esym} — ${ename} (Ar ${emass})"
                style="grid-row:${erow + 1};grid-column:${ecol + 1};--pt-c:${cm.color};--pt-bg:${cm.bg}">
                <span class="pt-cell-z">${ez}</span>
                <strong class="pt-cell-sym">${esym}</strong>
                <span class="pt-cell-name">${ename}</span>
                <span class="pt-cell-mass">${emass}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const topHost = host.querySelector('[data-pt-top]');
    const atomSlot = host.querySelector('[data-pt-atom]');
    const cells = host.querySelectorAll('[data-ptz]');
    const legendBtns = host.querySelectorAll('[data-ptcat]');

    const updateSelection = (newZ) => {
      selectedZ = newZ;
      const selEl = ELEMENTS.find(e => e[0] === selectedZ) || ELEMENTS[15];
      const catMeta = CATEGORIES[selEl[6]];
      if (topHost) topHost.innerHTML = buildTopCardsHTML(selEl);
      if (atomSlot) atomSlot.innerHTML = buildAtomCenterStage(selEl, catMeta);
      cells.forEach(cell => {
        cell.classList.toggle('is-selected', Number(cell.dataset.ptz) === selectedZ);
      });
    };

    const updateFilter = (cat) => {
      activeCat = cat;
      legendBtns.forEach(b => b.classList.toggle('is-active', b.dataset.ptcat === activeCat));
      cells.forEach(cell => {
        cell.classList.toggle('is-dimmed', activeCat !== 'all' && cell.dataset.ptcatItem !== activeCat);
      });
    };

    cells.forEach(btn => {
      btn.addEventListener('click', () => {
        updateSelection(Number(btn.dataset.ptz));
        // Sinkronkan juga input kalkulator Bohr jika Z <= 36
        const slide = host.closest('.materi-slide, .materi-full-module') || document;
        const bohrInp = slide.querySelector('[data-tool="bohr"] input[type="number"]');
        if (bohrInp && selectedZ <= 36) {
          bohrInp.value = String(selectedZ);
          bohrInp.dispatchEvent(new Event('input'));
        }
      });
    });

    legendBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        updateFilter(btn.dataset.ptcat);
      });
    });
  };
})();
