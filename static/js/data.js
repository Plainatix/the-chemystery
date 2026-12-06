/* ===================== DATA: Kasus 1 — Halaman Empat Belas ===================== */
const SAVE_KEY='chemystery_save_v1';
const MAX_SCORE=100;
const RANKS=[[0,'Trainee'],[25,'Junior Investigator'],[50,'Chemist Detective'],[75,'Senior Investigator'],[90,'Master Analyst']];

let SCENES={
  library:{name:'Ruang Baca',spots:[
    {id:'page',label:'Vitrin naskah',x:288,y:158,w:224,h:150},
    {id:'log',label:'Pembaca kartu',x:694,y:134,w:60,h:106},
    {id:'bin',label:'Tempat sampah',x:642,y:320,w:66,h:92},
    {id:'desk',label:'Meja Bu Laras',x:28,y:222,w:210,h:114},
    {id:'laras',label:'Bu Laras',x:550,y:220,w:60,h:118}]},
  lab:{name:'Laboratorium',spots:[
    {id:'bench',label:'Meja analisis',x:235,y:236,w:320,h:116},
    {id:'poster',label:'Poster tabel periodik',x:38,y:38,w:174,h:169},
    {id:'cabinet',label:'Lemari bahan',x:597,y:77,w:176,h:251},
    {id:'shelf',label:'Rak larutan praktikum',x:248,y:52,w:254,h:54},
    {id:'dimas',label:'Dimas',x:130,y:224,w:60,h:120}]},
  store:{name:'Ruang Kebersihan',spots:[
    {id:'joko',label:'Pak Joko',x:335,y:224,w:60,h:120},
    {id:'cart',label:'Troli pembersih',x:516,y:166,w:218,h:182},
    {id:'clip',label:'Papan catatan',x:58,y:78,w:174,h:129}]}
};

let PEOPLE={
  laras:{name:'Bu Laras Wibisono',role:'Pustakawan',id:'#0412',bio:'Pustakawan SMA Arkana selama 14 tahun. Penanggung jawab koleksi naskah. Rapi, tertutup, bicara pelan.'},
  dimas:{name:'Dimas Pratama',role:'Asisten laboratorium',id:'#0731',bio:'Siswa kelas XII, asisten lab. Menyiapkan larutan praktikum kelas XI setiap Jumat sore.'},
  joko:{name:'Pak Joko Santosa',role:'Petugas kebersihan',id:'#0218',bio:'Bekerja di sekolah 9 tahun. Membersihkan perpustakaan tiap sore dengan pembersih toilet berbasis asam.'}
};

