/* ===================== EVIDENCE BOARD ===================== */
function openBoard(){
  const m=modal('Papan Bukti',`<p style="margin-top:0;color:var(--muted);font-size:.9rem">Seret kartu untuk menata. Klik dua kartu lalu tekan “Hubungkan” untuk menguji sebuah teori. Tautan yang benar tergambar sebagai garis emas.</p><div class="boardwrap" id="bw"><svg id="bl"></svg></div><div class="row"><button class="btn primary" id="blink">Hubungkan 2 kartu terpilih</button><button class="btn sm ghost" id="bsort">📌 Rapikan Kartu</button><span class="mono" id="bsel" style="font-size:.78rem;color:var(--muted)"></span></div><div id="bfb"></div><h3 style="font-size:1.1rem;color:var(--gold);margin-top:10px">Teori yang sudah terbukti (<span id="lcnt">${G.links.length}/${LINKS.length}</span>)</h3><div id="theo"></div>`,'','wide');
  const bw=$('#bw');let sel=[];
  const cols=Math.max(1,Math.floor((bw.clientWidth-10)/146));
  G.inv.forEach((id,i)=>{
    const e=evInfo(id);if(!G.pos[id])G.pos[id]={x:10+(i%cols)*146,y:10+Math.floor(i/cols)*108};
    const c=document.createElement('div');c.className='ecard t-'+e.t;c.dataset.id=id;c.style.left=G.pos[id].x+'px';c.style.top=G.pos[id].y+'px';
    c.innerHTML=`<span class="ecard-pin" aria-hidden="true"></span><i>${e.sub}</i><b>${e.title}</b>`;bw.appendChild(c);
    let sx,sy,ol,ot,moved=false;
    c.onpointerdown=ev=>{c.setPointerCapture(ev.pointerId);sx=ev.clientX;sy=ev.clientY;ol=c.offsetLeft;ot=c.offsetTop;moved=false;c.style.zIndex=9};
    c.onpointermove=ev=>{if(!c.hasPointerCapture(ev.pointerId))return;const dx=ev.clientX-sx,dy=ev.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
      if(moved){c.style.left=Math.max(0,Math.min(bw.clientWidth-c.offsetWidth,ol+dx))+'px';c.style.top=Math.max(0,Math.min(bw.clientHeight-c.offsetHeight,ot+dy))+'px';lines()}};
    c.onpointerup=ev=>{c.style.zIndex='';if(moved){G.pos[id]={x:c.offsetLeft,y:c.offsetTop};save();lines()}
      else{const k=sel.indexOf(id);if(k>=0)sel.splice(k,1);else{sel.push(id);if(sel.length>2)sel.shift()}mark()}};
  });
  function mark(){bw.querySelectorAll('.ecard').forEach(c=>c.classList.toggle('sel',sel.includes(c.dataset.id)));$('#bsel').textContent=sel.length?sel.map(s=>evInfo(s).title).join('  ↔  '):'Belum ada kartu dipilih.'}
  function lines(){
    const svg=$('#bl');
    svg.innerHTML=G.links.map(k=>{const [a,b]=k.split('|'),A=bw.querySelector(`[data-id="${a}"]`),B=bw.querySelector(`[data-id="${b}"]`);if(!A||!B)return '';
      return `<line x1="${A.offsetLeft+66}" y1="${A.offsetTop+26}" x2="${B.offsetLeft+66}" y2="${B.offsetTop+26}" stroke="#c4a25f" stroke-width="2.5" stroke-dasharray="1 0"/><circle cx="${A.offsetLeft+66}" cy="${A.offsetTop+26}" r="4" fill="#8f2c3f"/><circle cx="${B.offsetLeft+66}" cy="${B.offsetTop+26}" r="4" fill="#8f2c3f"/>`}).join('');
  }
  function theories(){const lc=$('#lcnt');if(lc)lc.textContent=`${G.links.length}/${LINKS.length}`;$('#theo').innerHTML=G.links.map(k=>{const l=LINKS.find(x=>LINKKEY(...x[0])===k);return l?`<div class="theory">${l[1]}</div>`:''}).join('')||'<p style="color:var(--muted)">Belum ada teori terbukti.</p>'}
  $('#blink').onclick=()=>{
    if(sel.length<2){$('#bfb').innerHTML='<div class="fb info">Pilih dua kartu terlebih dahulu.</div>';return}
    const key=LINKKEY(sel[0],sel[1]),l=LINKS.find(x=>LINKKEY(...x[0])===key);
    if(G.links.includes(key)){$('#bfb').innerHTML='<div class="fb info">Tautan ini sudah kamu buat.</div>';return}
    if(l){G.links.push(key);if(window.SFX)SFX.ok();add(l[2],'Tautan benar');$('#bfb').innerHTML=`<div class="fb ok">${l[1]}</div>`;touch();lines();theories()}
    else{G.wrong++;add(-2);touch();$('#bfb').innerHTML='<div class="fb no">Belum ada bukti yang menghubungkan dua kartu ini. Coba pasangan lain, atau cari bukti pendukungnya dulu.</div>'}
    sel=[];mark();
  };
  $('#bsort').onclick=()=>{
    if(window.SFX)SFX.click();
    const cNow=Math.max(1,Math.floor((bw.clientWidth-10)/146));
    G.inv.forEach((id,i)=>{
      const nx=10+(i%cNow)*146,ny=10+Math.floor(i/cNow)*108;
      G.pos[id]={x:nx,y:ny};
      const el=bw.querySelector(`[data-id="${id}"]`);
      if(el){el.style.left=nx+'px';el.style.top=ny+'px'}
    });
    save();lines();
  };
  mark();lines();theories();
}

