/* ===================== LAB BEBAS (SANDBOX PRAKTIKUM KIMIA) ===================== */
(function() {
  const SOLUTIONS = {
    h2so4: { name: 'Asam Sulfat (H₂SO₄ 1,0 M)', ph: 0.3, color: '#cfe8ef', ions: ['H⁺', 'SO₄²⁻'] },
    hcl:   { name: 'Asam Klorida (HCl 1,0 M)', ph: 0.0, color: '#d7edf2', ions: ['H⁺', 'Cl⁻'] },
    ch3cooh: { name: 'Asam Asetat (CH₃COOH 0,1 M)', ph: 2.9, color: '#e4eef0', ions: ['CH₃COOH', 'H⁺', 'CH₃COO⁻'] },
    naoh:  { name: 'Natrium Hidroksida (NaOH 1,0 M)', ph: 14.0, color: '#d6ebf5', ions: ['Na⁺', 'OH⁻'] },
    pbno3: { name: 'Timbal(II) Nitrat (Pb(NO₃)₂ 0,1 M)', ph: 5.5, color: '#dce6ee', ions: ['Pb²⁺', 'NO₃⁻'] },
    fecl3: { name: 'Besi(III) Klorida (FeCl₃ 0,1 M)', ph: 2.5, color: '#d9a441', ions: ['Fe³⁺', 'Cl⁻'] },
    cuso4: { name: 'Tembaga(II) Sulfat (CuSO₄ 0,1 M)', ph: 4.5, color: '#3b82f6', ions: ['Cu²⁺', 'SO₄²⁻'] }
  };

  const REAGENTS = [
    { id: 'univ', label: '🌈 Indikator Universal' },
    { id: 'pp',   label: '🩷 Fenolftalein (PP)' },
    { id: 'mo',   label: '🟠 Metil Jingga (MO)' },
    { id: 'btb',  label: '🔵 Bromtimol Biru (BTB)' },
    { id: 'bacl2', label: '🧪 BaCl₂ (Uji SO₄²⁻)' },
    { id: 'agno3', label: '💧 AgNO₃ (Uji Cl⁻)' },
    { id: 'ki',   label: '🟡 KI (Uji Pb²⁺ / Fe³⁺)' },
    { id: 'naoh_r', label: '⚗️ NaOH (Uji Kation)' }
  ];

  function evaluateMix(solId, reagId) {
    const sol = SOLUTIONS[solId];
    const ph = sol.ph;

    if (reagId === 'univ') {
      const col = ph < 2 ? '#dc2626' : ph < 5 ? '#f97316' : ph < 6.5 ? '#eab308' : ph <= 8 ? '#22c55e' : '#7c3aed';
      return {
        liq: col, ppt: null,
        obs: `Indikator Universal berubah warna pada pH ≈ ${String(ph).replace('.', ',')}.`,
        eq: ph < 7 ? 'HIn(aq) + H₂O ⇌ H₃O⁺ + In⁻ (dominan bentuk asam)' : 'In⁻ terdeprotonasi pada konsentrasi OH⁻ tinggi'
      };
    }
    if (reagId === 'pp') {
      const pink = ph >= 8.2;
      return {
        liq: pink ? '#e04a9a' : sol.color, ppt: null,
        obs: pink ? 'Larutan berubah merah muda/magenta pekat (trayek PP 8,2–10,0).' : 'Larutan tidak berubah warna merah muda (tetap pada warna asal) karena pH < 8,2.',
        eq: 'H₂PP(tak berwarna) + 2OH⁻ → PP²⁻(merah muda) + 2H₂O'
      };
    }
    if (reagId === 'mo') {
      const col = ph < 3.1 ? '#ef4444' : ph < 4.4 ? '#f97316' : '#facc15';
      return {
        liq: col, ppt: null,
        obs: ph < 3.1 ? 'Merah cerah (pH < 3,1).' : ph < 4.4 ? 'Jingga transisi (3,1–4,4).' : 'Kuning (pH > 4,4).',
        eq: 'Trayek perubahan warna Metil Jingga: pH 3,1 (merah) – 4,4 (kuning).'
      };
    }
    if (reagId === 'btb') {
      const col = ph < 6.0 ? '#eab308' : ph <= 7.6 ? '#22c55e' : '#2563eb';
      return {
        liq: col, ppt: null,
        obs: ph < 6.0 ? 'Kuning (suasana asam, pH < 6,0).' : ph <= 7.6 ? 'Hijau (netral, 6,0–7,6).' : 'Biru pekat (suasana basa, pH > 7,6).',
        eq: 'Trayek Bromtimol Biru: pH 6,0 (kuning) – 7,6 (biru).'
      };
    }
    if (reagId === 'bacl2') {
      if (solId === 'h2so4' || solId === 'cuso4') {
        return { liq: sol.color, ppt: '#f8fafc', obs: 'Terbentuk endapan putih pekat BaSO₄ yang tidak larut! Positif ion sulfat (SO₄²⁻).', eq: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s) ↓' };
      }
      return { liq: sol.color, ppt: null, obs: 'Tidak terbentuk endapan. Tidak ada ion SO₄²⁻.', eq: 'Tidak ada reaksi pengendapan.' };
    }
    if (reagId === 'agno3') {
      if (solId === 'hcl' || solId === 'fecl3') {
        return { liq: sol.color, ppt: '#f1f5f9', obs: 'Terbentuk endapan putih menggumpal AgCl! Positif ion klorida (Cl⁻).', eq: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s) ↓' };
      }
      if (solId === 'naoh') {
        return { liq: sol.color, ppt: '#78553a', obs: 'Terbentuk endapan cokelat Ag₂O dalam suasana basa kuat.', eq: '2Ag⁺(aq) + 2OH⁻(aq) → Ag₂O(s) ↓ + H₂O(l)' };
      }
      return { liq: sol.color, ppt: null, obs: 'Tetap bening, tidak ada endapan AgCl (negatif Cl⁻).', eq: 'Tidak ada reaksi pengendapan klorida.' };
    }
    if (reagId === 'ki') {
      if (solId === 'pbno3') {
        return { liq: '#fef08a', ppt: '#facc15', obs: 'Endapan kuning cerah berkilau PbI₂ terbentuk seketika!', eq: 'Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s) ↓' };
      }
      if (solId === 'fecl3') {
        return { liq: '#7c2d12', ppt: null, obs: 'Larutan menjadi cokelat tua I₂ karena Fe³⁺ mengoksidasi I⁻ (reaksi redoks).', eq: '2Fe³⁺(aq) + 2I⁻(aq) → 2Fe²⁺(aq) + I₂(aq)' };
      }
      if (solId === 'cuso4') {
        return { liq: '#9a5b25', ppt: '#e2e8f0', obs: 'Terbentuk endapan putih CuI disertai larutan cokelat I₂.', eq: '2Cu²⁺(aq) + 4I⁻(aq) → 2CuI(s) ↓ + I₂(aq)' };
      }
      return { liq: sol.color, ppt: null, obs: 'Tidak terbentuk endapan maupun perubahan warna signifikan.', eq: 'Tidak ada reaksi pengendapan iodida.' };
    }
    if (reagId === 'naoh_r') {
      if (solId === 'fecl3') {
        return { liq: '#d9a441', ppt: '#9a3412', obs: 'Terbentuk endapan cokelat karat Fe(OH)₃!', eq: 'Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s) ↓' };
      }
      if (solId === 'cuso4') {
        return { liq: '#93c5fd', ppt: '#0284c7', obs: 'Terbentuk endapan biru gelatin Cu(OH)₂!', eq: 'Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s) ↓' };
      }
      if (solId === 'pbno3') {
        return { liq: '#e2e8f0', ppt: '#f8fafc', obs: 'Terbentuk endapan putih Pb(OH)₂ (larut kembali dalam NaOH berlebih karena amfoter).', eq: 'Pb²⁺(aq) + 2OH⁻(aq) → Pb(OH)₂(s) ↓' };
      }
      if (solId === 'h2so4' || solId === 'hcl' || solId === 'ch3cooh') {
        return { liq: sol.color, ppt: null, obs: 'Reaksi netralisasi eksotermik terjadi (tabung terasa agak hangat).', eq: 'H⁺(aq) + OH⁻(aq) → H₂O(l)' };
      }
      return { liq: sol.color, ppt: null, obs: 'Tidak ada perubahan tampak (sesama basa kuat NaOH).', eq: 'Tidak ada reaksi bersih.' };
    }
    return { liq: sol.color, ppt: null, obs: 'Pilih pereaksi untuk menguji larutan.', eq: '—' };
  }

  const VOLTA_METALS = {
    Mg: { name: 'Magnesium', ion: 'Mg²⁺', n: 2, e0: -2.37, color: '#cbd5e1', liq: '#94a3b8' },
    Zn: { name: 'Seng', ion: 'Zn²⁺', n: 2, e0: -0.76, color: '#9aa7b8', liq: '#7da2b8' },
    Fe: { name: 'Besi', ion: 'Fe²⁺', n: 2, e0: -0.44, color: '#7d838c', liq: '#6c8d7a' },
    Ni: { name: 'Nikel', ion: 'Ni²⁺', n: 2, e0: -0.25, color: '#a3b18a', liq: '#4ade80' },
    Sn: { name: 'Timah', ion: 'Sn²⁺', n: 2, e0: -0.14, color: '#b8c0cc', liq: '#9ca3af' },
    Cu: { name: 'Tembaga', ion: 'Cu²⁺', n: 2, e0: 0.34, color: '#c87544', liq: '#2b6cb0' },
    Ag: { name: 'Perak', ion: 'Ag⁺', n: 1, e0: 0.80, color: '#e5e7eb', liq: '#9eb6cc' }
  };

  const CARBON_SAMPLES = {
    alkana: {
      name: 'n-Heksana (Alkana, C−C)',
      formula: 'C₆H₁₄',
      tests: {
        br2: { res: 'Tetap cokelat (negatif C=C di ruang gelap)', eq: 'Tidak terjadi adisi karena hanya ikatan tunggal jenuh C−C.' },
        na: { res: 'Tidak bereaksi / tidak ada gas H₂', eq: 'Alkana inert terhadap logam Na.' },
        nahco3: { res: 'Tidak ada gelembung gas CO₂', eq: 'Bukan asam karboksilat.' },
        aroma: { res: 'Bau pelarut bensin/hidrokarbon ringan', eq: 'Hidrokarbon non-polar.' }
      }
    },
    alkena: {
      name: 'Sikloheksena (Alkena, C=C)',
      formula: 'C₆H₁₀',
      tests: {
        br2: { res: 'Warna cokelat Br₂ langsung LUNTUR tak berwarna! ✔', eq: 'C₆H₁₀ + Br₂ → C₆H₁₀Br₂ (Reaksi Adisi ikatan rangkap C=C)' },
        na: { res: 'Tidak ada gas H₂', eq: 'Tidak memiliki gugus −OH.' },
        nahco3: { res: 'Tidak ada gelembung CO₂', eq: 'Bukan asam karboksilat.' },
        aroma: { res: 'Bau tajam hidrokarbon tak jenuh', eq: 'Alkena siklik.' }
      }
    },
    alkohol: {
      name: 'Etanol (Alkohol, −OH)',
      formula: 'C₂H₅OH',
      tests: {
        br2: { res: 'Tetap cokelat (tidak ada C=C)', eq: 'Tidak mengadisi Br₂.' },
        na: { res: 'Timbul gelembung gas H₂! ✔', eq: '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂(g) ↑' },
        nahco3: { res: 'Tidak ada gelembung CO₂ (terlalu lemah keasamannya)', eq: 'Alkohol tidak bereaksi dengan NaHCO₃.' },
        aroma: { res: 'Aroma khas alkohol/antiseptik', eq: 'Gugus hidroksil −OH.' }
      }
    },
    asam: {
      name: 'Asam Asetat (Asam Karboksilat, −COOH)',
      formula: 'CH₃COOH',
      tests: {
        br2: { res: 'Tetap cokelat', eq: 'Gugus C=O karboksilat tidak mengadisi Br₂.' },
        na: { res: 'Bereaksi hebat melepas gas H₂', eq: '2CH₃COOH + 2Na → 2CH₃COONa + H₂(g) ↑' },
        nahco3: { res: 'Berbuih menghasilkan gas CO₂! ✔', eq: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂(g) ↑' },
        aroma: { res: 'Bau cuka tajam menusuk', eq: 'Gugus karboksil −COOH.' }
      }
    },
    ester: {
      name: 'Etil Asetat (Ester, −COO−)',
      formula: 'CH₃COOC₂H₅',
      tests: {
        br2: { res: 'Tetap cokelat', eq: 'Tidak memiliki ikatan rangkap C=C.' },
        na: { res: 'Tidak melepas gas H₂', eq: 'Tidak memiliki gugus −OH atau −COOH bebas.' },
        nahco3: { res: 'Tidak menghasilkan CO₂', eq: 'Netral, bukan asam.' },
        aroma: { res: 'Aroma buah manis / permen pir ✔', eq: 'Terbentuk dari CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O' }
      }
    }
  };

  window.openChemSandbox = function() {
    if (window.SFX && SFX.click) SFX.click();

    let tab = 'reaksi';
    let solId = 'h2so4';
    let reagId = 'univ';
    let vLeft = 'Zn';
    let vRight = 'Cu';
    let vSalt = true;
    let tempC = 25;
    let highPressure = false;
    let carbId = 'alkena';
    let carbTest = 'br2';

    function buildEquilibriumVisualHTML() {
      const no2Ratio = Math.max(1, Math.min(8, Math.round((tempC / 15) + (highPressure ? -2 : 1))));
      const n2o4Count = Math.max(1, 5 - Math.floor(no2Ratio / 2));
      const brownAlpha = Math.min(0.85, 0.14 + no2Ratio * 0.09);
      return `
        <div class="mol-mag-head">
          <span>🔬 Populasi Molekul &amp; Warna Tabung</span>
          <span class="mono" style="color:var(--teal)">${no2Ratio} NO₂ : ${n2o4Count} N₂O₄</span>
        </div>
        <div class="mol-mag-body">
          <svg viewBox="0 0 180 86" width="180" height="86" class="mol-svg">
            <rect x="4" y="4" width="172" height="78" rx="10" fill="rgba(168,78,28,${brownAlpha.toFixed(2)})" stroke="rgba(216,178,104,.5)"/>
            ${Array.from({ length: no2Ratio }, (_, i) => `<circle cx="${20 + (i * 21) % 145}" cy="${22 + (i % 2) * 32}" r="7" fill="#c96b38" stroke="#ffd2b8"/><text x="${20 + (i * 21) % 145}" y="${24 + (i % 2) * 32}" font-size="6" fill="#fff" text-anchor="middle" font-family="JetBrains Mono">NO₂</text>`).join('')}
            ${Array.from({ length: n2o4Count }, (_, i) => `<rect x="${26 + i * 36}" y="42" width="26" height="15" rx="6" fill="rgba(226,232,240,.25)" stroke="#e2e8f0"/><text x="${39 + i * 36}" y="52" font-size="6" fill="#fff" text-anchor="middle" font-family="JetBrains Mono">N₂O₄</text>`).join('')}
          </svg>
          <div class="mol-caption">
            ${tempC > 50 ? 'Suhu tinggi mendorong reaksi endoterm (kiri) → gas makin cokelat pekat (NO₂ meningkat).' : 'Suhu rendah mendorong eksoterm (kanan) → gas memucat membentuk dimer N₂O₄.'}
            ${highPressure ? ' Tekanan tinggi menekan sistem ke sisi mol gas lebih sedikit (kanan → N₂O₄).' : ''}
          </div>
        </div>
      `;
    }

    modal('🧪 Lab Bebas (Sandbox Praktikum Kimia)', '<div id="sbHost"></div>', '<button class="btn primary" data-x>Tutup Lab Bebas</button>', 'wide');

    const render = () => {
      const host = $('#sbHost');
      if (!host) return;
      const mb = host.closest('.mb');
      const prevScroll = mb ? mb.scrollTop : 0;

      let content = '';

      if (tab === 'reaksi') {
        const mix = evaluateMix(solId, reagId);
        const sol = SOLUTIONS[solId];
        content = `
          <div class="sb-grid">
            <div class="sb-col">
              <div class="mono sb-lbl">1. PILIH LARUTAN SAMPEL</div>
              <div class="sb-chip-col">
                ${Object.entries(SOLUTIONS).map(([k, v]) => `
                  <button class="btn sm ${solId === k ? 'primary' : 'ghost'}" data-sbsol="${k}">${v.name}</button>
                `).join('')}
              </div>
              <div class="mono sb-lbl" style="margin-top:10px">2. TETESKAN PEREAKSI</div>
              <div class="reag">
                ${REAGENTS.map(r => `<button class="btn sm ${reagId === r.id ? 'primary' : ''}" data-sbreag="${r.id}">${r.label}</button>`).join('')}
              </div>
            </div>
            <div class="sb-col">
              <div class="bench">
                <svg viewBox="0 0 150 220" width="140" height="205" aria-label="Tabung reaksi sandbox">
                  <path d="M52 90 V165 Q52 188 70 188 Q88 188 88 165 V90Z" fill="${mix.liq}" fill-opacity=".75"/>
                  ${mix.ppt ? `<ellipse cx="70" cy="181" rx="15" ry="6" fill="${mix.ppt}" opacity=".96"/><circle cx="62" cy="158" r="3" fill="${mix.ppt}" opacity=".75"/><circle cx="77" cy="148" r="2.5" fill="${mix.ppt}" opacity=".75"/>` : ''}
                  <path d="M50 18 V165 Q50 190 70 190 Q90 190 90 165 V18" fill="none" stroke="#9cc7d4" stroke-width="2"/>
                </svg>
                <div style="flex:1">
                  <div class="readout">
                    <b>${sol.name}</b> (pH ≈ ${String(sol.ph).replace('.', ',')})<br>
                    ${mix.obs}
                  </div>
                  <div class="c2-eq-trace mono" style="margin-top:8px">⚗️ ${mix.eq}</div>
                  <div class="mol-magnifier-box" style="margin-top:8px">
                    <div class="mol-mag-head"><span>🔬 Ion Dominan dalam Larutan</span></div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;padding:6px 0">
                      ${sol.ions.map(ion => `<span class="pill on mono">${ion}</span>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (tab === 'volta') {
        const mL = VOLTA_METALS[vLeft], mR = VOLTA_METALS[vRight];
        const same = vLeft === vRight;
        const eSel = +(mR.e0 - mL.e0).toFixed(2);
        const spont = vSalt && !same && eSel > 0;
        const closed = vSalt && !same;
        content = `
          <div class="c2-volta-pickers">
            <div>
              <div class="mono c2-pick-label">ELEKTRODA KIRI (ANODA)</div>
              <div class="c2-metal-grid">
                ${Object.entries(VOLTA_METALS).map(([k, v]) => `
                  <button class="c2-metal-card ${vLeft === k ? 'on' : ''}" data-sbvl="${k}">
                    <span class="c2-metal-swatch" style="background:${v.color}"></span>
                    <b>${k}</b>
                    <small class="mono">${v.e0 >= 0 ? '+' : ''}${String(v.e0.toFixed(2)).replace('.', ',')}V</small>
                  </button>`).join('')}
              </div>
            </div>
            <div class="c2-swap-col">
              <button class="btn sm ghost" id="sbVSwap">⇄ Tukar</button>
              <button class="btn sm ${vSalt ? 'primary' : ''}" id="sbVSalt">${vSalt ? '🧂 Jembatan Garam: ON' : '⚠️ Lepas'}</button>
            </div>
            <div>
              <div class="mono c2-pick-label">ELEKTRODA KANAN (KATODA)</div>
              <div class="c2-metal-grid">
                ${Object.entries(VOLTA_METALS).map(([k, v]) => `
                  <button class="c2-metal-card ${vRight === k ? 'on' : ''}" data-sbvr="${k}">
                    <span class="c2-metal-swatch" style="background:${v.color}"></span>
                    <b>${k}</b>
                    <small class="mono">${v.e0 >= 0 ? '+' : ''}${String(v.e0.toFixed(2)).replace('.', ',')}V</small>
                  </button>`).join('')}
              </div>
            </div>
          </div>
          <div class="bench" style="margin-top:10px">
            <svg viewBox="0 0 320 185" width="320" height="185" class="c2-volta-svg">
              <path d="M74 58 V24 H122" fill="none" stroke="${closed ? '#d8b268' : '#4a5a70'}" stroke-width="2.2"/>
              <path d="M198 24 H246 V58" fill="none" stroke="${closed ? '#d8b268' : '#4a5a70'}" stroke-width="2.2"/>
              <rect x="122" y="8" width="76" height="32" rx="4" fill="#101824" stroke="${spont ? '#5ec790' : '#e67e22'}" stroke-width="1.5"/>
              <text x="160" y="28" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${closed ? (spont ? '#00e5a3' : '#e67e22') : '#6c7a90'}" text-anchor="middle">
                ${closed ? (eSel >= 0 ? '+' : '') + String(eSel.toFixed(2)).replace('.', ',') + ' V' : '0,00 V'}
              </text>
              ${closed ? `
                <circle r="3.2" fill="#ffe9a0"><animateMotion dur="1.6s" repeatCount="indefinite" path="${spont ? 'M 74 58 V 24 H 246 V 58' : 'M 246 58 V 24 H 74 V 58'}"/></circle>
                <circle r="3.2" fill="#ffe9a0"><animateMotion dur="1.6s" begin="0.8s" repeatCount="indefinite" path="${spont ? 'M 74 58 V 24 H 246 V 58' : 'M 246 58 V 24 H 74 V 58'}"/></circle>
              ` : ''}
              <rect x="44" y="80" width="68" height="78" rx="4" fill="${mL.liq}" fill-opacity=".42" stroke="#7fb3d5"/>
              <rect x="68" y="56" width="12" height="84" rx="2" fill="${mL.color}"/>
              <text x="78" y="174" font-size="8.5" font-family="JetBrains Mono" fill="#f0ad4e" text-anchor="middle">${vLeft} | ${mL.ion}</text>
              <rect x="208" y="80" width="68" height="78" rx="4" fill="${mR.liq}" fill-opacity=".42" stroke="#7fb3d5"/>
              <rect x="237" y="56" width="15" height="84" rx="2" fill="${mR.color}"/>
              <text x="242" y="174" font-size="8.5" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">${mR.ion} | ${vRight}</text>
              ${vSalt ? `<path d="M98 106 V68 Q160 52 222 68 V106" fill="none" stroke="#e9e0c0" stroke-width="10" opacity=".88"/><text x="160" y="75" font-size="6.8" font-family="JetBrains Mono" fill="#1a1a1a" font-weight="700" text-anchor="middle">K⁺ / NO₃⁻</text>` : ''}
            </svg>
            <div style="flex:1">
              <div class="readout">
                ${!vSalt ? '<b>Jembatan garam terlepas!</b> Ion tidak dapat menyeimbangkan muatan setengah sel.'
                  : same ? '<b>Kedua elektroda sama!</b> Beda potensial E°sel = 0,00 V.'
                  : spont
                    ? `<b>Reaksi Spontan (E°sel = +${String(eSel.toFixed(2)).replace('.', ',')} V) ✔</b><br><span class="mono" style="font-size:.78rem">Notasi: ${vLeft} | ${mL.ion} || ${mR.ion} | ${vRight}<br>Anoda (−): ${vLeft} → ${mL.ion} + ${mL.n}e⁻<br>Katoda (+): ${mR.ion} + ${mR.n}e⁻ → ${vRight}</span>`
                    : `<b>E°sel Negatif (${String(eSel.toFixed(2)).replace('.', ',')} V)</b> — tidak spontan dari kiri ke kanan. Klik <b>⇄ Tukar</b> agar elektroda bernilai E° lebih besar berada di kanan (Katoda).`}
              </div>
            </div>
          </div>
        `;
      } else {
        const cSamp = CARBON_SAMPLES[carbId];
        const cRes = cSamp.tests[carbTest];

        content = `
          <div class="sb-grid">
            <div class="c2-rx-section">
              <h4 style="margin:0 0 6px;color:var(--gold)">⚖️ Simulator Kesetimbangan: 2NO₂(g) [cokelat] ⇌ N₂O₄(g) [bening] · ΔH = −57 kJ</h4>
              <div class="row">
                <label for="sbTemp" style="font-size:.82rem">Suhu: <b class="mono" id="sbTempVal">${tempC} °C</b></label>
                <input id="sbTemp" type="range" min="0" max="100" step="5" value="${tempC}" style="flex:1">
                <button class="btn sm ${highPressure ? 'primary' : 'ghost'}" id="sbPress">${highPressure ? 'Tekanan Tinggi (3 atm)' : 'Tekanan Normal (1 atm)'}</button>
              </div>
              <div class="mol-magnifier-box" id="sbEqMolBox">
                ${buildEquilibriumVisualHTML()}
              </div>
            </div>

            <div class="c2-rx-section">
              <h4 style="margin:0 0 6px;color:var(--teal)">🧬 Uji Senyawa Karbon &amp; Gugus Fungsi</h4>
              <div class="row">
                ${Object.entries(CARBON_SAMPLES).map(([k, v]) => `
                  <button class="btn sm ${carbId === k ? 'primary' : 'ghost'}" data-sbcarb="${k}">${v.formula}</button>
                `).join('')}
              </div>
              <div class="row">
                ${[['br2', '💧 Air Bromin (Br₂)'], ['na', '⚡ Logam Na'], ['nahco3', '🫧 NaHCO₃'], ['aroma', '👃 Uji Aroma']].map(([k, l]) => `
                  <button class="btn sm ${carbTest === k ? 'primary' : ''}" data-sbct="${k}">${l}</button>
                `).join('')}
              </div>
              <div class="readout" style="margin-top:6px">
                <b>${cSamp.name}</b><br>${cRes.res}
              </div>
              <div class="c2-eq-trace mono" style="margin-top:6px">⚗️ ${cRes.eq}</div>
            </div>
          </div>
        `;
      }

      host.innerHTML = `
        <div class="m-mode-switch" style="margin-bottom:12px">
          <button class="m-mode-btn ${tab === 'reaksi' ? 'active' : ''}" data-sbtab="reaksi">🧪 Reaksi &amp; Indikator pH</button>
          <button class="m-mode-btn ${tab === 'volta' ? 'active' : ''}" data-sbtab="volta">⚡ Sel Volta Bebas</button>
          <button class="m-mode-btn ${tab === 'eqcarb' ? 'active' : ''}" data-sbtab="eqcarb">⚖️ Le Chatelier &amp; Organik</button>
        </div>
        ${content}
      `;
      if (mb) mb.scrollTop = prevScroll;

      host.querySelectorAll('[data-sbtab]').forEach(b => { b.onclick = () => { tab = b.dataset.sbtab; render(); }; });
      host.querySelectorAll('[data-sbsol]').forEach(b => { b.onclick = () => { solId = b.dataset.sbsol; render(); }; });
      host.querySelectorAll('[data-sbreag]').forEach(b => { b.onclick = () => { if (window.SFX) SFX.drop(); reagId = b.dataset.sbreag; render(); }; });
      host.querySelectorAll('[data-sbvl]').forEach(b => { b.onclick = () => { vLeft = b.dataset.sbvl; render(); }; });
      host.querySelectorAll('[data-sbvr]').forEach(b => { b.onclick = () => { vRight = b.dataset.sbvr; render(); }; });
      if ($('#sbVSwap')) $('#sbVSwap').onclick = () => { const t = vLeft; vLeft = vRight; vRight = t; render(); };
      if ($('#sbVSalt')) $('#sbVSalt').onclick = () => { vSalt = !vSalt; render(); };
      if ($('#sbTemp')) {
        $('#sbTemp').oninput = e => {
          tempC = +e.target.value;
          const tv = $('#sbTempVal');
          if (tv) tv.textContent = `${tempC} °C`;
          const box = $('#sbEqMolBox');
          if (box) box.innerHTML = buildEquilibriumVisualHTML();
        };
      }
      if ($('#sbPress')) {
        $('#sbPress').onclick = () => {
          highPressure = !highPressure;
          const pb = $('#sbPress');
          if (pb) {
            pb.className = `btn sm ${highPressure ? 'primary' : 'ghost'}`;
            pb.textContent = highPressure ? 'Tekanan Tinggi (3 atm)' : 'Tekanan Normal (1 atm)';
          }
          const box = $('#sbEqMolBox');
          if (box) box.innerHTML = buildEquilibriumVisualHTML();
        };
      }
      host.querySelectorAll('[data-sbcarb]').forEach(b => { b.onclick = () => { carbId = b.dataset.sbcarb; render(); }; });
      host.querySelectorAll('[data-sbct]').forEach(b => { b.onclick = () => { carbTest = b.dataset.sbct; render(); }; });
    };

    render();
  };
})();
