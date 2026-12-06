/* ===================== ACTIONS, LOCK, LAB ===================== */
const fmt=n=>String(n).replace('.',',');
function act(id){
  if(window.G && G.caseId === 3 && window.CASE3) return window.CASE3.act(id);
  if(window.G && G.caseId === 2 && window.CASE2) return window.CASE2.act(id);
  G.seen[id]=1;save();
  const M=(t,b,f)=>modal(t,b,f);
  switch(id){
   case 'page':addEv('ev_page');unlockNote('kertas');
     const s1Taken = G.samples.includes('s1');
     viewEv('ev_page', s1Taken ? [] : [['🧪 Ambil Sampel Noda (Swab)', () => {
       addSample('s1');
       const btn = document.querySelector('#exb button');
       if (btn) btn.remove();
       $('#exb').innerHTML = '<div class="fb ok">✔ Sampel S1 berhasil diambil dan masuk ke rak laboratorium.</div>';
     }, 'primary']]);
     break;
   case 'log':addEv('ev_log');viewEv('ev_log');break;
   case 'bin':addEv('ev_bin');
     const s2Taken = G.samples.includes('s2');
     viewEv('ev_bin', s2Taken ? [] : [['🧪 Ambil Residu Botol', () => {
       addSample('s2');
       const btn = document.querySelector('#exb button');
       if (btn) btn.remove();
       $('#exb').innerHTML = '<div class="fb ok">✔ Sampel S2 berhasil diambil dan masuk ke rak laboratorium.</div>';
     }, 'primary']]);
     break;
   case 'desk':
     if(G.leadFound){addEv('ev_receipt');unlockNote('aki');viewEv('ev_receipt')}
     else M('Meja Bu Laras','<p>Meja yang sangat rapi. Buku register, lampu baca, cangkir teh kosong. Tidak ada yang mencolok dan belum ada alasan untuk membongkar barang pribadinya.</p><p style="color:var(--muted)">Kembalilah ke sini setelah kamu tahu apa yang dicari.</p>');break;
   case 'laras':talk('laras');break;
   case 'dimas':talk('dimas');break;
   case 'joko':talk('joko');break;
   case 'bench':openLab();break;
   case 'poster':unlockNote('elektron');
     M('Poster tabel periodik',`<div class="paper" style="max-width:520px;margin:auto"><h4>Unsur-unsur terpilih</h4><table class="ptab"><tr><td>Z</td><td>Simbol</td><td>Nama</td><td>Ar</td></tr><tr><td>11</td><td>Na</td><td>Natrium</td><td>23</td></tr><tr><td>16</td><td>S</td><td>Belerang</td><td>32</td></tr><tr><td>17</td><td>Cl</td><td>Klor</td><td>35,5</td></tr><tr><td>82</td><td>Pb</td><td>Timbal</td><td>207</td></tr></table><p class="mono">Elektron mengisi kulit: 2, 8, 8, …</p></div>`);break;
   case 'cabinet':if(G.lock){addEv('ev_storage');viewEv('ev_storage')}else openLock();break;
   case 'shelf':
     if(!G.samples.includes('s4')){
       addSample('s4');
       M('Rak larutan praktikum','<p>Sepuluh botol berlabel <b>H₂SO₄ 0,10 M — Kelas XI</b>, rapi berjajar. Kamu mengambil satu botol sebagai pembanding (sampel S4).</p><div class="fb ok">Sampel S4 masuk ke rak laboratorium.</div>');
     } else {
       M('Rak larutan praktikum','<p>Sepuluh botol berlabel <b>H₂SO₄ 0,10 M — Kelas XI</b>, rapi berjajar.</p><p style="color:var(--teal)">✔ Sampel S4 sudah pernah kamu ambil dan ada di rak lab.</p>');
     }
     break;
   case 'cart':
     if(!G.samples.includes('s3')){
       addSample('s3');
       M('Troli pembersih','<p>Botol hijau berlabel <b>Pembersih toilet — mengandung asam klorida</b>. Kamu mengambil sedikit sebagai pembanding (sampel S3). Sarung tangan karet dan kain pel terletak di sampingnya.</p><div class="fb ok">Sampel S3 masuk ke rak laboratorium.</div>');
     } else {
       M('Troli pembersih','<p>Botol hijau berlabel <b>Pembersih toilet — mengandung asam klorida</b>. Sarung tangan karet dan kain pel terletak di sampingnya.</p><p style="color:var(--teal)">✔ Sampel S3 sudah pernah kamu ambil dan ada di rak lab.</p>');
     }
     break;
   case 'clip':addEv('ev_joko_note');viewEv('ev_joko_note');break;
  }
}