let TALK={
 laras:{ topics:[
  {id:'t1',q:'Kapan terakhir Anda meninggalkan perpustakaan kemarin?',a:'Pukul 17.10 tepat. Saya mengunci pintu utama, lalu langsung pulang menemui ibu saya di rumah.',st:'st_laras_leave'},
  {id:'t2',q:'Siapa saja yang memiliki akses mendekati vitrin naskah?',a:'Secara resmi hanya saya dan Kepala Sekolah. Namun Pak Joko memegang kunci cadangan dan sering membersihkan ruang baca malam hari tanpa pengawasan!'},
  {id:'t3',q:'Apakah Anda mencurigai seseorang dalam kejadian ini?',a:'Saya curiga Pak Joko pelakunya! Kemarin sore saya melihat dia mondar-mandir di dekat vitrin membawa ember dan cairan pembersih berbau tajam. Sangat mungkin dia ceroboh menumpahkannya atau sengaja merusak naskah itu!',st:'st_laras_joko'}],
  present:{
   ev_log:{a:'Kartu staf #0412 sering saya letakkan di meja kerja saat terburu-buru. Pak Joko bisa saja mengambil dan memakainya untuk membuka pintu belakang!'},
   ev_receipt:{a:'Itu struk servis penggantian aki mobil saya tiga hari lalu. Aki mobil tidak ada hubungannya sama sekali dengan naskah kuno perpustakaan.'},
   ev_page:{a:'Halaman itu sangat rapuh dan bernilai tinggi bagi sekolah. Saya menjaga koleksi ini selama belasan tahun, tidak mungkin saya merusaknya!'},
   st_dimas_car:{a:'Dimas hanya asal tebak. Di parkiran staf ada beberapa mobil putih lain, bukan cuma milik saya.'},
   st_joko_dimas:{a:'Nah, kesaksian Pak Joko membuktikan bahwa Dimas juga berkeliaran membawa cairan kimia! Jangan hanya menyudutkan saya.'},
   ev_lab_bottle:{a:'Saya mengelola buku dan naskah kuno, bukan laboratorium kimia. Periksa orang-orang yang biasa bermain zat kimia!'}
  }},
 dimas:{ topics:[
  {id:'t1',q:'Anda berada di laboratorium sampai pukul berapa kemarin?',a:'Pukul 18.00 tepat. Saya bertugas menyiapkan 10 botol larutan praktikum kelas XI secara teliti dan sesuai modul.'},
  {id:'t2',q:'Bahan kimia apa saja yang Anda ambil dari lemari stok?',a:'Hanya asam sulfat pekat 18 M untuk diencerkan menjadi 0,10 M. Botol induk langsung saya kembalikan dan segelnya saya paraf. Semuanya tercatat di log lemari.'},
  {id:'t3',q:'Siapa yang Anda curigai di balik kerusakan naskah ini?',a:'Saya tidak ingin menuduh tanpa bukti. Hanya saja, waktu saya pulang jam enam sore kemarin, saya sempat melihat mobil sedan putih Bu Laras masih terparkir di sekolah. Padahal beliau bilang sudah pulang lebih awal.',st:'st_dimas_laras'}],
  present:{
   ev_storage:{a:'Log lemari bahan membuktikan segel stok pekat tetap utuh dan 10 botol praktikum lengkap. Tidak ada setetes pun zat lab yang hilang.'},
   ev_lab_bottle:{a:'Hasil lab membuktikan cairan di naskah adalah asam 3 M dan mengandung timbal. Di lab sekolah kita hanya punya asam sulfat murni tanpa timbal. Cairan itu kemungkinan besar asam aki yang dibawa dari luar.'},
   st_joko_dimas:{a:'Kemarin sore saya hanya membawa botol aquades steril untuk persiapan praktikum kelas XI. Semua bahan kimia tersimpan rapi di lemari terkunci dan ada catatannya.'}
  }},
 joko:{ topics:[
  {id:'t1',q:'Bagaimana jadwal kerja Anda membersihkan perpustakaan kemarin?',a:'Pukul 18.30 saya masuk mengepel lantai perpustakaan, lalu membersihkan toilet lantai dua. Pukul 19.15 pekerjaan saya tuntas dan saya langsung pulang naik motor.'},
  {id:'t2',q:'Apakah Anda melihat kejanggalan atau orang lain di perpustakaan?',a:'Kemarin sore sekitar jam setengah enam, saya lihat asisten lab mondar-mandir di dekat koridor perpustakaan bawa botol cairan. Wajahnya kelihatan buru-buru.',st:'st_joko_dimas'},
  {id:'t3',q:'Bu Laras curiga cairan pembersih Anda yang merusak naskah. Tanggapan Anda?',a:'Tuduhan Bu Laras itu fitnah tidak berdasar! Pembersih toilet saya adalah asam klorida encer yang baunya khas menyengat dan tersimpan di ruang kebersihan. Saya tidak pernah menyentuh vitrin naskah!'}],
  present:{
   ev_joko_note:{a:'Itu catatan paraf kerja saya. Pukul 19.15 pekerjaan saya selesai dan saya langsung pulang. Silakan cek satpam gerbang.'},
   ev_lab_cleaner:{a:'Hasil lab membuktikan cairan pembersih saya adalah HCl dan tidak ada endapan sulfat atau timbal sama sekali. Itu membuktikan saya bersih dari tuduhan!'},
   st_laras_joko:{a:'Bu Laras jangan lempar batu sembunyi tangan! Beliau sendiri yang panik semalaman dan mobil putihnya ada di parkiran sampai malam.'},
   ev_log:{a:'Kartu saya #0218 tercatat masuk 18.30 dan keluar 19.15. Akses vitrin pukul 19.44 itu memakai kartu Bu Laras #0412, bukan kartu saya!'}
  }}
};