/* ===================== DEDUCTION ===================== */
let Q=[
 ['q1','Zat apa yang merusak halaman 14?',['Asam klorida (HCl)','Asam sulfat (H₂SO₄)','Natrium hidroksida (NaOH)','Asam asetat'],1],
 ['q2','Dari mana zat itu berasal?',['Larutan praktikum laboratorium','Pembersih toilet Pak Joko','Stok H₂SO₄ pekat laboratorium','Cairan aki mobil'],3],
 ['q3','Siapa pelakunya?',['Bu Laras Wibisono','Dimas Pratama','Pak Joko Santosa'],0],
 ['q4','Apa motif yang paling masuk akal?',['Dendam kepada sekolah','Menyembunyikan bahwa halaman 14 hanyalah salinan sebelum inspeksi museum','Merusak naskah agar asuransi sekolah cair','Tidak ada motif yang jelas'],1]
];
let STRONG=['ev_lab_bottle','ev_log','ev_receipt','ev_page','st_dimas_car'];
let DEDUCE_HINTS=[
 'Zat: uji BaCl₂ dan AgNO₃ menunjuk ke sulfat, bukan klorida.',
 'Sumber: timbal dan konsentrasi 3 M tidak cocok dengan larutan lab maupun pembersih Joko.',
 'Pelaku: periksa log akses dan kartu staf, lalu bandingkan dengan kesaksian.',
 'Motif: halaman 14 itu salinan, dan museum akan menguji semuanya besok pagi.',
 'Bukti: pilih yang paling langsung menghubungkan zat, sumber, dan orangnya.'
];
function openDeduce(){
  const evs=G.inv.filter(i=>!i.startsWith('p_'));
  const body=`<p style="margin-top:0">Susun kesimpulanmu. Jawaban yang salah mengurangi skor, jadi pastikan bukti kimiamu kuat.</p>
  ${Q.map(q=>`<div class="row"><label for="${q[0]}" style="flex:1 1 100%"><b>${q[1]}</b></label><select id="${q[0]}" style="max-width:100%"><option value="">pilih…</option>${q[2].map((o,i)=>`<option value="${i}">${o}</option>`).join('')}</select></div>`).join('')}
  <div class="row"><b style="flex:1 1 100%">Pilih tepat 3 bukti terkuat yang mendukung dakwaanmu:</b></div>
  <div class="inv" id="dev">${evs.map(i=>`<label class="item" style="cursor:pointer"><small>${evInfo(i).sub}</small><span class="mono" style="font-size:.8rem"><input type="checkbox" value="${i}"> ${evInfo(i).title}</span></label>`).join('')}</div><div id="dfb"></div>`;
  const m=modal('Deduksi Akhir',body,`<button class="btn primary" id="dgo">Ajukan dakwaan</button>`,'wide');
  $('#dgo').onclick=()=>{
    const ans=Q.map(q=>$('#'+q[0]).value),picks=[...document.querySelectorAll('#dev input:checked')].map(x=>x.value);
    if(ans.includes('')){$('#dfb').innerHTML='<div class="fb info">Jawab keempat pertanyaan dulu.</div>';return}
    if(picks.length!==3){$('#dfb').innerHTML='<div class="fb info">Pilih tepat 3 bukti (sekarang '+picks.length+').</div>';return}
    G.dq=G.dq||{};G.tries++;
    const res=Q.map((q,i)=>+ans[i]===q[3]);
    res.forEach((ok,i)=>{if(ok){if(!G.dq[Q[i][0]]){G.dq[Q[i][0]]=1;G.score=Math.min(typeof MAX_SCORE!=='undefined'?MAX_SCORE:100,G.score+10)}}else{G.score=Math.max(0,G.score-5);G.wrong++}});
    const strong=picks.filter(p=>STRONG.includes(p)).length;
    if(!G.dq.ev){G.dq.ev=1;G.score=Math.min(typeof MAX_SCORE!=='undefined'?MAX_SCORE:100,G.score+Math.round(20*strong/3))}
    let end;
    if(!res[2])end='salah';
    else if(res.every(Boolean)&&strong===3)end='sempurna';
    else if(res.every(Boolean)&&strong>=2)end='tuntas';
    else end='sebagian';
    G.lastEnd=end;touch();
    const hints=[];
    res.forEach((ok,i)=>{if(!ok&&DEDUCE_HINTS[i])hints.push(DEDUCE_HINTS[i])});
    if(strong<3&&DEDUCE_HINTS[4])hints.push(DEDUCE_HINTS[4]);
    if(end==='salah'||end==='sebagian'){
      $('#dfb').innerHTML=`<div class="fb no"><b>${end==='salah'?'Dakwaanmu ditolak. Orang yang salah.':'Dakwaan diterima sebagian.'}</b><br>${hints.join('<br>')}</div><div class="row"><button class="btn" id="dretry">Kaji ulang bukti</button><button class="btn ghost" id="dend">Akhiri kasus dengan hasil ini</button></div>`;
      $('#dretry').onclick=closeModal;$('#dend').onclick=()=>finish(end);
    } else finish(end);
  };
}
let ENDINGS={
 sempurna:['Kasus Tuntas dengan Sempurna','Di depan Bu Sekar, Bu Laras akhirnya mengaku. Ia mengganti halaman 14 dengan salinan setelah menjual aslinya, lalu menuang asam aki dari mobilnya ke halaman itu agar tim museum tidak bisa mengujinya. Kartu stafnya, struk aki, dan kimia dari botol itu merangkainya tanpa celah. Dimas dan Pak Joko dibebaskan dari kecurigaan.'],
 tuntas:['Kasus Tuntas','Bu Laras mengaku setelah bukti yang kamu susun mempersempit ruangnya. Beberapa mata rantai kimia belum kamu pakai dengan tajam, tetapi kebenarannya terungkap dan naskah asli kini dicari polisi.'],
 sebagian:['Tuntas, dengan Catatan','Pelaku yang kamu tuduh benar, tetapi alur penalaran kimiamu masih berlubang. Pengacaranya menggugat setiap celah. Kebenaran sebagian terungkap, dan Bu Sekar meminta analisis yang lebih rapi untuk kasus berikutnya.'],
 salah:['Salah Tuduh','Orang yang kamu tuduh ternyata tidak bersalah. Bukti kimia tidak mendukungnya, dan pelaku sebenarnya lolos untuk sementara. Reputasimu tercoreng, tetapi kasus ini bisa dikaji ulang.']
};
if(window.CASE1){
  window.CASE1.Q=Q;
  window.CASE1.STRONG=STRONG;
  window.CASE1.ENDINGS=ENDINGS;
  window.CASE1.DEDUCE_HINTS=DEDUCE_HINTS;
}
function finish(end){
  G.ending=end;G.done=true;if((end==='sempurna'||end==='tuntas')&&window.SFX)SFX.unlock();touch();
  const [t,n]=ENDINGS[end];
  const meta=(G.caseId===3&&window.CASE3)?window.CASE3:(G.caseId===2&&window.CASE2)?window.CASE2:window.CASE1;
  const m=modal('Kasus Selesai — THE CHEMYSTERY',`<div class="end"><p class="mono" style="color:var(--teal);letter-spacing:.2em;font-size:.72rem;margin:0">${meta.subtitle}</p><h2>${t}</h2><p>${n}</p>
   <div class="box" style="margin:14px 0"><div class="mono" style="font-size:.72rem;color:var(--muted)">PERINGKAT INVESTIGASI</div><div class="rankbig">${rank()}</div><div class="mono">Skor ${G.score} · petunjuk ${G.hints} · tautan benar ${G.links.length}/${LINKS.length}</div></div>
   <h3 style="font-size:1.1rem;color:var(--gold)">Yang kamu pakai di kasus ini</h3><ul>${meta.learned.map(x=>`<li>${x}</li>`).join('')}</ul>
   <h3 style="font-size:1.1rem;color:var(--gold);margin-top:12px">Pencapaian</h3>${ACH.map(a=>`<div class="ach ${G.ach.includes(a[0])?'':'off'}"><i></i><div><b>${a[1]}</b> <span style="color:var(--muted)">— ${a[2]}</span></div></div>`).join('')}
   <div class="note"><h4>${meta.nextTeaseTitle}</h4><p>${meta.nextTeaseBody}</p></div></div>`,
   `<button class="btn ghost" id="eclose">Tinjau kasus</button><button class="btn" id="ebadge">🏅 Kartu Lencana</button><button class="btn primary" id="emenu">Kembali ke menu</button>`,'wide');
  $('#eclose').onclick=closeModal;
  $('#ebadge').onclick=()=>{if(window.openBadgeCard)window.openBadgeCard();};
  $('#emenu').onclick=()=>{closeModal();showMenu()};
}