/* ---------- lock: struktur atom ---------- */
function openLock(){
  const v=[0,0,0];
  const m=modal('Lemari bahan terkunci',`<div class="paper" style="max-width:480px;margin:auto"><h4>Catatan tempel</h4><p class="mono">KODE LEMARI = (elektron valensi belerang) · (nomor golongan klor, angka biasa) · (nomor atom natrium)</p></div><p style="color:var(--muted);text-align:center;font-size:.88rem">Tips: poster tabel periodik di dinding lab memuat nomor atom unsur.</p><div class="lock" id="lk"></div><div id="lkfb"></div>`,`<button class="btn primary" id="lkgo">Coba buka</button>`);
  const draw=()=>{$('#lk').innerHTML=v.map((n,i)=>`<div class="dial"><button class="btn sm" data-d="${i}" data-s="1" aria-label="naik">▲</button><output>${n}</output><button class="btn sm" data-d="${i}" data-s="-1" aria-label="turun">▼</button></div>`).join('');
    $('#lk').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(window.SFX)SFX.dial();const i=+b.dataset.d;v[i]=(v[i]+ +b.dataset.s+30)%30;draw()})};
  draw();
  $('#lkgo').onclick=()=>{
    const ans=[6,7,11],ok=v.filter((x,i)=>x===ans[i]).length;
    if(ok===3){G.lock=true;if(window.SFX)SFX.unlock();add(15,'Lemari terbuka');unlockNote('elektron');if(window.recordTopicMastery)recordTopicMastery('struktur_atom');touch();$('#lkfb').innerHTML='<div class="fb ok">Klik. Lemari terbuka. Log lemari bahan kini ada di inventarismu.</div>';addEv('ev_storage');setTimeout(()=>viewEv('ev_storage'),900)}
    else{G.wrong++;add(-2);if(window.recordTopicMistake)recordTopicMistake('struktur_atom');$('#lkfb').innerHTML=`<div class="fb no">Belum tepat. ${ok} dari 3 angka sudah benar. Tuliskan susunan elektron tiap unsur: S (Z=16) → 2.8.?, Cl (Z=17) → 2.8.?</div>`;touch()}
  };
}

/* ---------- MODE SUBMIKROSKOPIK (KACA PEMBESAR MOLEKUL KASUS 1) ---------- */
let _labMolMode1 = false;
let _lastTest1 = null;

function renderMicroView1(sampleId, testKey) {
  const ionsBySample = {
    s1: [
      { label: 'H⁺', color: '#e86b7c', x: 34, y: 34 },
      { label: 'H⁺', color: '#e86b7c', x: 96, y: 42 },
      { label: 'SO₄²⁻', color: '#d8b268', x: 64, y: 66 },
      { label: 'Pb²⁺', color: '#facc15', x: 132, y: 54 }
    ],
    s2: [
      { label: 'H⁺', color: '#e86b7c', x: 30, y: 32 },
      { label: 'H⁺', color: '#e86b7c', x: 112, y: 36 },
      { label: 'SO₄²⁻', color: '#d8b268', x: 62, y: 58 },
      { label: 'SO₄²⁻', color: '#d8b268', x: 146, y: 62 },
      { label: 'Pb²⁺', color: '#facc15', x: 95, y: 80 }
    ],
    s3: [
      { label: 'H⁺', color: '#e86b7c', x: 34, y: 38 },
      { label: 'H⁺', color: '#e86b7c', x: 120, y: 34 },
      { label: 'Cl⁻', color: '#5ec790', x: 74, y: 66 },
      { label: 'Cl⁻', color: '#5ec790', x: 148, y: 64 }
    ],
    s4: [
      { label: 'H⁺', color: '#e86b7c', x: 42, y: 36 },
      { label: 'SO₄²⁻', color: '#d8b268', x: 108, y: 58 },
      { label: 'H₂O', color: '#52b8ac', x: 76, y: 84 }
    ]
  };
  const particles = ionsBySample[sampleId] || ionsBySample.s2;
  let caption = `Larutan ${LAB[sampleId].short} terionisasi bebas di pelarut air.`;
  let rxSvg = '';

  if (testKey === 'bacl2' && (sampleId === 's1' || sampleId === 's2' || sampleId === 's4')) {
    caption = 'Ion Ba²⁺ + SO₄²⁻ → endapan kristal putih BaSO₄(s) di dasar tabung.';
    rxSvg = `
      <g class="mol-crystal">
        <rect x="48" y="102" width="16" height="12" rx="2" fill="#f8fafc" stroke="#94a3b8"/>
        <rect x="66" y="100" width="18" height="14" rx="2" fill="#e2e8f0" stroke="#94a3b8"/>
        <rect x="86" y="103" width="16" height="11" rx="2" fill="#f8fafc" stroke="#94a3b8"/>
        <rect x="104" y="101" width="18" height="13" rx="2" fill="#e2e8f0" stroke="#94a3b8"/>
        <text x="90" y="96" font-size="8.5" fill="#f8fafc" text-anchor="middle" font-family="JetBrains Mono">BaSO₄(s) ↓</text>
      </g>`;
  } else if (testKey === 'ki' && (sampleId === 's1' || sampleId === 's2')) {
    caption = 'Ion Pb²⁺ + 2I⁻ → endapan kristal kuning cerah PbI₂(s).';
    rxSvg = `
      <g class="mol-crystal">
        <polygon points="56,102 66,96 76,102 72,112 60,112" fill="#facc15" stroke="#ca8a04"/>
        <polygon points="82,101 93,95 104,101 99,112 87,112" fill="#fde047" stroke="#ca8a04"/>
        <polygon points="108,103 118,97 128,103 124,113 112,113" fill="#facc15" stroke="#ca8a04"/>
        <text x="90" y="91" font-size="8.5" fill="#fde047" text-anchor="middle" font-family="JetBrains Mono">PbI₂(s) ↓</text>
      </g>`;
  } else if (testKey === 'agno3' && sampleId === 's3') {
    caption = 'Ion Ag⁺ + Cl⁻ → gumpalan kristal putih AgCl(s).';
    rxSvg = `
      <g class="mol-crystal">
        <circle cx="62" cy="105" r="7" fill="#f8fafc" opacity=".92"/>
        <circle cx="78" cy="103" r="8" fill="#e2e8f0" opacity=".95"/>
        <circle cx="95" cy="106" r="7" fill="#f8fafc" opacity=".92"/>
        <circle cx="112" cy="104" r="6.5" fill="#e2e8f0" opacity=".92"/>
        <text x="88" y="93" font-size="8.5" fill="#f8fafc" text-anchor="middle" font-family="JetBrains Mono">AgCl(s) ↓</text>
      </g>`;
  } else if (testKey === 'agno3' && sampleId !== 's3') {
    caption = 'Ag⁺ tidak bertemu ion Cl⁻ → semua ion tetap larut bening.';
  } else if (testKey === 'ph') {
    caption = 'Konsentrasi ion H⁺ tinggi memprotonasi molekul indikator menjadi merah.';
  }

  return `
    <div class="mol-magnifier-box">
      <div class="mol-mag-head">
        <span>🔬 Kaca Pembesar Molekul (Submikroskopik)</span>
        <span class="mono" style="color:var(--teal)">${LAB[sampleId].short}</span>
      </div>
      <div class="mol-mag-body">
        <svg viewBox="0 0 180 122" width="180" height="122" class="mol-svg" aria-label="Visualisasi partikel ion">
          <rect x="4" y="4" width="172" height="114" rx="10" fill="#07101f" stroke="rgba(82,184,172,.45)"/>
          ${particles.map((p, idx) => `
            <g class="mol-ion" style="animation-delay:${(idx * 0.35).toFixed(2)}s">
              <circle cx="${p.x}" cy="${p.y}" r="12" fill="${p.color}" fill-opacity=".22" stroke="${p.color}" stroke-width="1.5"/>
              <text x="${p.x}" y="${p.y + 3}" font-size="8" font-family="JetBrains Mono" font-weight="700" fill="${p.color}" text-anchor="middle">${p.label}</text>
            </g>
          `).join('')}
          ${rxSvg}
        </svg>
        <div class="mol-caption">${caption}</div>
      </div>
    </div>
  `;
}