let ST={
 st_laras_leave:{title:'Laras: pulang 17.10',txt:'Bu Laras bersikukuh meninggalkan perpustakaan pukul 17.10 dan vitrin terkunci aman.',by:'Bu Laras'},
 st_laras_joko:{title:'Laras: menuduh Pak Joko',txt:'Bu Laras menuduh Pak Joko sering membawa cairan kimia pembersih malam hari dan punya kunci cadangan.',by:'Bu Laras'},
 st_joko_dimas:{title:'Joko: asisten lab mondar-mandir',txt:'Pak Joko melihat asisten lab mondar-mandir di dekat koridor perpustakaan kemarin sore membawa botol cairan.',by:'Pak Joko'},
 st_dimas_laras:{title:'Dimas: mobil Bu Laras di sekolah',txt:'Dimas melihat mobil putih Bu Laras masih terparkir di sekolah pukul 18.00 kemarin sore saat dia pulang.',by:'Dimas'}
};

/* hasil uji lab per sampel */
let LAB={
 s1:{name:'Noda halaman 14',short:'Swab noda',color:'#7a4b27',
   ph:{r:'Kertas indikator: merah tua',v:'merah'},bacl2:{r:'Endapan putih terbentuk',v:'ppt putih'},agno3:{r:'Larutan tetap bening, tidak ada endapan',v:'tidak ada'},ki:{r:'Endapan kuning tipis',v:'ppt kuning tipis'},titr:null},
 s2:{name:'Residu botol tanpa label',short:'Botol buangan',color:'#bcd9e0',
   ph:{r:'Kertas indikator: merah tua',v:'merah'},bacl2:{r:'Endapan putih tebal',v:'ppt putih'},agno3:{r:'Larutan tetap bening, tidak ada endapan',v:'tidak ada'},ki:{r:'Endapan kuning cerah',v:'ppt kuning'},titr:{eq:30.0,acid:'H₂SO₄',ratio:'1:2',nb:2,M:3.0}},
 s3:{name:'Pembersih toilet Pak Joko',short:'Pembersih toilet',color:'#d8e6c8',
   ph:{r:'Kertas indikator: merah',v:'merah'},bacl2:{r:'Larutan tetap bening, tidak ada endapan',v:'tidak ada'},agno3:{r:'Endapan putih menggumpal',v:'ppt putih'},ki:{r:'Larutan tetap bening',v:'tidak ada'},titr:{eq:15.0,acid:'HCl',ratio:'1:1',nb:1,M:3.0}},
 s4:{name:'Larutan praktikum lab',short:'Larutan praktikum',color:'#d9e3ee',
   ph:{r:'Kertas indikator: merah-oranye',v:'merah-oranye'},bacl2:{r:'Endapan putih',v:'ppt putih'},agno3:{r:'Larutan tetap bening',v:'tidak ada'},ki:{r:'Larutan tetap bening',v:'tidak ada'},titr:{eq:1.0,acid:'H₂SO₄',ratio:'1:2',nb:2,M:0.1}}
};
let TESTS=[['ph','Kertas pH'],['bacl2','BaCl₂'],['agno3','AgNO₃'],['ki','KI'],['titr','Titrasi']];
let LABCARD={s1:'ev_lab_stain',s2:'ev_lab_bottle',s3:'ev_lab_cleaner',s4:'ev_lab_prac'};