/* ===================== INIT ===================== */
function howTo(){
  modal('Cara Bermain — THE CHEMYSTERY',`<ul style="line-height:1.7"><li><b>Jelajahi.</b> Sentuh titik berdenyut di tiap lokasi, atau pilih dari daftar “Yang bisa diperiksa”.</li><li><b>Kumpulkan &amp; Uji Forensik.</b> Buka barang bukti, gunakan “Balik benda” (atau <b>Senter UV 365 nm &amp; Kuas Reagen</b> pada Kasus 2, serta <b>Spektrum &amp; Pelarut Kanvas</b> pada Kasus 3) untuk menyingkap jejak tersembunyi, lalu ambil sampelnya.</li><li><b>Wawancarai.</b> Ajukan pertanyaan dan tunjukkan bukti untuk menguji alibi setiap saksi.</li><li><b>Laboratorium &amp; Simulasi.</b> Uji sampel dengan pereaksi kimia, lakukan titrasi (Kasus 1), setarakan redoks &amp; Simulator Sel Volta (Kasus 2), atau uji gugus karbon &amp; pergeseran Le Chatelier / K<sub>c</sub> (Kasus 3).</li><li><b>Notebook.</b> Tekan tombol <b>“📓 Notebook”</b> di bilah atas untuk panduan rumus kimia, tabel indikator, aturan biloks, Deret Volta, serta kesetimbangan &amp; gugus fungsi.</li><li><b>Hubungkan &amp; Dakwa.</b> Rangkai teori sebab-akibat di Papan Bukti, pecahkan kunci brankas/lemari, lalu ajukan deduksi akhir.</li></ul><p style="color:var(--muted)">Semua eksperimen adalah simulasi virtual yang aman. Jangan mencoba zat berbahaya apa pun di dunia nyata. Progres tersimpan otomatis per akun siswa.</p>`);
}