/* ---------- LAB ---------- */
const PPT={'ppt putih':'#f6f6f6','ppt kuning':'#e8c52a','ppt kuning tipis':'#e8c52a'};
function openLab(){
  if(window.G && G.caseId === 3 && window.CASE3) return window.CASE3.openLab();
  if(window.G && G.caseId === 2 && window.CASE2) return window.CASE2.openLab();
  if(!G.samples.length){modal('Meja analisis','<p>Rak sampel masih kosong. Kumpulkan sampel dari lokasi (noda di naskah, botol di tempat sampah, pembanding di lab dan ruang kebersihan).</p>');return}
  if(!G.sel||!G.samples.includes(G.sel))G.sel=G.samples[0];
  const m=modal('Laboratorium Virtual — Meja Analisis',
   `<div class="lab"><div><div class="mono" style="font-size:.7rem;color:var(--muted);letter-spacing:.1em;margin-bottom:6px">RAK SAMPEL</div><div class="rack" id="rack"></div></div>
    <div><div class="bench"><div id="tubewrap"></div><div><div class="mono" style="font-size:.7rem;color:var(--muted);letter-spacing:.1em;margin-bottom:6px">PEREAKSI &amp; MODE VISUAL</div><div class="reag" id="reag"></div><div class="row" style="margin:6px 0 0"><button class="btn sm ${_labMolMode1?'primary':'ghost'}" id="bMolToggle1">${_labMolMode1?'🔬 Kaca Pembesar Molekul: ON':'🔬 Kaca Pembesar Molekul: OFF'}</button></div><div class="readout" id="out" style="margin-top:8px">Pilih sampel di rak, lalu pilih pereaksi.</div></div></div>
    <div id="molWrap1" ${_labMolMode1?'':'hidden'}></div>
    <div id="titr"></div><div class="tw"><table class="dtable" id="dt"></table></div></div></div><div id="labfb"></div>`,
   `<button class="btn" id="bIon">Identifikasi ion</button><button class="btn" id="bIonEq">⚖️ Persamaan Ionik Bersih</button><button class="btn" id="bCalc">Hitung molaritas</button>`,'wide');
  $('#bIon').onclick=openIon;
  $('#bIonEq').onclick=openIonEqPuzzle;
  $('#bCalc').onclick=openCalc;
  $('#bMolToggle1').onclick=()=>{
    _labMolMode1=!_labMolMode1;
    const btn=$('#bMolToggle1'), mw=$('#molWrap1');
    if(btn){btn.className=`btn sm ${_labMolMode1?'primary':'ghost'}`;btn.textContent=_labMolMode1?'🔬 Kaca Pembesar Molekul: ON':'🔬 Kaca Pembesar Molekul: OFF';}
    if(mw){mw.hidden=!_labMolMode1;if(_labMolMode1)mw.innerHTML=renderMicroView1(G.sel,_lastTest1);}
  };
  labDraw();
}
function tubeSVG(){return `<svg viewBox="0 0 150 230" width="150" height="230" role="img" aria-label="Tabung reaksi"><path id="liq" d="M52 95 V170 Q52 193 70 193 Q88 193 88 170 V95Z" fill="#bcd9e0" fill-opacity=".6"/><ellipse id="ppt" cx="70" cy="186" rx="15" ry="6" fill="#f6f6f6" opacity="0"/><g id="cloud" opacity="0"><circle cx="62" cy="150" r="3" fill="#f6f6f6"/><circle cx="78" cy="140" r="2.5" fill="#f6f6f6"/><circle cx="68" cy="165" r="3.5" fill="#f6f6f6"/><circle cx="76" cy="175" r="3" fill="#f6f6f6"/></g><path d="M50 20 V170 Q50 195 70 195 Q90 195 90 170 V20" fill="none" stroke="#9cc7d4" stroke-width="2"/><circle id="drop" cx="70" cy="28" r="4" fill="#cfe9ef" opacity="0"/><rect x="108" y="50" width="16" height="100" fill="#e9e0c0" stroke="#6a5a3c"/><rect id="strip" x="108" y="95" width="16" height="55" fill="#e9e0c0"/><text x="116" y="170" text-anchor="middle" font-size="9" fill="#97a3b8" font-family="IBM Plex Mono">pH</text></svg>`}
function labDraw(){
  $('#rack').innerHTML=G.samples.map(s=>`<button class="samp ${s===G.sel?'on':''}" data-s="${s}"><svg width="22" height="30" viewBox="0 0 22 30"><rect x="6" y="2" width="10" height="5" fill="#c4a25f"/><rect x="3" y="7" width="16" height="21" rx="3" fill="${LAB[s].color}" opacity=".85"/></svg><span><b class="mono" style="font-weight:500">${s.toUpperCase()}</b><br>${LAB[s].short}</span></button>`).join('');
  $('#rack').querySelectorAll('button').forEach(b=>b.onclick=()=>{G.sel=b.dataset.s;_lastTest1=null;$('#titr').innerHTML='';labDraw();$('#out').textContent='Sampel '+b.dataset.s.toUpperCase()+' dipilih: '+LAB[b.dataset.s].name+'.'});
  $('#tubewrap').innerHTML=tubeSVG();$('#liq').setAttribute('fill',LAB[G.sel].color);
  $('#reag').innerHTML=TESTS.map(([k,n])=>`<button class="btn sm" data-t="${k}">${n}</button>`).join('');
  $('#reag').querySelectorAll('button').forEach(b=>b.onclick=()=>runTest(b.dataset.t));
  const mw=$('#molWrap1');
  if(mw&&_labMolMode1){mw.hidden=false;mw.innerHTML=renderMicroView1(G.sel,_lastTest1);}
  dtable();
}
function dtable(){
  const head='<tr><th>Sampel</th>'+TESTS.map(t=>`<th>${t[1]}</th>`).join('')+'</tr>';
  const rows=G.samples.map(s=>{const R=G.lab[s]||{};return `<tr><th>${s.toUpperCase()} ${LAB[s].short}</th>`+TESTS.map(([k])=>`<td>${R[k]?(k==='titr'?fmt(R[k])+' mL':LAB[s][k].v):'—'}</td>`).join('')+'</tr>'}).join('');
  $('#dt').innerHTML=head+rows;
}
function runTest(t){
  const s=G.sel;if(t==='titr'){showTitr();return}
  _lastTest1=t;
  $('#titr').innerHTML='';
  const R=LAB[s][t],drop=$('#drop');
  $('#liq').setAttribute('fill',LAB[s].color);$('#ppt').setAttribute('opacity',0);$('#cloud').setAttribute('opacity',0);$('#strip').setAttribute('fill','#e9e0c0');
  const finish=()=>{
    if(!$('#liq'))return;
    if(t==='ph'){$('#strip').setAttribute('fill',R.v==='merah'?'#b3202b':'#d4572a')}
    else if(R.v.startsWith('ppt')){const c=PPT[R.v];$('#ppt').setAttribute('fill',c);$('#ppt').setAttribute('opacity',R.v.includes('tipis')?.5:1);$('#cloud').querySelectorAll('circle').forEach(x=>x.setAttribute('fill',c));$('#cloud').setAttribute('opacity',R.v.includes('tipis')?.35:.9)}
    $('#out').textContent=TESTS.find(x=>x[0]===t)[1]+' + '+LAB[s].short+': '+R.r+'.';
    const mw=$('#molWrap1');
    if(mw&&_labMolMode1){mw.hidden=false;mw.innerHTML=renderMicroView1(s,t);}
  };
  if(t==='ph'){if(window.SFX)SFX.click();finish()}else{if(window.SFX)SFX.drop();drop.setAttribute('class','dropping');drop.setAttribute('opacity',1);setTimeout(()=>{if(!$('#drop'))return;drop.setAttribute('class','');drop.setAttribute('opacity',0);finish()},720)}
  G.lab[s]=G.lab[s]||{};
  if(!G.lab[s][t]){G.lab[s][t]=true;add(2);
    if(t==='ph')unlockNote('ph');
    if(LABCARD[s])addEv(LABCARD[s],true);
    if(t==='ki'&&(s==='s1'||s==='s2')&&!G.leadFound){G.leadFound=true;setTimeout(()=>toast('Timbal bukan bahan lab biasa. Siapa yang bisa memilikinya? Periksa lagi meja Bu Laras.'),1200)}
  }
  touch();dtable();
}