/* Buku kimia */
let NOTES={
 solub:{t:'Aturan kelarutan ringkas',p:'Ag⁺ + Cl⁻ → AgCl (putih). Ba²⁺ + SO₄²⁻ → BaSO₄ (putih). Pb²⁺ + 2 I⁻ → PbI₂ (kuning cerah). Pengendapan terjadi ketika hasil kali ion melewati batas kelarutan senyawanya.'},
 ph:{t:'Asam, basa, dan pH',p:'pH = −log [H⁺]. Larutan asam kuat pekat berpH sangat rendah (0–1), kertas indikator universal menjadi merah. Nilai pH saja tidak menyebutkan jenis asamnya.'},
 kertas:{t:'Asam dan kertas',p:'Kertas adalah selulosa. Asam sulfat bersifat dehidrator: ia menarik unsur air dari selulosa sehingga kertas menjadi cokelat hingga hitam. Saat tetesan asam encer mengering, konsentrasinya naik dan kerusakan yang sama muncul.'},
 titrasi:{t:'Titrasi asam-basa',p:'Titik ekuivalen tercapai ketika mol H⁺ sama dengan mol OH⁻. Rumus: a·Ma·Va = b·Mb·Vb, dengan a dan b jumlah H⁺ atau OH⁻ per rumus kimia. H₂SO₄ diprotik (a = 2); HCl monoprotik (a = 1).'},
 elektron:{t:'Susunan elektron',p:'Elektron mengisi kulit 2, 8, 8, … Elektron pada kulit terluar adalah elektron valensi, dan untuk golongan A jumlahnya sama dengan nomor golongan. Contoh: Na (Z = 11) → 2.8.1 sehingga golongan IA.'},
 ion:{t:'Mengenali ion dengan pengendapan',p:'Satu pereaksi menguji satu ion. Hasil negatif sama informatifnya dengan hasil positif: tidak ada endapan AgCl berarti tidak ada Cl⁻ dalam sampel.'},
 aki:{t:'Asam aki',p:'Elektrolit aki timbal-asam berisi H₂SO₄ sekitar 4–5 M. Pelatnya Pb dan PbO₂, sehingga cairan aki bekas mengandung jejak Pb²⁺. Larutan asam sulfat laboratorium tidak mengandung timbal.'},
 molar:{t:'Molaritas dari titrasi',p:'n(OH⁻) = M basa × V basa. n asam = n basa ÷ rasio mol H⁺ per asam. M asam = n asam ÷ V sampel. Selalu tulis persamaan reaksinya dulu agar rasio molnya benar.'}
};