/* titrasi interaktif + kurva titrasi real-time */
function calcTitrationPH(v, eq) {
  const va = 5.0;
  const mb = 1.0;
  const diff = mb * (eq - v);
  if (Math.abs(diff) < 1e-6) return 7.0;
  if (diff > 0) {
    const h = diff / (va + v);
    return Math.max(0, Math.min(7, -Math.log10(h)));
  }
  const oh = (-diff) / (va + v);
  return Math.max(7, Math.min(14, 14 + Math.log10(oh)));
}

function buildTitrationCurveSVG(curV, eq) {
  const maxV = Math.max(40, Math.ceil((eq + 8) / 5) * 5);
  const w = 260, h = 165, padL = 28, padR = 10, padT = 12, padB = 22;
  const plotW = w - padL - padR, plotH = h - padT - padB;
  const mapX = vv => padL + (vv / maxV) * plotW;
  const mapY = ph => padT + ((14 - ph) / 14) * plotH;

  const pts = [];
  const step = 0.25;
  for (let vv = 0; vv <= curV + 1e-6; vv += step) {
    const clamped = Math.min(curV, vv);
    pts.push(`${mapX(clamped).toFixed(1)},${mapY(calcTitrationPH(clamped, eq)).toFixed(1)}`);
    if (clamped < eq && clamped + step > eq && curV >= eq) {
      pts.push(`${mapX(eq).toFixed(1)},${mapY(7.0).toFixed(1)}`);
    }
  }
  if (!pts.length) pts.push(`${mapX(0).toFixed(1)},${mapY(calcTitrationPH(0, eq)).toFixed(1)}`);

  const curPH = calcTitrationPH(curV, eq);
  const ppTop = mapY(10.0), ppBot = mapY(8.2);
  const eqReached = curV >= eq - 1e-6;

  return `
    <div class="titr-curve-wrap">
      <div class="titr-curve-head">
        <span>📈 Kurva Titrasi Real-Time (pH vs mL NaOH)</span>
        <span class="mono" style="color:${curPH >= 8.2 ? '#e04a9a' : 'var(--teal)'}">pH = ${fmt(curPH.toFixed(2))}</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" class="titr-curve-svg" aria-label="Grafik kurva titrasi pH terhadap volume NaOH">
        <rect x="${padL}" y="${ppTop}" width="${plotW}" height="${ppBot - ppTop}" fill="#e04a9a" fill-opacity=".14"/>
        <text x="${padL + plotW - 3}" y="${ppTop + 9}" font-size="6.5" fill="#e04a9a" text-anchor="end" font-family="JetBrains Mono">Trayek PP (8,2–10)</text>
        ${[0, 7, 14].map(p => `<line x1="${padL}" y1="${mapY(p)}" x2="${padL + plotW}" y2="${mapY(p)}" stroke="rgba(156,176,204,.22)" stroke-dasharray="${p === 7 ? '3 3' : ''}"/><text x="${padL - 4}" y="${mapY(p) + 3}" font-size="7" fill="#9cb0cc" text-anchor="end" font-family="JetBrains Mono">${p}</text>`).join('')}
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#64748b"/>
        <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#64748b"/>
        ${eqReached ? `<line x1="${mapX(eq)}" y1="${padT}" x2="${mapX(eq)}" y2="${padT + plotH}" stroke="#5ec790" stroke-width="1" stroke-dasharray="3 3"/><text x="${mapX(eq)}" y="${padT + 9}" font-size="7" fill="#5ec790" text-anchor="middle" font-family="JetBrains Mono">Veq=${fmt(eq.toFixed(1))}</text>` : ''}
        <polyline fill="none" stroke="#52b8ac" stroke-width="2" stroke-linejoin="round" points="${pts.join(' ')}"/>
        <circle cx="${mapX(curV).toFixed(1)}" cy="${mapY(curPH).toFixed(1)}" r="4" fill="${curPH >= 8.2 ? '#e04a9a' : '#d8b268'}" stroke="#fff" stroke-width="1.2"/>
        <text x="${padL + plotW / 2}" y="${h - 4}" font-size="7.2" fill="#9cb0cc" text-anchor="middle" font-family="JetBrains Mono">Volume NaOH 1,00 M (0 – ${maxV} mL)</text>
      </svg>
    </div>`;
}

function showTitr(){
  const s=G.sel,T=LAB[s].titr;
  if(!T){$('#titr').innerHTML='';$('#out').textContent='Sampel ini terlalu sedikit untuk dititrasi (hanya swab). Gunakan sampel botol atau pembanding.';return}
  let v=0;const tol=0.4,eq=T.eq;
  $('#titr').innerHTML=`<div class="box" style="margin-top:12px"><h3>Titrasi 5,00 mL ${LAB[s].short} · indikator fenolftalein · titran NaOH 1,00 M</h3><div class="titr-grid"><div class="bench"><svg id="tsv" viewBox="0 0 150 230" width="150" height="230"></svg><div><div class="row"><button class="btn sm" data-a="0.1">+0,1 mL</button><button class="btn sm" data-a="1">+1 mL</button><button class="btn sm" data-a="5">+5 mL</button><button class="btn sm ghost" data-a="0">Ulangi</button></div><div class="readout" id="tout"></div><div class="row"><button class="btn primary" id="tcatat">Catat titik akhir</button></div></div></div><div id="tcurve"></div></div></div>`;
  const draw=()=>{
    const lvl=10+150*(v/50),pink=v>=eq-1e-9,a=pink?Math.min(.95,.3+(v-eq)*.45):0;
    $('#tsv').innerHTML=`<rect x="22" y="10" width="14" height="150" fill="none" stroke="#9cc7d4" stroke-width="2"/><rect x="24" y="${lvl}" width="10" height="${160-lvl}" fill="#cfe9ef" opacity=".55"/><rect x="26" y="160" width="6" height="14" fill="#c4a25f"/><path d="M85 110 V135 L58 195 Q55 205 66 205 H126 Q137 205 134 195 L107 135 V110Z" fill="none" stroke="#9cc7d4" stroke-width="2"/><path d="M62 190 L88 138 H104 L130 190 Q132 200 124 200 H68 Q60 200 62 190Z" fill="${pink?'#e04a9a':'#cfe3ea'}" opacity="${pink?a:.3}"/>`;
    const tc=$('#tcurve');
    if(tc) tc.innerHTML=buildTitrationCurveSVG(v, eq);
    let msg=`Volume NaOH terpakai: ${fmt(v.toFixed(1))} mL (pH ≈ ${fmt(calcTitrationPH(v, eq).toFixed(2))}). `;
    if(!pink)msg+='Larutan dalam labu masih tidak berwarna.';
    else if(v-eq<=tol)msg+='Merah muda samar muncul dan bertahan. Titik akhir tercapai.';
    else msg+='Merah muda pekat. Titik akhir terlewati, tekan Ulangi dan tambah lebih pelan.';
    $('#tout').textContent=msg;
  };
  draw();
  $('#titr').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=+b.dataset.a;v=a===0?0:Math.round((v+a)*10)/10;if(v>50)v=50;draw()});
  $('#tcatat').onclick=()=>{
    if(v>=eq-1e-9&&v-eq<=tol){const first=!G.lab[s].titr;G.lab[s].titr=v;if(first){add(10,'Titrasi dicatat');unlockNote('titrasi');if(LABCARD[s])addEv(LABCARD[s],true)}touch();dtable();
      $('#out').textContent='Titik akhir dicatat: '+fmt(v.toFixed(1))+' mL NaOH 1,00 M untuk 5,00 mL sampel. Gunakan “Hitung molaritas”.'}
    else{if(window.recordTopicMistake)recordTopicMistake('titrasi_stoik');$('#out').textContent=v<eq?'Belum ada perubahan warna yang bertahan. Teruskan titrasi.':'Terlalu jauh melewati titik akhir. Ulangi titrasi.'}
  };
}