/* Bukti */
let EV={
 ev_letter:{t:'bukti',title:'Surat Museum Daerah',sub:'Dokumen',
   front:`<h4>MUSEUM DAERAH — Divisi Konservasi</h4><p class="mono">Perihal: Inspeksi Naskah Herbarium Arkana</p><p>Tim kami akan memeriksa seluruh halaman naskah pada pukul 08.00 esok hari, termasuk uji kertas dan tinta. Halaman yang rusak sebelum pemeriksaan tidak dapat dinilai dan dicatat sebagai kerugian inventaris, atas tanggung jawab pengelola koleksi.</p><span class="stamp">Diterima</span>`,
   back:`<p class="mono">Catatan tangan Kepala Sekolah:</p><p>“Bu Laras sangat tegang sejak surat ini datang. Tolong diperiksa dengan teliti.”</p>`},
 ev_page:{t:'bukti',title:'Halaman 14 naskah',sub:'Barang bukti',
   front:`<h4>Naskah Herbarium Arkana, hal. 14</h4><p>Halaman ini ditemukan pukul 07.10 dengan noda <b>cokelat kehitaman</b> di sudut kanan bawah. Serat kertas rapuh dan tampak hangus, tepi noda mengeras.</p><span class="stain"></span><p class="mono">Gunakan “Balik benda” untuk memeriksa sisi belakang.</p>`,
   back:`<p class="mono">SISI BELAKANG, di bawah noda:</p><p>Tersisa potongan cap air tipis bertuliskan <b>“…per One 80gsm”</b>. Itu kertas fotokopi modern, bukan kertas naskah abad ke-19. <b>Halaman ini adalah salinan.</b></p>`},
 ev_log:{t:'bukti',title:'Log akses pintu',sub:'Dokumen',
   front:`<h4>LOG KARTU AKSES — Perpustakaan</h4><table><tr><th>Jam</th><th>Kartu</th><th>Pintu</th><th>Arah</th></tr><tr><td>17.10</td><td>#0412</td><td>Depan</td><td>keluar</td></tr><tr><td>18.30</td><td>#0218</td><td>Belakang</td><td>masuk</td></tr><tr><td>19.15</td><td>#0218</td><td>Belakang</td><td>keluar</td></tr><tr><td>19.42</td><td>#0412</td><td>Belakang</td><td>masuk</td></tr><tr><td>19.58</td><td>#0412</td><td>Belakang</td><td>keluar</td></tr></table>`,
   back:`<p class="mono">CATATAN TEKNISI:</p><p>Alarm vitrin dinonaktifkan pukul <b>19.44</b> dengan PIN staf. Pintu belakang tidak memiliki CCTV.</p>`},
 ev_bin:{t:'bukti',title:'Botol tanpa label',sub:'Barang bukti',sample:'s2',
   front:`<h4>Botol plastik 100 mL</h4><p>Ditemukan di tempat sampah luar sudut perpustakaan. Tidak berlabel, tutup hilang. Sekitar 5 mL cairan bening tersisa di dalamnya.</p><p class="mono">Gunakan “Balik benda”.</p>`,
   back:`<p class="mono">DASAR BOTOL:</p><p>Cap “HDPE 2”. Bekas pita label dilepas dengan sengaja. Tidak ada sidik jari yang bisa diambil dari permukaan basah.</p>`},
 ev_receipt:{t:'bukti',title:'Struk Bengkel Aki Jaya',sub:'Dokumen',
   front:`<h4>BENGKEL AKI JAYA</h4><table><tr><td>Tgl</td><td>3 hari sebelum kejadian</td></tr><tr><td>Pelanggan</td><td>L. Wibisono</td></tr><tr><td>Jasa</td><td>Ganti aki mobil</td></tr></table>`,
   back:`<p class="mono">CATATAN KASIR:</p><p>Aki lama <b>dibawa pulang pelanggan</b>, tidak dititipkan untuk didaur ulang.</p>`},
 ev_storage:{t:'bukti',title:'Log lemari bahan',sub:'Dokumen',
   front:`<h4>LOG LEMARI BAHAN KIMIA — Jumat</h4><table><tr><td>H₂SO₄ pekat</td><td>18 M, segel utuh, paraf D.P.</td></tr><tr><td>Larutan praktikum</td><td>H₂SO₄ 0,10 M × 10 botol, lengkap</td></tr><tr><td>HCl pekat</td><td>Tidak dibuka</td></tr><tr><td>Garam Pb</td><td>Tidak ada stok</td></tr></table>`,
   back:`<p class="mono">PENGAWAS LAB:</p><p>Tidak ada selisih stok. Lemari dikunci pukul 18.05.</p>`},
 ev_joko_note:{t:'bukti',title:'Catatan jam kerja Joko',sub:'Dokumen',
   front:`<h4>CATATAN KERJA — Pak Joko</h4><table><tr><td>18.30</td><td>Mulai: lantai perpustakaan</td></tr><tr><td>19.00</td><td>Toilet, lantai 2</td></tr><tr><td>19.15</td><td>Selesai, pulang</td></tr></table>`,
   back:`<p class="mono">Di pinggir kertas:</p><p>“Pembersih toilet: asam klorida 3 M, kemasan lama dari toko bahan bangunan.”</p>`}
};
/* kartu otomatis: lab, saksi, orang */
function evInfo1(id){
  if(CASE1.EV[id]) return CASE1.EV[id];
  if(CASE1.ST[id]) return {t:'saksi',title:CASE1.ST[id].title,sub:'Kesaksian',front:`<h4>Kesaksian: ${CASE1.ST[id].by}</h4><p>${CASE1.ST[id].txt}</p>`,back:`<p class="mono">Kesaksian belum diuji silang.</p>`};
  if(id.startsWith('p_')){const p=CASE1.PEOPLE[id.slice(2)];return p?{t:'orang',title:p.name,sub:p.role,front:`<h4>${p.name}</h4><p class="mono">${p.role} · ID staf ${p.id}</p><p>${p.bio}</p>`,back:`<p class="mono">ID kartu staf: ${p.id}</p>`}:{t:'orang',title:id,sub:'',front:'',back:''};}
  const sid=Object.keys(CASE1.LABCARD).find(k=>CASE1.LABCARD[k]===id);
  if(sid){const L=CASE1.LAB[sid],R=(window.G&&G.lab&&G.lab[sid])||{};
    const rows=CASE1.TESTS.map(([k,n])=>R[k]?`<tr><td>${n}</td><td>${k==='titr'?R[k]+' mL NaOH 1,00 M':CASE1.LAB[sid][k].v}</td></tr>`:'').join('');
    const m=window.G&&G.calc&&G.calc[sid]?`<p class="mono">Molaritas asam ≈ ${(CASE1.LAB[sid].titr.M).toFixed(2).replace('.',',')} M (${CASE1.LAB[sid].titr.acid})</p>`:'';
    return {t:'lab',title:'Hasil: '+L.short,sub:'Hasil lab',front:`<h4>Hasil lab: ${L.name}</h4><table>${rows||'<tr><td>Belum ada uji</td></tr>'}</table>${m}`,back:`<p class="mono">Diuji pada simulasi laboratorium sekolah. Semua prosedur bersifat virtual.</p>`};}
  return {t:'bukti',title:id,sub:'',front:'',back:''};
}
function evInfo(id){
  if(window.G && window.G.caseId === 3 && window.CASE3) return window.CASE3.evInfo(id);
  if(window.G && window.G.caseId === 2 && window.CASE2) return window.CASE2.evInfo(id);
  return evInfo1(id);
}