/* ---------- puzzle: identifikasi ion ---------- */
function openIon(){
  const R=G.lab.s2||{};
  const need=['ph','bacl2','agno3','ki'].filter(k=>!R[k]);
  if(need.length){$('#labfb').innerHTML=`<div class="fb info">Uji sampel S2 (residu botol) dengan keempat pereaksi (kertas pH, BaCl₂, AgNO₃, KI) sebelum menafsirkan hasilnya.</div>`;return}
  const rows=[['Kertas indikator → merah tua','H⁺','ada'],['BaCl₂ → endapan putih tebal','SO₄²⁻','ada'],['AgNO₃ → larutan tetap bening','Cl⁻','tidak ada'],['KI → endapan kuning cerah','Pb²⁺','ada']];
  const ions=['Cl⁻','SO₄²⁻','Pb²⁺','H⁺','Na⁺'];
  const m=modal('Identifikasi ion — Sampel S2',`<p>Cocokkan tiap pengamatan dengan ion yang diuji dan tentukan apakah ion itu ada dalam sampel.</p>${rows.map((r,i)=>`<div class="row"><span style="flex:1 1 220px">${r[0]}</span><select id="i${i}"><option value="">ion…</option>${ions.map(x=>`<option>${x}</option>`).join('')}</select><select id="e${i}"><option value="">status…</option><option>ada</option><option>tidak ada</option></select></div>`).join('')}<div id="ifb"></div>`,`<button class="btn primary" id="ichk">Periksa</button><button class="btn ghost" id="iback">Kembali ke lab</button>`);
  $('#iback').onclick=openLab;
  $('#ichk').onclick=()=>{
    let ok=0,msgs=[];
    rows.forEach((r,i)=>{const a=$('#i'+i).value,b=$('#e'+i).value;if(a===r[1]&&b===r[2])ok++;else msgs.push(`Baris ${i+1}: ${!a||!b?'belum diisi':'periksa lagi pasangan pereaksi dan ion. Ingat bahwa hasil negatif juga informasi.'}`)});
    if(ok===4){if(!G.ion){G.ion=true;add(20,'Ion teridentifikasi');unlockNote('ion')}if(window.recordTopicMastery)recordTopicMastery('pengendapan');touch();
      $('#ifb').innerHTML='<div class="fb ok">Benar. S2 mengandung H⁺ (asam), SO₄²⁻, dan Pb²⁺, tetapi tidak mengandung Cl⁻. Asamnya adalah asam sulfat yang bertimbal. Itu bukan asam klorida dan bukan larutan lab biasa.</div>'}
    else{G.wrong++;add(-2);if(window.recordTopicMistake)recordTopicMistake('pengendapan');touch();$('#ifb').innerHTML=`<div class="fb no">${ok} dari 4 benar.<br>${msgs.join('<br>')}</div>`}
  };
}

/* ---------- puzzle: penyetaraan persamaan ionik bersih & netralisasi ---------- */
function openIonEqPuzzle(){
  const eqs = [
    {
      title: '1) Pengendapan Ion Timbal (Uji KI)',
      left: [['Pb²⁺(aq)', 1], ['I⁻(aq)', 2]],
      right: [['PbI₂(s)', 1]],
      hint: 'Muatan kiri dan kanan harus sama-sama 0 (+2 + 2×(−1) = 0).'
    },
    {
      title: '2) Netralisasi Titrasi Asam Sulfat',
      left: [['H₂SO₄(aq)', 1], ['NaOH(aq)', 2]],
      right: [['Na₂SO₄(aq)', 1], ['H₂O(l)', 2]],
      hint: 'H₂SO₄ diprotik melepas 2 ion H⁺ sehingga membutuhkan 2 NaOH.'
    }
  ];
  const state = eqs.map(e => ({
    l: e.left.map(() => 1),
    r: e.right.map(() => 1)
  }));
  let fb = G.eqBal1 ? '<div class="fb ok">✔ Persamaan ionik bersih &amp; netralisasi Kasus 1 sudah tuntas disetarakan!</div>' : '';

  modal('Susun Persamaan Ionik Bersih & Netralisasi', '<div id="eq1Host"></div>', `<button class="btn primary" id="eq1chk">Periksa Persamaan</button><button class="btn ghost" id="eq1back">Kembali ke lab</button>`, 'wide');
  $('#eq1back').onclick = openLab;

  const render = () => {
    const host = $('#eq1Host');
    if (!host) return;
    const mb = host.closest('.mb');
    const prevScroll = mb ? mb.scrollTop : 0;

    host.innerHTML = `
      <p style="margin-top:0;font-size:.86rem;color:var(--muted)">Atur koefisien reaksi berikut agar jumlah atom dan total muatan kedua sisi tepat setara:</p>
      ${eqs.map((eq, ei) => `
        <div class="c2-rx-section" style="margin-bottom:12px">
          <h4 style="margin:0 0 8px;color:var(--gold)">${eq.title}</h4>
          <div class="c2-bal-eq">
            ${eq.left.map(([sp], si) => `${si > 0 ? '<span class="c2-plus">+</span>' : ''}
              <div class="c2-coef-box">
                <button class="btn sm" data-eq="${ei}" data-side="l" data-si="${si}" data-d="-1">−</button>
                <b class="mono">${state[ei].l[si]}</b>
                <button class="btn sm" data-eq="${ei}" data-side="l" data-si="${si}" data-d="1">+</button>
                <span class="mono">${sp}</span>
              </div>`).join('')}
            <span class="c2-arrow">→</span>
            ${eq.right.map(([sp], si) => `${si > 0 ? '<span class="c2-plus">+</span>' : ''}
              <div class="c2-coef-box">
                <button class="btn sm" data-eq="${ei}" data-side="r" data-si="${si}" data-d="-1">−</button>
                <b class="mono">${state[ei].r[si]}</b>
                <button class="btn sm" data-eq="${ei}" data-side="r" data-si="${si}" data-d="1">+</button>
                <span class="mono">${sp}</span>
              </div>`).join('')}
          </div>
        </div>
      `).join('')}
      <div id="eq1fb">${fb}</div>
    `;
    if (mb) mb.scrollTop = prevScroll;

    host.querySelectorAll('[data-eq]').forEach(b => {
      b.onclick = () => {
        const ei = +b.dataset.eq, side = b.dataset.side, si = +b.dataset.si, d = +b.dataset.d;
        state[ei][side][si] = Math.max(1, Math.min(4, state[ei][side][si] + d));
        fb = '';
        render();
      };
    });
  };
  $('#eq1chk').onclick = () => {
    const okCount = eqs.filter((eq, ei) =>
      eq.left.every(([, ans], si) => state[ei].l[si] === ans) &&
      eq.right.every(([, ans], si) => state[ei].r[si] === ans)
    ).length;
    if (okCount === eqs.length) {
      if (!G.eqBal1) {
        G.eqBal1 = true;
        add(10, 'Persamaan ionik bersih setara');
      }
      if (window.recordTopicMastery) recordTopicMastery('titrasi_stoik');
      touch();
      fb = '<div class="fb ok">✔ Tepat! Pb²⁺ + 2I⁻ → PbI₂(s) dan H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. Itu sebabnya rasio mol H₂SO₄ : NaOH adalah 1 : 2!</div>';
    } else {
      G.wrong++; add(-2);
      if (window.recordTopicMistake) recordTopicMistake('titrasi_stoik');
      touch();
      fb = `<div class="fb no">Baru ${okCount} dari 2 persamaan setara. Tips: cek muatan ion I⁻ (−1) vs Pb²⁺ (+2), serta jumlah H⁺ pada H₂SO₄.</div>`;
    }
    render();
  };
  render();
}