/* Tautan valid di papan bukti */
let LINKS=[
 [['ev_lab_stain','ev_lab_bottle'],'Noda di halaman dan residu di botol memberi hasil uji yang sama: sulfat positif, klorida negatif, timbal positif. Botol itu hampir pasti wadah zat perusak.',12],
 [['ev_lab_bottle','ev_lab_cleaner'],'Pembersih Joko mengandung Cl⁻ dan tanpa sulfat atau timbal. Zat di halaman bukan pembersih Joko.',12],
 [['ev_lab_bottle','ev_lab_prac'],'Larutan praktikum (0,10 M, tanpa Pb²⁺) berbeda dari zat dalam botol (3,00 M, mengandung Pb²⁺). Zat itu tidak berasal dari lab.',12],
 [['ev_receipt','ev_lab_bottle'],'Aki bekas dibawa pulang dan botol berisi H₂SO₄ ±3 M bertimbal. Asam aki adalah satu-satunya sumber yang cocok.',15],
 [['ev_log','p_laras'],'Kartu #0412 milik Bu Laras tercatat masuk pukul 19.42 lewat pintu belakang, padahal ia mengaku pulang 17.10.',12],
 [['st_laras_leave','st_dimas_car'],'Pengakuan Laras (pulang 17.10) bertentangan dengan kesaksian Dimas (mobilnya masih ada pukul 18.00).',12],
 [['st_dimas_car','st_joko_car'],'Dua saksi independen melihat mobil putih Laras jauh setelah jam pulang yang ia klaim.',10],
 [['ev_page','ev_letter'],'Halaman 14 adalah salinan modern. Dengan inspeksi museum esok pagi, merusaknya akan mencegah pengujian dan menutupi kenyataan.',15],
 [['ev_storage','p_dimas'],'Stok lab Dimas lengkap dan tanpa timbal. Ia tidak punya sumber maupun alasan teknis untuk zat itu.',10],
 [['ev_log','ev_joko_note'],'Joko keluar pukul 19.15, sedangkan alarm vitrin dimatikan pukul 19.44. Joko sudah pergi.',10]
];
const LINKKEY=(a,b)=>[a,b].sort().join('|');

/* Tujuan + petunjuk bertingkat */
let OBJ=[
 {id:'o1',t:'Periksa naskah di Ruang Baca dan ambil sampel noda',done:()=>G.samples.includes('s1'),h:['Mulai dari vitrin naskah di Ruang Baca.','Klik vitrin, lalu pilih “Ambil sampel noda”.','Vitrin naskah → tombol Ambil sampel noda (swab).']},
 {id:'o2',t:'Temukan botol buangan dan ambil sampelnya',done:()=>G.samples.includes('s2'),h:['Pelaku mungkin membuang wadah zatnya.','Periksa tempat sampah di Ruang Baca.','Tempat sampah → Ambil residu botol.']},
 {id:'o3',t:'Wawancarai Bu Laras, Dimas, dan Pak Joko',done:()=>['laras','dimas','joko'].every(k=>Object.keys(G.topics).some(x=>x.startsWith(k+':'))),h:['Setiap orang ada di lokasinya masing-masing.','Laras di Ruang Baca, Dimas di Lab, Joko di Ruang Kebersihan.','Klik sosok masing-masing lalu ajukan semua pertanyaan.']},
 {id:'o4',t:'Kumpulkan sampel pembanding (pembersih Joko, larutan lab)',done:()=>G.samples.includes('s3')&&G.samples.includes('s4'),h:['Pembanding diperlukan agar zat bisa dikecualikan.','Rak larutan di lab dan troli di Ruang Kebersihan.','Rak larutan praktikum → ambil; Troli pembersih → ambil botol.']},
 {id:'o5',t:'Uji sampel di meja analisis laboratorium',done:()=>Object.keys(G.lab).length>=3,h:['Meja analisis di laboratorium adalah pusatnya.','Pilih sampel di rak lalu teteskan pereaksi.','Uji minimal tiga sampel dengan kertas pH, BaCl₂, AgNO₃, KI.']},
 {id:'o6',t:'Identifikasi ion dari hasil pengendapan',done:()=>G.ion,h:['Buka “Identifikasi ion” di meja analisis.','Cocokkan pereaksi dan hasil dengan ion yang diuji.','BaCl₂ → SO₄²⁻, AgNO₃ → Cl⁻, KI → Pb²⁺, kertas merah → H⁺.']},
 {id:'o7',t:'Hitung molaritas asam dalam botol lewat titrasi',done:()=>!!G.calc.s2,h:['Titrasi memberi volume NaOH hingga netral.','Titrasi 5,00 mL sampel dengan NaOH 1,00 M, catat titik akhir.','n NaOH = 30 mmol; H₂SO₄ diprotik sehingga rasio asam:basa = 1:2.']},
 {id:'o8',t:'Pecahkan kode lemari bahan',done:()=>G.lock,h:['Ada catatan tempel di lemari bahan.','Poster tabel periodik membantu menentukan angka-angkanya.','S (Z=16) → 2.8.6 → 6; Cl golongan VIIA → 7; Na → 11.']},
 {id:'o9',t:'Hubungkan sedikitnya 6 petunjuk di Papan Bukti',done:()=>G.links.length>=6,h:['Buka Papan Bukti dan pilih dua kartu.','Cari bukti yang saling menguatkan atau bertentangan.','Contoh: log akses + kartu Laras; botol + struk aki.']},
 {id:'o10',t:'Ajukan deduksi akhir',done:()=>G.done,h:['Setelah cukup bukti, buka tombol Deduksi.','Jawab zat, sumber, pelaku, motif, dan pilih 3 bukti terkuat.','Pelaku punya akses lewat kartu #0412 dan sumber asamnya aki mobil.']}
];

let ACH=[
 ['a1','Tiga Suara','Wawancarai ketiga orang.',()=>OBJ[2].done()],
 ['a2','Tangan Mantap','Selesaikan titrasi dengan benar.',()=>G.lab.s2&&G.lab.s2.titr],
 ['a3','Pemecah Kode','Buka lemari bahan.',()=>G.lock],
 ['a4','Kolektor','Kumpulkan seluruh barang bukti.',()=>Object.keys(EV).every(k=>G.inv.includes(k))],
 ['a5','Tanpa Bantuan','Selesaikan kasus tanpa petunjuk.',()=>G.done&&G.hints===0],
 ['a6','Jaring Laba-laba','Buat 8 tautan di papan bukti.',()=>G.links.length>=8],
 ['a7','Deduksi Sempurna','Jawab semua pertanyaan deduksi dengan benar.',()=>G.ending==='sempurna']
];

window.CASE1 = {
  caseId: 1,
  title: 'Kasus 1: Halaman Empat Belas',
  subtitle: 'THE CHEMYSTERY · KASUS 1: HALAMAN EMPAT BELAS',
  defaultScene: 'library',
  defaultNotes: ['solub'],
  learned: [
    'pH dan sifat asam kuat',
    'Reaksi pengendapan untuk mengenali SO₄²⁻, Cl⁻, dan Pb²⁺',
    'Titrasi asam-basa dan stoikiometri H₂SO₄ diprotik',
    'Struktur atom: elektron valensi dan golongan'
  ],
  nextTeaseTitle: 'Petunjuk untuk kasus berikutnya',
  nextTeaseBody: 'Di laci Bu Laras ada kartu nama bertulis “Atelier Vermilion — Kurator Pribadi”, dengan simbol Hg dan S. Siapa pembeli naskah asli itu? Kasus 2 akan menjawabnya.',
  SCENES, PEOPLE, TALK, ST, LAB, TESTS, LABCARD, NOTES, EV, LINKS, OBJ, ACH,
  evInfo: evInfo1
};