/* ---------- puzzle: hitung molaritas ---------- */
function openCalc(){
  const cand=G.samples.filter(s=>G.lab[s]&&G.lab[s].titr&&LAB[s].titr);
  if(!cand.length){$('#labfb').innerHTML='<div class="fb info">Lakukan titrasi pada sampel botol (S2) atau pembanding dulu, lalu catat titik akhirnya.</div>';return}
  let sel=cand[0];
  const m=modal('Hitung molaritas asam',`<div class="row"><label for="cs">Sampel:</label><select id="cs">${cand.map(s=>`<option value="${s}">${s.toUpperCase()} ${LAB[s].short}</option>`).join('')}</select></div>
   <div class="row"><label for="ca" style="flex:1 1 200px">1. Asam dalam sampel (dari uji ion)</label><select id="ca"><option value="">pilih…</option><option>HCl</option><option>H₂SO₄</option><option>NaOH</option></select></div>
   <div class="row"><label for="cr" style="flex:1 1 200px">2. Rasio mol asam : mol NaOH</label><select id="cr"><option value="">pilih…</option><option>1:1</option><option>1:2</option><option>2:1</option></select></div>
   <div class="row"><label for="cn" style="flex:1 1 200px">3. n NaOH yang terpakai (mmol)</label><input id="cn" type="number" step="0.1" style="width:9ch"></div>
   <div class="row"><label for="cm" style="flex:1 1 200px">4. Molaritas asam (M), volume sampel 5,00 mL</label><input id="cm" type="number" step="0.01" style="width:9ch"></div><div id="cfb"></div>`,
   `<button class="btn primary" id="cchk">Periksa</button><button class="btn ghost" id="cback">Kembali ke lab</button>`);
  $('#cback').onclick=openLab;
  $('#cs').onchange=e=>{sel=e.target.value;$('#cfb').innerHTML=''};
  $('#cchk').onclick=()=>{
    const T=LAB[sel].titr,V=G.lab[sel].titr,a=$('#ca').value,r=$('#cr').value,n=parseFloat($('#cn').value),M=parseFloat($('#cm').value),fb=[];
    const expM=V*(T.nb===2?1:2)/10; /* M = V(mmol)/nb /5.00 */
    const Mx=(V/T.nb)/5;
    if(a!==T.acid)fb.push('Asam: periksa hasil uji ion. Ada klorida atau sulfat pada sampel ini?');
    if(r!==T.ratio)fb.push('Rasio: tulis persamaan reaksinya. H₂SO₄ melepas 2 H⁺ dan HCl melepas 1 H⁺ per rumus kimia.');
    if(!(Math.abs(n-V)<=0.3))fb.push('n NaOH = M × V = 1,00 M × '+fmt(V.toFixed(1))+' mL. Satuan mmol.');
    if(!(Math.abs(M-Mx)<=Math.max(.02,Mx*.04)))fb.push(M>Mx*1.5?'Hasilmu terlalu besar. Apakah kamu memakai rasio 1:1 untuk asam diprotik?':'Molaritas = n asam ÷ 5,00 mL. n asam = n NaOH ÷ jumlah H⁺ per asam.');
    if(!fb.length){if(!G.calc[sel]){G.calc[sel]=true;add(sel==='s2'?25:10,'Molaritas dihitung');unlockNote('molar');unlockNote('titrasi')}if(window.recordTopicMastery)recordTopicMastery('titrasi_stoik');touch();
      $('#cfb').innerHTML=`<div class="fb ok">Benar. Konsentrasi ${T.acid} dalam ${LAB[sel].short} ≈ ${fmt(Mx.toFixed(2))} M.${sel==='s2'?' Itu jauh lebih pekat daripada larutan praktikum (0,10 M) dan lebih encer dari stok pekat lab (18 M). Zat ini bukan produk lab.':sel==='s3'?' Konsentrasinya sama dengan botol S2, tetapi asamnya berbeda. Konsentrasi saja tidak cukup untuk mengidentifikasi zat.':''}</div>`}
    else{G.wrong++;add(-2);if(window.recordTopicMistake)recordTopicMistake('titrasi_stoik');touch();$('#cfb').innerHTML=`<div class="fb no">${fb.join('<br>')}</div>`}
  };
}
