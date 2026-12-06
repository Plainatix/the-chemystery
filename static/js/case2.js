/* ===================== KASUS 2: TINTA YANG MENGHILANG (REDOKS & ELEKTROKIMIA) ===================== */
(function() {
  const SCENES2 = {
    gallery: {
      name: 'Galeri Vermilion',
      spots: [
        { id: 'contract', label: 'Vitrin kontrak asli', x: 288, y: 158, w: 224, h: 150 },
        { id: 'safe', label: 'Brankas elektrokimia', x: 30, y: 178, w: 176, h: 158 },
        { id: 'basket', label: 'Keranjang arsip', x: 642, y: 315, w: 76, h: 96 },
        { id: 'reader2', label: 'Panel akses galeri', x: 694, y: 134, w: 60, h: 106 },
        { id: 'mahesa', label: 'Raden Mahesa', x: 550, y: 220, w: 60, h: 118 }
      ]
    },
    studio: {
      name: 'Studio Restorasi',
      spots: [
        { id: 'electro_bench', label: 'Meja uji redoks & Volta', x: 235, y: 236, w: 320, h: 116 },
        { id: 'volta_poster', label: 'Poster Deret Volta & Biloks', x: 38, y: 38, w: 174, h: 169 },
        { id: 'ink_shelf', label: 'Rak larutan restorasi', x: 248, y: 52, w: 254, h: 54 },
        { id: 'cabinet2', label: 'Lemari arsip studio', x: 597, y: 77, w: 176, h: 251 },
        { id: 'nadia', label: 'Nadia Kusuma', x: 130, y: 224, w: 60, h: 120 }
      ]
    },
    utility: {
      name: 'Ruang Panel & Arsip',
      spots: [
        { id: 'bima', label: 'Pak Bima', x: 335, y: 224, w: 60, h: 120 },
        { id: 'supply_rack', label: 'Rak cairan & sel cadangan', x: 516, y: 166, w: 218, h: 182 },
        { id: 'breaker', label: 'Panel catatan Bima', x: 58, y: 78, w: 174, h: 129 }
      ]
    }
  };

  const PEOPLE2 = {
    mahesa: {
      name: 'Raden Mahesa',
      role: 'Kurator & Pemilik Galeri',
      id: '#0801',
      bio: 'Pemilik Atelier Vermilion. Kolektor naskah langka yang namanya dikaitkan dengan pembelian ilegal halaman 14 Herbarium Arkana.'
    },
    nadia: {
      name: 'Nadia Kusuma',
      role: 'Restorer Naskah Kuno',
      id: '#0814',
      bio: 'Ahli konservasi kertas di Atelier Vermilion. Terbiasa memakai larutan reduktor ringan (asam askorbat) untuk membersihkan noda karat besi.'
    },
    bima: {
      name: 'Pak Bima Wijaya',
      role: 'Teknisi & Keamanan Gedung',
      id: '#0822',
      bio: 'Teknisi gedung selama 6 tahun. Merawat panel kelistrikan, baterai cadangan sel elektrokimia, dan kebersihan koridor.'
    }
  };

  const TALK2 = {
    mahesa: {
      topics: [
        {
          id: 't1',
          q: 'Kapan Anda meninggalkan Galeri Vermilion semalam?',
          a: 'Pukul 17.30 saya sudah pulang ke rumah untuk menghadiri jamuan makan malam. Saya tidak kembali lagi ke galeri sampai pagi ini.',
          st: 'st2_mahesa_alibi'
        },
        {
          id: 't2',
          q: 'Apa hubungan Atelier Vermilion dengan Bu Laras dari SMA Arkana?',
          a: 'Kami hanya pernah berkomunikasi soal jasa penilaian koleksi buku tua, tidak pernah ada transaksi jual-beli naskah apa pun.'
        },
        {
          id: 't3',
          q: 'Siapa yang menurut Anda melunturkan tinta kontrak di vitrin?',
          a: 'Nadia satu-satunya orang di sini yang paham bahan kimia pemudar noda tinta! Sangat mungkin ia panik lalu melunturkan dokumen yang salah.',
          st: 'st2_mahesa_nadia'
        }
      ],
      present: {
        ev2_log: { a: 'Kartu akses #0801 memang milik saya, tetapi mungkin sempat tertinggal di meja resepsionis atau disalin orang lain.' },
        ev2_memo: { a: 'Itu... hanya draf penawaran yang belum pernah disetujui! Dan cairan pemutih itu untuk membersihkan lantai marmer galeri, bukan kontrak!' },
        ev2_contract: { a: 'Kertas kontrak itu sudah terlalu tua, wajar saja kalau tintanya memudar sendiri terkena udara lembap.' },
        ev2_lab_stain: { a: 'Bercak klorida di kertas? Bisa saja terbawa udara dari ruang kebersihan di lantai bawah!' },
        ev2_lab_bottle: { a: 'Saya kolektor seni, bukan ahli kimia. Dari mana saya tahu soal oksidator hipoklorit dan bilangan oksidasi?' },
        st2_nadia_mahesa: { a: 'Nadia hanya melihat bayangan orang lain di koridor gelap dan mengira itu saya.' },
        st2_bima_bottle: { a: 'Pak Bima salah melihat label paket! Itu cairan pengkilap batu pualam untuk ruang pamer.' }
      }
    },
    nadia: {
      topics: [
        {
          id: 't1',
          q: 'Sampai pukul berapa Anda bekerja di Studio Restorasi?',
          a: 'Saya selesai merestorasi manuskrip pukul 18.00 tepat, mengunci lemari bahan studio, lalu langsung pulang naik kereta.'
        },
        {
          id: 't2',
          q: 'Bahan kimia apa yang Anda gunakan untuk memudarkan noda?',
          a: 'Saya hanya memakai asam askorbat (vitamin C) sebagai reduktor lemah untuk noda karat besi (Fe³⁺ → Fe²⁺). Saya tidak pernah menyimpan pemutih klorin karena dapat menghancurkan serat kertas kuno!'
        },
        {
          id: 't3',
          q: 'Apakah Anda melihat aktivitas mencurigakan di galeri kemarin?',
          a: 'Sekitar pukul 21.10 saat saya kembali ke halte dekat gedung karena payung tertinggal, saya melihat Pak Mahesa masuk lagi ke lobi galeri membawa tas kerja hitam.',
          st: 'st2_nadia_mahesa'
        }
      ],
      present: {
        ev2_studio_log: { a: 'Lihat sendiri catatan stok studio: tidak ada natrium hipoklorit (NaClO). Semua larutan reduktor asam askorbat saya masih utuh.' },
        ev2_lab_restorer: { a: 'Benar, cairan saya bersifat asam lemah dan berperan sebagai reduktor yang melunturkan KMnO₄, bukan oksidator basa seperti pemutih!' },
        ev2_lab_bottle: { a: 'Jika uji KI + amilum berubah biru pekat dan AgNO₃ membentuk endapan putih AgCl, itu pasti oksidator hipoklorit (ClO⁻ → Cl⁻). Itu merusak dokumen secara sengaja!' },
        ev2_contract: { a: 'Pola pendaran di bawah UV 365 nm jelas menunjukkan tetesan basa oksidator dari atas, lalu ikatan besi-tanin teroksidasi. Kalau pakai kuas reagen Fe²⁺, bayangan tanda tangannya bisa direkonstruksi!' },
        st2_mahesa_nadia: { a: 'Tuduhan Pak Mahesa tidak masuk akal! Zat di botol gelap itu basa kuat dan oksidator, berkebalikan dengan larutan asam reduktor di studio saya.' }
      }
    },
    bima: {
      topics: [
        {
          id: 't1',
          q: 'Apa yang Anda kerjakan di ruang panel malam kemarin?',
          a: 'Dari pukul 18.30 sampai 20.00 saya mengganti sel aki darurat di panel listrik, lalu mengepel koridor lantai satu dengan cairan pembersih netral sebelum pulang.'
        },
        {
          id: 't2',
          q: 'Apakah Anda mengetahui pengiriman bahan kimia dari luar gedung?',
          a: 'Dua hari lalu ada kurir mengantar paket botol kaca gelap bertanda korosif/oksidator langsung ke ruang pribadi Raden Mahesa, bukan ke studio Nadia.',
          st: 'st2_bima_bottle'
        },
        {
          id: 't3',
          q: 'Bagaimana cara kerja brankas sensor elektrokimia di galeri?',
          a: 'Brankas itu memakai sensor sel Volta standar Zn | Zn²⁺ || Cu²⁺ | Cu. Kode pembukanya sama persis dengan tegangan E°sel dalam Volt (3 digit). Poster Deret Volta di studio bisa membantu menghitungnya.'
        }
      ],
      present: {
        ev2_bima_note: { a: 'Itu log kerja saya pukul 18.30–20.00. Setelah pukul delapan malam saya sudah keluar lewat pos satpam.' },
        ev2_lab_cleaner: { a: 'Cairan koridor saya pH 7 netral, tidak mengoksidasi KI dan tidak membentuk endapan AgCl. Jadi jelas bukan pembersih saya.' },
        ev2_log: { a: 'Kartu saya #0822 keluar pukul 20.00. Yang membuka galeri pukul 21.12 adalah kartu #0801 milik Raden Mahesa!' },
        ev2_bottle: { a: 'Botol kaca amber itu persis dengan yang dikirim kurir dua hari lalu ke ruang kerja Pak Mahesa! Kaca gelap menjaga NaClO tidak terurai oleh cahaya.' },
        st2_mahesa_alibi: { a: 'Mustahil beliau pulang jam 17.30 tanpa kembali lagi; kartu #0801 jelas terekam aktif di pintu galeri jam 21.12.' }
      }
    }
  };

  const ST2 = {
    st2_mahesa_alibi: {
      title: 'Mahesa: mengaku pulang 17.30',
      txt: 'Raden Mahesa bersikeras pulang pukul 17.30 dan tidak pernah kembali ke galeri pada malam hari.',
      by: 'Raden Mahesa'
    },
    st2_mahesa_nadia: {
      title: 'Mahesa: menuduh Nadia',
      txt: 'Raden Mahesa menuduh Nadia melunturkan kontrak karena hanya Nadia yang biasa bekerja dengan larutan kimia.',
      by: 'Raden Mahesa'
    },
    st2_nadia_mahesa: {
      title: 'Nadia: melihat Mahesa pukul 21.10',
      txt: 'Nadia melihat Raden Mahesa kembali memasuki lobi Galeri Vermilion sekitar pukul 21.10 membawa tas kerja hitam.',
      by: 'Nadia Kusuma'
    },
    st2_bima_bottle: {
      title: 'Bima: paket oksidator untuk Mahesa',
      txt: 'Pak Bima menyaksikan kurir mengantar paket botol kaca gelap bertanda oksidator langsung ke ruang pribadi Raden Mahesa.',
      by: 'Pak Bima'
    }
  };

  const LAB2 = {
    s1: {
      name: 'Swab tinta kontrak memudar',
      short: 'Swab kontrak',
      color: '#a3b8c9',
      ph: {
        r: 'Kertas indikator: biru muda (pH 9)',
        v: 'biru muda (pH 9)',
        eq: 'Basa lemah sisa oksidator hipoklorit tertinggal di serat selulosa'
      },
      ki_am: {
        r: 'Larutan berubah biru tipis (sisa oksidator)',
        v: 'biru tipis',
        eq: 'ClO⁻ (+1) + 2I⁻ (−1) + H₂O → Cl⁻ (−1) + I₂ (0) + 2OH⁻ [I₂ + Amilum → Biru]'
      },
      kmno4: {
        r: 'Warna ungu KMnO₄ tetap bertahan',
        v: 'tetap ungu',
        eq: 'Tidak ada reduktor kuat untuk mereduksi MnO₄⁻ (+7)'
      },
      agno3: {
        r: 'Endapan putih AgCl terbentuk (ion Cl⁻ positif)',
        v: 'ppt putih AgCl',
        eq: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)↓ [Sisa reduksi ClO⁻ → Cl⁻]'
      }
    },
    s2: {
      name: 'Residu botol kaca gelap',
      short: 'Botol gelap',
      color: '#d4e6b5',
      ph: {
        r: 'Kertas indikator: biru tua (pH 12, basa kuat)',
        v: 'biru tua (pH 12)',
        eq: 'NaClO(aq) + H₂O ⇌ HOCl + Na⁺ + OH⁻ (larutan hipoklorit bersifat basa kuat)'
      },
      ki_am: {
        r: 'Biru-kehitaman pekat! (I⁻ teroksidasi menjadi I₂)',
        v: 'biru-hitam pekat',
        eq: '1 ClO⁻(+1) + 2 I⁻(−1) + H₂O → 1 Cl⁻(−1) + 1 I₂(0) + 2 OH⁻ [Oksidator kuat!]'
      },
      kmno4: {
        r: 'Warna ungu KMnO₄ tetap bertahan (bukan reduktor)',
        v: 'tetap ungu',
        eq: 'MnO₄⁻ tidak tereduksi karena residu botol bukan reduktor'
      },
      agno3: {
        r: 'Endapan putih tebal AgCl (ion Cl⁻ dari reduksi ClO⁻)',
        v: 'ppt putih AgCl',
        eq: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)↓ [Cocok sidik jari ion Cl⁻ di kontrak S1!]'
      }
    },
    s3: {
      name: 'Larutan restorasi Nadia (Asam Askorbat)',
      short: 'Larutan Nadia',
      color: '#f0dfaf',
      ph: {
        r: 'Kertas indikator: merah-oranye (pH 3, asam)',
        v: 'merah-oranye (pH 3)',
        eq: 'C₆H₈O₆ bersifat asam lemah, aman bagi serat kertas'
      },
      ki_am: {
        r: 'Larutan tetap bening (tidak mengoksidasi I⁻)',
        v: 'tetap bening',
        eq: 'Bukan oksidator: I⁻ (−1) tidak berubah menjadi I₂'
      },
      kmno4: {
        r: 'Ungu KMnO₄ luntur menjadi bening! (reduktor kuat)',
        v: 'luntur (bening)',
        eq: 'C₆H₈O₆ (reduktor) mereduksi MnO₄⁻ (+7, ungu) → Mn²⁺ (+2, bening)'
      },
      agno3: {
        r: 'Larutan tetap bening, tidak ada endapan Cl⁻',
        v: 'tidak ada',
        eq: 'Tidak ada ion Cl⁻ — menyingkirkan tuduhan terhadap Nadia'
      }
    },
    s4: {
      name: 'Pembersih koridor Pak Bima',
      short: 'Pembersih koridor',
      color: '#bfe3d8',
      ph: {
        r: 'Kertas indikator: hijau (pH 7, netral)',
        v: 'hijau (pH 7)',
        eq: 'Larutan surfaktan netral (pH 7)'
      },
      ki_am: {
        r: 'Larutan tetap bening',
        v: 'tetap bening',
        eq: 'Tidak bersifat oksidator terhadap I⁻'
      },
      kmno4: {
        r: 'Warna ungu KMnO₄ tetap bertahan',
        v: 'tetap ungu',
        eq: 'Tidak bersifat reduktor terhadap MnO₄⁻'
      },
      agno3: {
        r: 'Larutan tetap bening, tidak ada endapan',
        v: 'tidak ada',
        eq: 'Bebas klorida (Cl⁻ negatif)'
      }
    }
  };

  const TESTS2 = [
    ['ph', 'Kertas pH'],
    ['ki_am', 'KI + Amilum'],
    ['kmno4', 'KMnO₄ (Ungu)'],
    ['agno3', 'AgNO₃']
  ];

  const LABCARD2 = {
    s1: 'ev2_lab_stain',
    s2: 'ev2_lab_bottle',
    s3: 'ev2_lab_restorer',
    s4: 'ev2_lab_cleaner'
  };

  const NOTES2 = {
    redoks_dasar: {
      t: 'Konsep Oksidasi & Reduksi',
      p: 'Oksidasi = melepas elektron / biloks naik. Reduksi = menerima elektron / biloks turun. Zat yang menyebabkan zat lain teroksidasi disebut Oksidator (dirinya mengalami reduksi).'
    },
    tinta_besi: {
      t: 'Kimia Tinta Empedu Besi',
      p: 'Tinta dokumen klasik mengandung kompleks ion besi (Fe²⁺/Fe³⁺) dan tanin. Oksidator kuat seperti hipoklorit (ClO⁻) memutus ikatan pigmen sehingga tulisan memudar permanen sambil meninggalkan ion Cl⁻.'
    },
    uji_redoks: {
      t: 'Mendeteksi Oksidator & Reduktor',
      p: 'KI + Amilum mendeteksi oksidator: oksidator mengubah 2I⁻ → I₂ yang membirukan amilum. Sebaliknya, KMnO₄ ungu mendeteksi reduktor: reduktor mereduksi MnO₄⁻ (+7) menjadi Mn²⁺ (+2, tak berwarna).'
    },
    deret_volta: {
      t: 'Deret Volta & Potensial Sel (E°sel)',
      p: 'Pada Sel Volta spontan: Anoda (E° lebih kecil) mengalami oksidasi dan melepas elektron; Katoda (E° lebih besar) mengalami reduksi. Jembatan garam KNO₃ menjaga netralitas muatan. Rumus: E°sel = E°katoda − E°anoda (> 0 V).'
    },
    biloks_clo: {
      t: 'Perubahan Biloks & Penyetaraan Hipoklorit',
      p: 'Dalam ClO⁻, O = −2 sehingga biloks Cl = +1. Saat bekerja sebagai oksidator terhadap I⁻, ClO⁻ tereduksi menjadi Cl⁻ (−1): ClO⁻ + 2I⁻ + H₂O → Cl⁻ + I₂ + 2OH⁻ (atom dan muatan −3 setara).'
    },
    pola_redoks: {
      t: 'Empat Pola Reaksi Redoks',
      p: 'Reaksi redoks dikelompokkan menjadi: (1) Kombinasi (2Fe + O₂ → 2FeO), (2) Penguraian (2NaClO → 2NaCl + O₂), (3) Penggantian tunggal (Zn + Cu²⁺ → Zn²⁺ + Cu), dan (4) Disproporsionasi (Cl₂ + 2OH⁻ → ClO⁻ + Cl⁻ + H₂O).'
    }
  };

  const EV2 = {
    ev2_brief: {
      t: 'bukti',
      title: 'Surat Tugas Kasus 2',
      sub: 'Dokumen',
      front: `<h4>KEPOLISIAN &amp; INSPEKTORAT — Mandat Penyelidikan</h4><p class="mono">Perihal: Tindak Lanjut Kasus Halaman 14 — Atelier Vermilion</p><p>Menindaklanjuti kartu nama di laci Bu Laras, tim menemukan kontrak pembelian asli Naskah Herbarium Arkana di Galeri Atelier Vermilion. Namun semalam tulisan kontrak tersebut mendadak memudar nyaris hilang. Ungkap zat kimia dan pelakunya!</p><span class="stamp">Aktif</span>`,
      back: `<p class="mono">CATATAN PENYIDIK:</p><p>Fokus pada reaksi <b>redoks</b> (oksidator vs reduktor), penyetaraan persamaan, 4 pola redoks, serta tegangan <b>Sel Volta</b> untuk membuka brankas sensor galeri.</p>`
    },
    ev2_contract: {
      t: 'bukti',
      title: 'Kontrak Pembelian Asli',
      sub: 'Barang bukti',
      sample: 's1',
      front: `<h4>KONTRAK AKUISISI ARSIP — No. AV-14</h4><p>Surat perjanjian bermaterai yang ditulis dengan tinta empedu besi. Bagian nama pembeli dan tanda tangan tampak <b>memudar keputihan</b> disertai aroma klorin samar.</p><p class="mono">Gunakan Alat UV 365 nm &amp; Kuas Reagen di Vitrin Kontrak atau balik kartu ini.</p>`,
      back: `<p class="mono">HASIL PEMERIKSAAN SINAR MIRING &amp; REAGEN:</p><p>Sisa jejak besi teroksidasi memperlihatkan tanda tangan <b>“R. Mahesa — Pembeli Hal. 14”</b> bersama bercak garam klorida (Cl⁻) di tepi kertas.</p>`
    },
    ev2_log: {
      t: 'bukti',
      title: 'Log Akses Galeri',
      sub: 'Dokumen',
      front: `<h4>LOG KARTU AKSES — Atelier Vermilion</h4><table><tr><th>Jam</th><th>Kartu</th><th>Lokasi</th><th>Arah</th></tr><tr><td>17.30</td><td>#0801</td><td>Lobi</td><td>keluar</td></tr><tr><td>18.00</td><td>#0814</td><td>Studio</td><td>keluar</td></tr><tr><td>18.30</td><td>#0822</td><td>Panel</td><td>masuk</td></tr><tr><td>20.00</td><td>#0822</td><td>Panel</td><td>keluar</td></tr><tr><td>21.12</td><td>#0801</td><td>Galeri</td><td>masuk</td></tr><tr><td>21.38</td><td>#0801</td><td>Galeri</td><td>keluar</td></tr></table>`,
      back: `<p class="mono">CATATAN KEAMANAN:</p><p>Sensor vitrin kontrak dibuka pada pukul <b>21.15</b> menggunakan PIN direktur galeri (#0801 — Raden Mahesa).</p>`
    },
    ev2_bottle: {
      t: 'bukti',
      title: 'Botol Kaca Gelap',
      sub: 'Barang bukti',
      sample: 's2',
      front: `<h4>Botol Kaca Amber 250 mL</h4><p>Ditemukan di keranjang arsip Galeri Vermilion. Label depan sengaja disobek. Masih tersisa cairan bening kekuningan beraroma tajam menyengat.</p><p class="mono">Kaca gelap melindungi zat oksidator agar tidak terurai oleh cahaya UV.</p>`,
      back: `<p class="mono">TUTUP &amp; LEHER BOTOL:</p><p>Terdapat simbol peringatan <b>“OXIDIZER / CORROSIVE — 2NaClO → 2NaCl + O₂ jika terkena sinar matahari”</b> dan kode batch industri.</p>`
    },
    ev2_memo: {
      t: 'bukti',
      title: 'Memo & Nota NaClO',
      sub: 'Dokumen Rahasia',
      front: `<h4>BRANKAS GALERI — Arsip Terkunci</h4><p>1) <b>Bukti Transfer</b> senilai Rp 185 juta kepada L. Wibisono untuk “Halaman 14 Naskah Herbarium Arkana”.</p><p>2) <b>Nota Pembelian Kimia</b>: 1 botol <i>Natrium Hipoklorit (NaClO) 12% Teknis</i> atas nama pemesan <b>R. Mahesa</b>.</p>`,
      back: `<p class="mono">ANALISIS PENYIDIK:</p><p>Memo ini menghubungkan langsung Raden Mahesa sebagai pembeli naskah curian sekaligus pemilik botol pemutih oksidator.</p>`
    },
    ev2_studio_log: {
      t: 'bukti',
      title: 'Log Bahan Studio Nadia',
      sub: 'Dokumen',
      front: `<h4>INVENTARIS STUDIO RESTORASI</h4><table><tr><td>Asam Askorbat (Vit C)</td><td>Reduktor lemah (pH 3), stok utuh</td></tr><tr><td>Tinta Empedu Besi</td><td>FeSO₄ + Asam Galat, lengkap</td></tr><tr><td>Pemutih Hipoklorit</td><td>TIDAK ADA STOK (dilarang untuk kertas)</td></tr></table>`,
      back: `<p class="mono">CATATAN KONSERVASI:</p><p>Oksidator klorin dilarang keras di studio restorasi karena merusak selulosa dan meninggalkan ion Cl⁻ korosif.</p>`
    },
    ev2_bima_note: {
      t: 'bukti',
      title: 'Catatan Teknis Pak Bima',
      sub: 'Dokumen',
      front: `<h4>LOG PEMELIHARAAN — Pak Bima</h4><table><tr><td>18.30</td><td>Ganti sel aki cadangan lampu darurat</td></tr><tr><td>19.20</td><td>Pel koridor (pembersih netral pH 7)</td></tr><tr><td>20.00</td><td>Selesai tugas, kunci ruang panel</td></tr></table>`,
      back: `<p class="mono">CATATAN TAMBAHAN:</p><p>“Paket botol kimia gelap bertanda Oksidator ditujukan langsung ke ruang kerja Pak Mahesa dua hari lalu.”</p>`
    }
  };

  function evInfo2(id) {
    if (EV2[id]) return EV2[id];
    if (ST2[id]) {
      return {
        t: 'saksi',
        title: ST2[id].title,
        sub: 'Kesaksian',
        front: `<h4>Kesaksian: ${ST2[id].by}</h4><p>${ST2[id].txt}</p>`,
        back: `<p class="mono">Kesaksian dapat diuji silang dengan log akses dan hasil lab redoks.</p>`
      };
    }
    if (id.startsWith('p_')) {
      const p = PEOPLE2[id.slice(2)];
      if (p) {
        return {
          t: 'orang',
          title: p.name,
          sub: p.role,
          front: `<h4>${p.name}</h4><p class="mono">${p.role} · ID staf ${p.id}</p><p>${p.bio}</p>`,
          back: `<p class="mono">ID kartu akses: ${p.id}</p>`
        };
      }
    }
    const sid = Object.keys(LABCARD2).find(k => LABCARD2[k] === id);
    if (sid) {
      const L = LAB2[sid];
      const R = (window.G && window.G.lab && window.G.lab[sid]) || {};
      const rows = TESTS2.map(([k, n]) => R[k] ? `<tr><td>${n}</td><td>${L[k].v}</td></tr>` : '').join('');
      return {
        t: 'lab',
        title: 'Hasil: ' + L.short,
        sub: 'Hasil lab',
        front: `<h4>Hasil uji redoks: ${L.name}</h4><table>${rows || '<tr><td>Belum ada uji</td></tr>'}</table>`,
        back: `<p class="mono">Diuji pada simulasi laboratorium redoks &amp; elektrokimia virtual.</p>`
      };
    }
    return { t: 'bukti', title: id, sub: '', front: '', back: '' };
  }

  const LINKS2 = [
    [['ev2_lab_stain', 'ev2_lab_bottle'], 'Swab kontrak dan botol gelap sama-sama positif ion Cl⁻ (AgNO₃ → AgCl) serta bereaksi oksidatif pada KI+amilum. Zat di botol gelap adalah perusak tinta kontrak.', 12],
    [['ev2_lab_bottle', 'ev2_lab_restorer'], 'Botol gelap bersifat basa kuat (pH 12) dan oksidator (membirukan KI+amilum), sedangkan larutan Nadia bersifat asam (pH 3) dan reduktor (melunturkan KMnO₄). Zat itu bukan milik Nadia.', 12],
    [['ev2_lab_bottle', 'ev2_lab_cleaner'], 'Pembersih Pak Bima bersifat netral (pH 7) dan tidak memberi reaksi redoks maupun endapan AgCl. Pembersih Bima bukan peluntur kontrak.', 10],
    [['ev2_memo', 'ev2_lab_bottle'], 'Nota pembelian membuktikan Raden Mahesa memesan Natrium Hipoklorit (NaClO) 12%—oksidator basa kuat yang identik dengan residu botol gelap.', 15],
    [['ev2_log', 'p_mahesa'], 'Kartu #0801 milik Raden Mahesa tercatat masuk galeri pukul 21.12 dan membuka vitrin pukul 21.15, bertentangan dengan pengakuannya.', 12],
    [['st2_mahesa_alibi', 'ev2_log'], 'Klaim Mahesa pulang 17.30 dipatahkan oleh log kartu akses #0801 pada pukul 21.12–21.38.', 12],
    [['st2_mahesa_alibi', 'st2_nadia_mahesa'], 'Kesaksian Nadia melihat Mahesa membawa tas kerja ke lobi pukul 21.10 membuktikan Mahesa berbohong soal kepulangannya.', 10],
    [['ev2_contract', 'ev2_memo'], 'Kontrak asli berbayang tanda tangan R. Mahesa cocok dengan bukti transfer Rp 185 juta di brankas: dialah pembeli ilegal Halaman 14 Herbarium Arkana.', 15],
    [['ev2_studio_log', 'p_nadia'], 'Catatan stok Studio Restorasi lengkap dan bebas hipoklorit; Nadia hanya menggunakan reduktor asam askorbat yang aman.', 10],
    [['ev2_log', 'ev2_bima_note'], 'Pak Bima keluar gedung pukul 20.00 sesuai log #0822, jauh sebelum vitrin kontrak dibuka pukul 21.15.', 10]
  ];

  const OBJ2 = [
    {
      id: 'o1',
      t: 'Pulihkan tanda tangan kontrak AV-14 di vitrin galeri & ambil swab S1',
      done: () => G.samples.includes('s1'),
      h: ['Buka Vitrin kontrak asli di tengah Galeri Vermilion.', 'Coba Senter UV 365 nm & usapkan Kuas Reagen Redoks untuk memulihkan tulisan yang pudar.', 'Jangan lupa tekan tombol “Ambil Swab Tinta Memudar” untuk membawa sampel S1 ke laboratorium.']
    },
    {
      id: 'o2',
      t: 'Temukan botol kaca gelap di keranjang arsip galeri dan ambil residunya',
      done: () => G.samples.includes('s2'),
      h: ['Pelaku membuang botol bahan kimia di dekat panel akses galeri.', 'Periksa Keranjang arsip di sisi kanan Galeri Vermilion.', 'Klik Keranjang arsip → inspeksi label stabilitas botol & tekan Ambil Residu Botol Gelap.']
    },
    {
      id: 'o3',
      t: 'Wawancarai Raden Mahesa, Nadia Kusuma, dan Pak Bima',
      done: () => ['mahesa', 'nadia', 'bima'].every(k => Object.keys(G.topics).some(x => x.startsWith(k + ':'))),
      h: ['Kunjungi tiap ruangan untuk mewawancarai ketiga saksi.', 'Mahesa di Galeri, Nadia di Studio Restorasi, Bima di Ruang Panel.', 'Ajukan seluruh topik pertanyaan pada masing-masing saksi dan tunjukkan bukti.']
    },
    {
      id: 'o4',
      t: 'Kumpulkan larutan pembanding (larutan Nadia & pembersih Pak Bima)',
      done: () => G.samples.includes('s3') && G.samples.includes('s4'),
      h: ['Ambil larutan restorasi Nadia di Studio Restorasi dan cairan Bima di Ruang Panel.', 'Studio → Rak larutan restorasi; Ruang Panel → Rak cairan & sel cadangan.', 'Kedua sampel pembanding ini penting untuk menyingkirkan tersangka tak bersalah.']
    },
    {
      id: 'o5',
      t: 'Uji sampel pada Meja Uji Redoks & Sel Volta di Studio Restorasi',
      done: () => Object.keys(G.lab).filter(k => k.startsWith('s')).length >= 3,
      h: ['Masuk ke Studio Restorasi dan klik Meja uji redoks & Volta.', 'Pilih minimal 3 sampel di rak lalu uji dengan Kertas pH, KI+Amilum, KMnO₄, dan AgNO₃.', 'Amati persamaan transfer elektron yang muncul di bawah tabung reaksi.']
    },
    {
      id: 'o6',
      t: 'Selesaikan Analisis Biloks & Penyetaraan Redoks di Laboratorium',
      done: () => G.ion,
      h: ['Uji sampel S2 dengan KI+Amilum & AgNO₃ serta sampel S3 dengan KMnO₄ lebih dulu.', 'Tekan tombol “⚗️ Analisis Biloks & Redoks” di meja lab.', 'Petakan perubahan biloks + setarakan persamaan ClO⁻ + 2I⁻ + H₂O → Cl⁻ + I₂ + 2OH⁻.']
    },
    {
      id: 'o7',
      t: 'Rangkai Sel Volta Zn–Cu di Lab & hitung Potensial Sel (E°sel)',
      done: () => !!G.calc.volta,
      h: ['Di Meja Uji Redoks, buka “⚡ Simulator Sel Volta”.', 'Pasang Anoda = Zn (−0,76 V) dan Katoda = Cu (+0,34 V), nyalakan Jembatan Garam KNO₃ & Sakelar Sirkuit, lalu Catat Pengukuran Sel.', 'Setelah tercatat, buka “📐 Hitung E°sel Volta”: E°sel = +0,34 − (−0,76) = 1,10 V.']
    },
    {
      id: 'o8',
      t: 'Buka Brankas Sensor Elektrokimia di Galeri Vermilion',
      done: () => G.lock,
      h: ['Periksa Brankas elektrokimia di sebelah kiri Galeri Vermilion.', 'Pasang pelat Anoda (Zn) & Katoda (Cu) di slot sensor brankas.', 'Putar dial voltmeter ke E°sel pasangan Zn–Cu yaitu 1 · 1 · 0 V.']
    },
    {
      id: 'o9',
      t: 'Hubungkan minimal 6 teori bukti di Papan Bukti',
      done: () => G.links.length >= 6,
      h: ['Buka Papan Bukti dari bilah atas.', 'Pilih 2 kartu yang berkaitan lalu tekan “Hubungkan 2 kartu terpilih”.', 'Contoh: Memo NaClO + Hasil Botol Gelap; Log Akses + Raden Mahesa.']
    },
    {
      id: 'o10',
      t: 'Ajukan Deduksi Akhir Kasus 2',
      done: () => G.done,
      h: ['Setelah bukti cukup, buka tombol Deduksi.', 'Pilih zat (NaClO oksidator kuat), mekanisme redoksnya, pelaku, motif, dan 3 bukti terkuat.', 'Pelaku adalah Raden Mahesa yang membeli Halaman 14 dari Bu Laras.']
    }
  ];

  const ACH2 = [
    ['a1', 'Tiga Perspektif', 'Wawancarai Mahesa, Nadia, dan Pak Bima.', () => OBJ2[2].done()],
    ['a2', 'Pemulih Tinta UV', 'Pulihkan tanda tangan kontrak AV-14 memakai Senter UV & kuas reagen redoks.', () => !!G.c2_contractRevealed],
    ['a3', 'Klasifikator Redoks', 'Selesaikan tantangan 4 pola reaksi redoks di Lemari Arsip Studio.', () => !!G.c2_reactionSorted],
    ['a4', 'Ahli Sel Volta', 'Catat simulasi Sel Volta Zn–Cu dengan tepat.', () => !!(G.lab && G.lab.volta_zncu)],
    ['a5', 'Pembuka Brankas', 'Pecahkan sensor elektroda & kode potensial sel brankas galeri.', () => G.lock],
    ['a6', 'Arsip Lengkap', 'Kumpulkan seluruh dokumen dan barang bukti fisik.', () => Object.keys(EV2).every(k => G.inv.includes(k))],
    ['a7', 'Tanpa Petunjuk', 'Tuntaskan Kasus 2 tanpa membuka petunjuk.', () => G.done && G.hints === 0],
    ['a8', 'Benang Merah Redoks', 'Buat minimal 8 tautan teori di Papan Bukti.', () => G.links.length >= 8],
    ['a9', 'Master Elektrokimia', 'Selesaikan Deduksi Akhir Kasus 2 dengan sempurna.', () => G.ending === 'sempurna']
  ];

  const Q2 = [
    ['q1', 'Zat apa yang melunturkan tinta kontrak asli secara permanen?', ['Asam askorbat (Vitamin C) — reduktor lemah', 'Natrium hipoklorit (NaClO) — oksidator kuat', 'Pembersih koridor netral pH 7', 'Larutan Tembaga(II) sulfat (CuSO₄)'], 1],
    ['q2', 'Bagaimana reaksi redoks yang terjadi saat zat tersebut melunturkan tinta?', ['ClO⁻ mengoksidasi pigmen tinta sambil tereduksi menjadi Cl⁻ (biloks Cl: +1 → −1)', 'Fe³⁺ mengoksidasi Cl⁻ menjadi gas Cl₂ di atas kertas', 'Na⁺ mereduksi serat selulosa menjadi logam natrium', 'Tidak terjadi reaksi redoks, hanya penguapan air'], 0],
    ['q3', 'Siapa pelaku perusakan kontrak di Galeri Atelier Vermilion?', ['Raden Mahesa', 'Nadia Kusuma', 'Pak Bima Wijaya'], 0],
    ['q4', 'Apa motif pelaku melakukan tindakan tersebut?', ['Menguji ketahanan kertas kuno terhadap larutan asam lemah', 'Menghapus bukti kontrak pembelian ilegal Naskah Herbarium Arkana dari Kasus 1', 'Membalas dendam karena gaji lembur tidak dibayar', 'Salah mengambil botol saat membersihkan lantai galeri'], 1]
  ];

  const STRONG2 = ['ev2_lab_bottle', 'ev2_memo', 'ev2_log', 'ev2_contract', 'ev2_lab_stain'];

  const ENDINGS2 = {
    sempurna: [
      'Kasus 2 Tuntas dengan Sempurna',
      'Di hadapan penyidik, Raden Mahesa tak lagi berkutik. Tanda tangan terpulihkan dari kontrak AV-14, uji KI+amilum, endapan AgCl, nota pembelian NaClO, memo transfer dari brankas elektrokimia, dan anomali log kartu #0801 membuktikan tanpa celah bahwa dialah pembeli ilegal Halaman 14 Herbarium Arkana yang menghapus jejak dengan oksidator kuat. Nadia dan Pak Bima dibebaskan dari segala tuduhan.'
    ],
    tuntas: [
      'Kasus 2 Tuntas',
      'Raden Mahesa mengakui keterlibatannya setelah rangkaian bukti redoks dan catatan brankas mempersempit ruang geraknya. Masih ada beberapa detail kecil yang bisa dipertajam, namun dalang di balik hilangnya kontrak kini berhasil diamankan.'
    ],
    sebagian: [
      'Tuntas, dengan Catatan',
      'Tersangka yang kamu tunjuk benar, namun penjelasan mekanisme redoks atau pemilihan bukti pendukung masih memiliki celah yang coba dimanfaatkan kuasa hukumnya. Pelajari kembali peran oksidator hipoklorit untuk kasus berikutnya.'
    ],
    salah: [
      'Salah Tuduh',
      'Orang yang kamu tuduh tidak memiliki akses malam maupun zat oksidator hipoklorit. Tinjau kembali hasil uji KI+amilum, KMnO₄, log akses #0801, dan isi brankas galeri sebelum mengajukan dakwaan ulang.'
    ]
  };

  const HINTS_DEDUCE2 = [
    'Zat: Botol gelap bersifat basa (pH 12), membirukan KI+amilum, dan menghasilkan endapan putih AgCl → NaClO.',
    'Mekanisme: ClO⁻ adalah oksidator kuat yang tereduksi menjadi Cl⁻ (biloks Cl turun dari +1 ke −1).',
    'Pelaku: Periksa kartu #0801 pada log akses jam 21.12 serta nota pembelian di brankas.',
    'Motif: Memo brankas dan tanda tangan terpulihkan di kontrak mengaitkan Mahesa dengan pembelian Halaman 14.',
    'Bukti: Pilih 3 bukti terkuat yang menyatukan zat NaClO, brankas memo, log #0801, atau kontrak.'
  ];

  /* ---------- VOLTA ELECTRODES FOR INTERACTIVE LAB ---------- */
  const ELECTRODES = {
    Zn: { name: 'Seng (Zn)', ion: 'Zn²⁺', e0: -0.76, color: '#9aa7b8', liq: '#7da2b8' },
    Fe: { name: 'Besi (Fe)', ion: 'Fe²⁺', e0: -0.44, color: '#7d838c', liq: '#6c8d7a' },
    Cu: { name: 'Tembaga (Cu)', ion: 'Cu²⁺', e0: 0.34, color: '#c87544', liq: '#2b6cb0' },
    Ag: { name: 'Perak (Ag)', ion: 'Ag⁺', e0: 0.80, color: '#dfe6ee', liq: '#9eb6cc' }
  };

  /* ---------- SVG CHARACTERS (STAGE) & VN PORTRAITS ---------- */
  function person2(x, y, charKey) {
    const k = (charKey || '').toLowerCase();
    if (k === 'mahesa') {
      return `<g class="person-g" transform="translate(${x},${y})">
        <ellipse cx="0" cy="5" rx="28" ry="7" fill="#000" opacity=".48"/>
        <!-- Tailored Trousers & Leather Shoes -->
        <rect x="-13" y="-36" width="11" height="38" rx="2" fill="#181c26"/>
        <rect x="2" y="-36" width="11" height="38" rx="2" fill="#181c26"/>
        <ellipse cx="-7.5" cy="3" rx="7" ry="3" fill="#0d0e12"/>
        <ellipse cx="7.5" cy="3" rx="7" ry="3" fill="#0d0e12"/>
        <!-- Crimson Velvet Curator Coat & Lapels -->
        <path d="M-21 -34 L-18 -72 Q0 -80 18 -72 L21 -34 Q0 -30 -21 -34Z" fill="#5b1f2c" stroke="#3c111b" stroke-width=".8"/>
        <path d="M-12 -72 L-2 -44 L-12 -52Z" fill="#41121d"/>
        <path d="M12 -72 L2 -44 L12 -52Z" fill="#41121d"/>
        <path d="M-7 -72 L0 -48 L7 -72Z" fill="#f3ebd8"/>
        <path d="M-2.2 -70 L0 -50 L2.2 -70Z" fill="#c4a25f"/>
        <!-- Access Badge #0801 -->
        <rect x="6" y="-58" width="8" height="10" rx="1.5" fill="#fff" stroke="#c4a25f" stroke-width=".6"/>
        <rect x="8" y="-56" width="4" height="3" fill="#8f2c3f"/>
        <!-- Black Work Briefcase -->
        <g transform="translate(22, -26)">
          <rect x="-9" y="0" width="18" height="22" rx="2.5" fill="#14161c" stroke="#485060" stroke-width="1"/>
          <path d="M-4 0 V-4 H4 V0" fill="none" stroke="#c4a25f" stroke-width="1.3"/>
          <rect x="-2" y="6" width="4" height="3" rx=".5" fill="#c4a25f"/>
        </g>
        <path d="M16 -64 L22 -28" stroke="#5b1f2c" stroke-width="6" stroke-linecap="round"/>
        <!-- Neck, Head, Slicked Hair & Eyes Behind Gold Glasses -->
        <rect x="-4" y="-79" width="8" height="8" fill="#c9a98a"/>
        <circle cx="0" cy="-87" r="13.5" fill="#c9a98a"/>
        <path d="M-14 -88 Q-8 -105 1 -102 Q10 -104 14 -88 Q7 -95 0 -95 Q-7 -95 -14 -88Z" fill="#1e1a1c"/>
        <path d="M-11 -91 Q-5 -96 3 -95" fill="none" stroke="#8f9aa8" stroke-width="1" opacity=".6"/>
        <!-- Expressive Eyes & Eyebrows -->
        <circle cx="-5" cy="-87" r="1.2" fill="#1d1816"/>
        <circle cx="5" cy="-87" r="1.2" fill="#1d1816"/>
        <line x1="-8" y1="-90" x2="-2.5" y2="-89.2" stroke="#1e1a1c" stroke-width="1.1"/>
        <line x1="2.5" y1="-89.2" x2="8" y2="-90" stroke="#1e1a1c" stroke-width="1.1"/>
        <!-- Gold Glasses -->
        <rect x="-9" y="-89.5" width="7" height="5" rx="1.2" fill="#a8d8ea" fill-opacity=".12" stroke="#d8b268" stroke-width="1"/>
        <rect x="2" y="-89.5" width="7" height="5" rx="1.2" fill="#a8d8ea" fill-opacity=".12" stroke="#d8b268" stroke-width="1"/>
        <line x1="-2" y1="-87" x2="2" y2="-87" stroke="#d8b268" stroke-width="1"/>
        <path d="M-3 -80.5 L3 -81" stroke="#7c5642" stroke-width="1" stroke-linecap="round"/>
        <text x="0" y="22" font-size="7.5" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle" font-weight="600">R. MAHESA</text>
      </g>`;
    }
    if (k === 'nadia') {
      return `<g class="person-g" transform="translate(${x},${y})">
        <ellipse cx="0" cy="5" rx="26" ry="7" fill="#000" opacity=".45"/>
        <path d="M-14 2 L-12 -38 L12 -38 L14 2Z" fill="#223042"/>
        <!-- White Conservation Coat over Teal Turtleneck -->
        <path d="M-19 0 L-16 -70 Q0 -76 16 -70 L19 0 L10 0 L7 -38 L-7 -38 L-10 0Z" fill="#edf2f7" stroke="#96afc4" stroke-width=".9"/>
        <path d="M-6 -70 L0 -50 L6 -70Z" fill="#3a727a"/>
        <!-- Loupe Lanyard & Pens -->
        <path d="M-7 -70 Q0 -52 7 -70" fill="none" stroke="#c4a25f" stroke-width="1"/>
        <circle cx="0" cy="-50" r="3.5" fill="#182230" stroke="#c4a25f" stroke-width=".9"/>
        <circle cx="0" cy="-50" r="2" fill="#88d8e8" opacity=".7"/>
        <rect x="-13" y="-50" width="8" height="10" rx="1.2" fill="#d9e5ef" stroke="#8aa3b8" stroke-width=".6"/>
        <line x1="-11" y1="-54" x2="-11" y2="-49" stroke="#52b8ac" stroke-width="1.3"/>
        <line x1="-8" y1="-53" x2="-8" y2="-49" stroke="#c4a25f" stroke-width="1.3"/>
        <rect x="6" y="-48" width="8" height="10" rx="1.5" fill="#fff" stroke="#52b8ac" stroke-width=".6"/>
        <!-- Conservation Sable Brush in Hand -->
        <path d="M-16 -62 L-22 -38" stroke="#edf2f7" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="-22" y1="-34" x2="-22" y2="-49" stroke="#8a5a30" stroke-width="2" stroke-linecap="round"/>
        <polygon points="-23.5,-49 -20.5,-49 -22,-54" fill="#d8b268"/>
        <!-- Head & Flowing Hair -->
        <rect x="-4" y="-76" width="8" height="7" fill="#d4b393"/>
        <path d="M-15 -80 Q-16 -101 0 -101 Q16 -101 15 -80 Q14 -60 18 -56 L-18 -56 Q-14 -60 -15 -80Z" fill="#322119"/>
        <circle cx="0" cy="-84" r="12" fill="#d4b393"/>
        <path d="M-12 -86 Q-2 -98 12 -86 Q6 -91 0 -91 Q-6 -91 -12 -86Z" fill="#322119"/>
        <circle cx="-4.2" cy="-84.5" r="1.2" fill="#1e1612"/>
        <circle cx="4.2" cy="-84.5" r="1.2" fill="#1e1612"/>
        <path d="M-3 -78.5 Q0 -76.5 3 -78.5" fill="none" stroke="#8c5b4a" stroke-width="1" stroke-linecap="round"/>
        <text x="0" y="22" font-size="7.5" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle" font-weight="600">NADIA</text>
      </g>`;
    }
    // bima
    return `<g class="person-g" transform="translate(${x},${y})">
      <ellipse cx="0" cy="5" rx="26" ry="7" fill="#000" opacity=".45"/>
      <rect x="-15" y="-38" width="12" height="40" rx="3" fill="#202833"/>
      <rect x="3" y="-38" width="12" height="40" rx="3" fill="#202833"/>
      <ellipse cx="-9" cy="4" rx="7" ry="3" fill="#14161a"/>
      <ellipse cx="9" cy="4" rx="7" ry="3" fill="#14161a"/>
      <path d="M-20 -38 L-17 -72 Q0 -78 17 -72 L20 -38Z" fill="#34495e"/>
      <!-- High-Vis Safety Vest & Reflective Stripes -->
      <path d="M-14 -72 L-16 -38 H16 L14 -72 H6 V-50 H-6 V-72Z" fill="#d4932a"/>
      <rect x="-15" y="-48" width="30" height="3.5" fill="#e8e2c8" opacity=".85"/>
      <!-- Multimeter & Utility Belt -->
      <rect x="-19" y="-39" width="38" height="5" fill="#231c17"/>
      <rect x="10" y="-42" width="9" height="13" rx="1.5" fill="#f1c40f" stroke="#222" stroke-width=".7"/>
      <rect x="12" y="-40" width="5" height="4" fill="#111"/>
      <rect x="-4" y="-78" width="8" height="8" fill="#bc9673"/>
      <circle cx="0" cy="-86" r="13" fill="#bc9673"/>
      <path d="M-13 -90 Q0 -104 13 -90Z" fill="#c49438" stroke="#8c6722"/>
      <rect x="-15" y="-91" width="32" height="3.5" rx="1.5" fill="#d8b268"/>
      <circle cx="-4.2" cy="-84.5" r="1.2" fill="#222"/>
      <circle cx="4.2" cy="-84.5" r="1.2" fill="#222"/>
      <path d="M-5 -80 Q0 -81.5 5 -80" fill="none" stroke="#423228" stroke-width="1.6" stroke-linecap="round"/>
      <text x="0" y="22" font-size="7.5" font-family="JetBrains Mono" fill="#9fb2c9" text-anchor="middle" font-weight="600">PAK BIMA</text>
    </g>`;
  }

  function portrait2(who, c, label, mood = 'neutral') {
    const k = (who || '').toLowerCase();
    const shocked = mood === 'shocked';
    if (k === 'mahesa') {
      return `<svg viewBox="0 0 96 112" width="80" height="96" aria-hidden="true" class="vn-portrait-svg">
        <defs><linearGradient id="pmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#281622"/><stop offset="1" stop-color="#140c14"/></linearGradient></defs>
        <rect width="96" height="112" fill="url(#pmg)"/>
        <path d="M8 112 Q12 66 48 64 Q84 66 88 112Z" fill="#5b1f2c"/>
        <path d="M36 65 L48 92 L60 65Z" fill="#f2ead8"/>
        <path d="M44 67 L48 92 L52 67Z" fill="#c4a25f"/>
        <rect x="42" y="54" width="12" height="12" fill="#c9a98a"/>
        <circle cx="48" cy="40" r="19" fill="#c9a98a"/>
        <path d="M28 36 Q38 14 48 16 Q60 13 68 36 Q59 23 48 24 Q37 23 28 36Z" fill="#1e1a1c"/>
        <path d="M32 25 Q42 20 52 22" fill="none" stroke="#9aa8b8" stroke-width="1.2" opacity=".6"/>
        <line x1="36" y1="34" x2="44" y2="35.5" stroke="#1e1a1c" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="52" y1="35.5" x2="60" y2="34" stroke="#1e1a1c" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="40" cy="40" r="${shocked ? '3.1' : '2'}" fill="#1e1816"/>
        <circle cx="56" cy="40" r="${shocked ? '3.1' : '2'}" fill="#1e1816"/>
        <rect x="33" y="36" width="13" height="9" rx="2" fill="#b4e0f0" fill-opacity=".14" stroke="#d8b268" stroke-width="1.4"/>
        <rect x="50" y="36" width="13" height="9" rx="2" fill="#b4e0f0" fill-opacity=".14" stroke="#d8b268" stroke-width="1.4"/>
        <line x1="46" y1="40" x2="50" y2="40" stroke="#d8b268" stroke-width="1.4"/>
        ${shocked
          ? `<ellipse cx="48" cy="51" rx="4" ry="2.8" fill="#5e322b"/><path d="M70 28 Q74 35 70 39 Q66 35 70 28Z" fill="#70d6e0"/>`
          : `<path d="M43 50 L53 49.5" stroke="#785240" stroke-width="1.5" stroke-linecap="round"/>`}
        <rect x="8" y="96" width="80" height="13" rx="3" fill="#0d080c" opacity=".82"/>
        <text x="48" y="106" text-anchor="middle" font-size="8" fill="#d8b268" font-family="JetBrains Mono" font-weight="700">MAHESA · #0801</text>
      </svg>`;
    }
    if (k === 'nadia') {
      return `<svg viewBox="0 0 96 112" width="80" height="96" aria-hidden="true" class="vn-portrait-svg">
        <defs><linearGradient id="png" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132934"/><stop offset="1" stop-color="#0b1720"/></linearGradient></defs>
        <rect width="96" height="112" fill="url(#png)"/>
        <path d="M25 40 Q24 14 48 14 Q72 14 71 40 Q74 66 76 76 L20 76 Q22 66 25 40Z" fill="#2e1e17"/>
        <path d="M10 112 Q14 66 48 64 Q82 66 86 112Z" fill="#e8eff5"/>
        <path d="M36 65 L48 92 L60 65Z" fill="#2f6670"/>
        <path d="M37 66 Q48 86 59 66" fill="none" stroke="#c4a25f" stroke-width="1.3"/>
        <circle cx="48" cy="86" r="5" fill="#17233a" stroke="#c4a25f" stroke-width="1.2"/>
        <circle cx="48" cy="86" r="2.6" fill="#70d6e0" opacity=".75"/>
        <rect x="42" y="54" width="12" height="12" fill="#d4b393"/>
        <circle cx="48" cy="40" r="18" fill="#d4b393"/>
        <path d="M30 37 Q42 16 66 37 Q56 26 48 26 Q40 26 30 37Z" fill="#322119"/>
        <circle cx="41" cy="40" r="${shocked ? '3' : '2.1'}" fill="#1e1612"/>
        <circle cx="55" cy="40" r="${shocked ? '3' : '2.1'}" fill="#1e1612"/>
        <circle cx="40.3" cy="39.3" r=".7" fill="#fff"/>
        <circle cx="54.3" cy="39.3" r=".7" fill="#fff"/>
        <path d="M36 ${shocked ? '32' : '35'} Q41 ${shocked ? '30' : '33'} 45 ${shocked ? '32' : '35'}" fill="none" stroke="#322119" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M51 ${shocked ? '32' : '35'} Q55 ${shocked ? '30' : '33'} 60 ${shocked ? '32' : '35'}" fill="none" stroke="#322119" stroke-width="1.4" stroke-linecap="round"/>
        ${shocked
          ? `<ellipse cx="48" cy="51" rx="3.5" ry="2.5" fill="#703b32"/><path d="M70 28 Q74 35 70 39 Q66 35 70 28Z" fill="#70d6e0"/>`
          : `<path d="M43 49 Q48 53 53 49" fill="none" stroke="#8b5948" stroke-width="1.5" stroke-linecap="round"/>`}
        <rect x="8" y="96" width="80" height="13" rx="3" fill="#09131a" opacity=".82"/>
        <text x="48" y="106" text-anchor="middle" font-size="8" fill="#52b8ac" font-family="JetBrains Mono" font-weight="700">NADIA · #0814</text>
      </svg>`;
    }
    if (k === 'bima') {
      return `<svg viewBox="0 0 96 112" width="80" height="96" aria-hidden="true" class="vn-portrait-svg">
        <defs><linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2430"/><stop offset="1" stop-color="#0d121a"/></linearGradient></defs>
        <rect width="96" height="112" fill="url(#pbg)"/>
        <path d="M8 112 Q12 66 48 64 Q84 66 88 112Z" fill="#34495e"/>
        <path d="M22 112 L25 68 H38 V96 H58 V68 H71 L74 112Z" fill="#d4932a"/>
        <rect x="42" y="54" width="12" height="12" fill="#bc9673"/>
        <circle cx="48" cy="41" r="18.5" fill="#bc9673"/>
        <path d="M28 32 Q48 10 68 32Z" fill="#c49438" stroke="#8a651f" stroke-width="1.2"/>
        <rect x="25" y="30" width="48" height="5" rx="2" fill="#d8b268"/>
        <circle cx="41" cy="42" r="${shocked ? '3' : '2'}" fill="#221e1a"/>
        <circle cx="55" cy="42" r="${shocked ? '3' : '2'}" fill="#221e1a"/>
        <path d="M36 37 L45 36.5" stroke="#362c24" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M51 36.5 L60 37" stroke="#362c24" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M40 49 Q48 46.5 56 49" fill="none" stroke="#423228" stroke-width="2.4" stroke-linecap="round"/>
        ${shocked
          ? `<ellipse cx="48" cy="54" rx="3.4" ry="2.2" fill="#5e322b"/><path d="M70 28 Q74 35 70 39 Q66 35 70 28Z" fill="#70d6e0"/>`
          : `<path d="M44 53 Q48 55 52 53" fill="none" stroke="#7c5642" stroke-width="1.2" stroke-linecap="round"/>`}
        <rect x="8" y="96" width="80" height="13" rx="3" fill="#0b1018" opacity=".82"/>
        <text x="48" y="106" text-anchor="middle" font-size="8" fill="#9fb2c9" font-family="JetBrains Mono" font-weight="700">BIMA · #0822</text>
      </svg>`;
    }
    return null;
  }

  /* ---------- SVG SCENES FOR CASE 2 (FULL -180..980 PANORAMA) ---------- */
  function decor2(name) {
    const safeUnlocked = !!(window.G && G.lock);
    const contractRevealed = !!(window.G && G.c2_contractRevealed);
    const logFlagged = !!(window.G && G.c2_logFlagged);

    if (name === 'gallery') {
      return `
        <!-- Wainscoting & Wall Trim across full panorama (-180..980) -->
        <rect x="-350" y="218" width="1800" height="6" fill="#24161c" stroke="#482936" stroke-width="0.8"/>
        <rect x="-350" y="224" width="1800" height="70" fill="#150d12"/>
        <line x1="-350" y1="260" x2="1450" y2="260" stroke="#331c26" stroke-width="1"/>
        <rect x="-180" y="0" width="16" height="294" fill="#18121c" stroke="#2f2236"/>
        <rect x="0" y="0" width="14" height="294" fill="#1b1522" stroke="#3a2b42"/>
        <rect x="772" y="0" width="14" height="294" fill="#1b1522" stroke="#3a2b42"/>
        <rect x="970" y="0" width="16" height="294" fill="#18121c" stroke="#2f2236"/>

        <!-- FAR-LEFT WING: Atelier Crest, Pigment Sketch Easel, Velvet Stanchion & Plant (-172..0) -->
        <g id="gallery-left-wing">
          <rect x="-156" y="26" width="140" height="86" rx="4" fill="#1e1522" stroke="#c4a25f" stroke-width="1.3"/>
          <rect x="-150" y="32" width="128" height="74" fill="#120d16"/>
          <text x="-86" y="64" font-size="10.5" font-family="Outfit" font-weight="700" fill="#d8b268" text-anchor="middle" letter-spacing=".14em">ATELIER</text>
          <text x="-86" y="81" font-size="9.5" font-family="Outfit" font-weight="700" fill="#d97b7b" text-anchor="middle" letter-spacing=".16em">VERMILION</text>
          <line x1="-126" y1="90" x2="-46" y2="90" stroke="#c4a25f" stroke-width=".8" opacity=".6"/>
          <!-- Picture Sconce Glow -->
          <rect x="-98" y="18" width="24" height="5" rx="2" fill="#c4a25f"/>
          <polygon points="-98,23 -74,23 -56,60 -116,60" fill="#ffe9a0" opacity=".08"/>
          <!-- Ornate Exhibition Easel (-140..-64, y:160..336) -->
          <ellipse cx="-102" cy="338" rx="34" ry="6" fill="#000" opacity=".5"/>
          <line x1="-102" y1="168" x2="-128" y2="336" stroke="#482c1d" stroke-width="4" stroke-linecap="round"/>
          <line x1="-102" y1="168" x2="-76" y2="336" stroke="#482c1d" stroke-width="4" stroke-linecap="round"/>
          <rect x="-134" y="185" width="64" height="82" rx="2" fill="#231618" stroke="#c4a25f" stroke-width="1.5"/>
          <rect x="-128" y="191" width="52" height="70" fill="#ded4b8"/>
          <circle cx="-102" cy="224" r="14" fill="#8f2c3f" opacity=".82"/>
          <text x="-102" y="252" font-size="6.5" font-family="JetBrains Mono" fill="#241d14" text-anchor="middle">STUDI PIGMEN</text>
          <!-- Brass Stanchion & Velvet Cord + Floor Fern -->
          <rect x="-42" y="274" width="6" height="60" fill="#c4a25f"/>
          <ellipse cx="-39" cy="334" rx="12" ry="3.5" fill="#8a6a2e"/>
          <circle cx="-39" cy="272" r="4.5" fill="#e9d39b"/>
          <path d="M-39 278 Q-8 296 20 278" fill="none" stroke="#8f2c3f" stroke-width="3.5"/>
          <polygon points="-24,335 -8,335 -10,308 -22,308" fill="#5b2832" stroke="#c4a25f" stroke-width=".9"/>
          <path d="M-16 308 Q-24 286 -30 272 Q-18 282 -16 304" fill="#2e6b4a"/>
          <path d="M-16 306 Q-8 284 -2 270 Q-10 282 -16 304" fill="#3b825b"/>
        </g>

        <!-- Center Exhibition Paintings -->
        <rect x="235" y="34" width="110" height="86" rx="2" fill="#231618" stroke="#c4a25f" stroke-width="1.8"/>
        <rect x="243" y="42" width="94" height="70" fill="#0d111a"/>
        <circle cx="290" cy="77" r="22" fill="#8f2c3f" opacity=".7"/>
        <text x="290" y="81" font-size="9" font-family="JetBrains Mono" fill="#f4ede0" text-anchor="middle">HgS</text>
        <polygon points="274,34 306,34 328,112 252,112" fill="#ffe9a0" opacity=".05"/>

        <rect x="445" y="34" width="110" height="86" rx="2" fill="#231618" stroke="#c4a25f" stroke-width="1.8"/>
        <rect x="453" y="42" width="94" height="70" fill="#0d111a"/>
        <path d="M475 96 L500 56 L525 96Z" fill="none" stroke="#c4a25f" stroke-width="1.8"/>
        <circle cx="500" cy="80" r="7" fill="#52b8ac" opacity=".75"/>

        <!-- Electrochemical Sensor Safe (Left: x 30..206, y 178..336) -->
        <g id="gallery-safe">
          <ellipse cx="118" cy="340" rx="90" ry="10" fill="#000" opacity=".5"/>
          <rect x="36" y="182" width="164" height="154" rx="5" fill="#1c2432" stroke="${safeUnlocked ? '#5ec790' : '#445670'}" stroke-width="2"/>
          <rect x="46" y="192" width="144" height="134" rx="3" fill="#121822" stroke="#2a384c"/>
          <rect x="64" y="206" width="108" height="24" rx="3" fill="#091018" stroke="${safeUnlocked ? '#5ec790' : '#52b8ac'}" stroke-width="1.1"/>
          <text x="118" y="222" font-size="8" font-family="JetBrains Mono" fill="${safeUnlocked ? '#5ec790' : '#52b8ac'}" text-anchor="middle" font-weight="700">${safeUnlocked ? '+1,10V OPEN ✔' : 'VOLTA LOCK'}</text>
          <!-- Two Electrode Sensor Slots on Safe Door -->
          <rect x="64" y="240" width="14" height="24" rx="2" fill="#0c121b" stroke="#c4a25f" stroke-width=".9"/>
          <text x="71" y="256" font-size="6.5" font-family="JetBrains Mono" fill="${safeUnlocked ? '#f0ad4e' : '#6e7f96'}" text-anchor="middle">${safeUnlocked ? 'Zn' : '−'}</text>
          <rect x="158" y="240" width="14" height="24" rx="2" fill="#0c121b" stroke="#c4a25f" stroke-width=".9"/>
          <text x="165" y="256" font-size="6.5" font-family="JetBrains Mono" fill="${safeUnlocked ? '#52b8ac' : '#6e7f96'}" text-anchor="middle">${safeUnlocked ? 'Cu' : '+'}</text>
          <circle cx="118" cy="276" r="24" fill="#263142" stroke="#c4a25f" stroke-width="2"/>
          <line x1="118" y1="256" x2="118" y2="296" stroke="#c4a25f" stroke-width="2.5"/>
          <line x1="98" y1="276" x2="138" y2="276" stroke="#c4a25f" stroke-width="2.5"/>
          <circle cx="118" cy="276" r="7" fill="${safeUnlocked ? '#5ec790' : '#c4a25f'}"/>
        </g>

        <!-- Vitrin Kontrak Asli (Center: x 288..512, y 158..308) -->
        <g id="contract-vitrin">
          <ellipse cx="400" cy="308" rx="118" ry="14" fill="#000" opacity=".6"/>
          <rect x="290" y="246" width="220" height="60" rx="3" fill="#2a191b" stroke="#583034" stroke-width="1.5"/>
          <rect x="296" y="252" width="208" height="48" fill="#1b1113"/>
          <rect x="342" y="268" width="116" height="18" rx="2" fill="#c4a25f" stroke="#e9d39b" stroke-width=".8"/>
          <text x="400" y="280" font-size="7.5" font-family="JetBrains Mono" fill="#1d130e" font-weight="700" text-anchor="middle">KONTRAK AV-14</text>
          <polygon points="310,246 490,246 502,212 298,212" fill="#3a1924" stroke="#632b3e" stroke-width="1"/>
          <polygon points="334,242 466,242 478,216 346,216" fill="#ebe5d5" stroke="#a69a80" stroke-width=".8"/>
          <line x1="352" y1="223" x2="452" y2="223" stroke="${contractRevealed ? '#4b3421' : '#9e9585'}" stroke-width="1.1"/>
          <line x1="350" y1="230" x2="420" y2="230" stroke="${contractRevealed ? '#4b3421' : '#b5ad9c'}" stroke-width="1"/>
          ${contractRevealed
            ? `<text x="425" y="236" font-size="7" font-family="JetBrains Mono" font-weight="700" fill="#3a1d14" text-anchor="middle">R. MAHESA ✔</text>`
            : `<ellipse cx="425" cy="233" rx="24" ry="8" fill="#ffffff" opacity=".65"/>`
          }
          <rect x="290" y="160" width="220" height="88" fill="url(#gl)" stroke="#c4a25f" stroke-width="1.5"/>
          <line x1="305" y1="240" x2="365" y2="165" stroke="#fff" stroke-width="2.5" opacity=".25"/>
        </g>

        <!-- RFID Access Column (x 676..772) -->
        <rect x="676" y="14" width="96" height="280" fill="#141a24" stroke="#253244" stroke-width="1.5"/>
        <rect x="688" y="34" width="72" height="16" rx="2" fill="#24191e" stroke="#c4a25f" stroke-width=".8"/>
        <text x="724" y="45" font-size="5" font-family="JetBrains Mono" fill="#d8b268" font-weight="700" text-anchor="middle">${logFlagged ? 'ALERT #0801!' : 'LOG GALERI'}</text>
        <rect x="696" y="136" width="56" height="102" rx="4" fill="#182030" stroke="${logFlagged ? '#e06666' : '#334460'}" stroke-width="1.5"/>
        <rect x="704" y="146" width="40" height="24" rx="2" fill="#080c14" stroke="#24334a"/>
        <rect x="708" y="152" width="24" height="3" fill="${logFlagged ? '#e06666' : '#52b8ac'}"/>
        <circle cx="724" cy="225" r="3.5" fill="${logFlagged ? '#e06666' : '#00e5a3'}"/>

        <!-- Archive Basket with Dark Glass Bottle (x 642..718, y 315..411) -->
        <g id="archive-basket">
          <ellipse cx="680" cy="408" rx="34" ry="6" fill="#000" opacity=".45"/>
          <path d="M648 332 L654 405 L706 405 L712 332Z" fill="#232933" stroke="#49576b" stroke-width="1.5"/>
          <rect x="668" y="318" width="16" height="24" rx="3" fill="#4f3319" stroke="#c4a25f" stroke-width="1"/>
          <rect x="672" y="310" width="8" height="8" fill="#222"/>
        </g>

        <!-- FAR-RIGHT WING: Arched Gallery Night Window, Velvet Drapes & Galvanic Astrolabe Pedestal (786..972) -->
        <g id="gallery-right-wing">
          <rect x="786" y="20" width="184" height="190" fill="#101522" stroke="#262d3d" stroke-width="1.2"/>
          <path d="M816 202 L816 80 Q862 32 908 80 L908 202Z" fill="#0a111d" stroke="#c4a25f" stroke-width="1.5"/>
          <circle cx="878" cy="84" r="14" fill="#ffe9a0" opacity=".1"/>
          <line x1="862" y1="42" x2="862" y2="202" stroke="#25334a" stroke-width="1.5"/>
          <line x1="816" y1="130" x2="908" y2="130" stroke="#25334a" stroke-width="1.5"/>
          <path d="M810 42 Q800 120 806 202 Q816 140 818 42Z" fill="#581e28"/>
          <path d="M914 42 Q924 120 918 202 Q908 140 906 42Z" fill="#581e28"/>
          <rect x="922" y="88" width="26" height="94" rx="3" fill="#1a1216" stroke="#c4a25f" stroke-width="1"/>
          <circle cx="935" cy="112" r="8" fill="#ebdcb9" stroke="#c4a25f"/>
          <line x1="935" y1="112" x2="939" y2="107" stroke="#8f2c3f" stroke-width="1.5"/>
          <text x="935" y="152" font-size="6" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">RH 52%</text>
          <!-- Display Pedestal -->
          <ellipse cx="868" cy="340" rx="44" ry="8" fill="#000" opacity=".5"/>
          <rect x="822" y="218" width="92" height="118" rx="3" fill="#1b151e" stroke="#423149" stroke-width="1.5"/>
          <rect x="832" y="230" width="72" height="94" fill="#120e15" stroke="#c4a25f" stroke-width=".6" opacity=".6"/>
          <path d="M842 218 V186 A26 26 0 0 1 894 186 V218Z" fill="url(#gl)" stroke="#c4a25f" stroke-width="1.2"/>
          <circle cx="868" cy="196" r="14" fill="none" stroke="#c4a25f" stroke-width="1.5"/>
          <circle cx="868" cy="196" r="8" fill="none" stroke="#52b8ac" stroke-width="1.2"/>
          <rect x="846" y="210" width="44" height="8" fill="#c4a25f"/>
        </g>
      ` + person2(580, 330, 'mahesa');
    }

    if (name === 'studio') {
      return `
        <rect x="-180" y="0" width="16" height="294" fill="#141c28" stroke="#222f42"/>
        <rect x="0" y="0" width="14" height="294" fill="#141c28" stroke="#222f42"/>
        <rect x="772" y="0" width="14" height="294" fill="#141c28" stroke="#222f42"/>
        <rect x="970" y="0" width="16" height="294" fill="#141c28" stroke="#222f42"/>

        <!-- FAR-LEFT WING: Archival Manuscript Drying Rack, UV Lamp & Flat File Chest (-172..0) -->
        <g id="studio-left-wing">
          <rect x="-162" y="22" width="150" height="186" fill="#0f1724" stroke="#1e2d42" stroke-width="1.2"/>
          <!-- Drying Line & Hanging Manuscript Pages -->
          <line x1="-152" y1="64" x2="-18" y2="64" stroke="#c4a25f" stroke-width="1.5"/>
          ${[-144, -104, -64].map(px => `
            <rect x="${px}" y="66" width="32" height="44" rx="1" fill="#e6dec8" stroke="#998b70"/>
            <line x1="${px + 5}" y1="76" x2="${px + 26}" y2="76" stroke="#75654d" stroke-width="1"/>
            <line x1="${px + 5}" y1="84" x2="${px + 24}" y2="84" stroke="#75654d" stroke-width="1"/>
            <rect x="${px + 13}" y="60" width="5" height="8" rx="1" fill="#c4a25f"/>
          `).join('')}
          <!-- Archival Blueprint Chest -->
          <ellipse cx="-88" cy="338" rx="68" ry="8" fill="#000" opacity=".5"/>
          <rect x="-152" y="218" width="128" height="118" rx="3" fill="#1f1a19" stroke="#4a382c" stroke-width="1.5"/>
          ${[0, 1, 2, 3].map(r => `
            <rect x="-144" y="${226 + r * 26}" width="112" height="22" rx="2" fill="#2a211d" stroke="#4a382c"/>
            <rect x="-98" y="${234 + r * 26}" width="20" height="5" rx="1.5" fill="#c4a25f"/>
          `).join('')}
          <!-- Gooseneck UV Conservation Lamp on Chest -->
          <path d="M-46 218 L-46 184 Q-46 172 -62 172" fill="none" stroke="#c4a25f" stroke-width="3"/>
          <rect x="-74" y="167" width="18" height="9" rx="2" fill="#2c3e50" stroke="#70a1ff"/>
          <polygon points="-72,176 -58,176 -46,218 -84,218" fill="#70a1ff" opacity=".12"/>
        </g>

        <!-- Poster Deret Volta & Biloks (x 38..212, y 38..207) -->
        <g id="volta-poster">
          <rect x="38" y="38" width="174" height="169" rx="3" fill="#1b2436" stroke="#c4a25f" stroke-width="1.5"/>
          <rect x="42" y="42" width="166" height="161" fill="#101726"/>
          <rect x="42" y="42" width="166" height="20" fill="#182338"/>
          <text x="125" y="56" font-size="8" font-family="Outfit" font-weight="700" fill="#d8b268" text-anchor="middle">DERET VOLTA &amp; E°</text>
          <text x="52" y="80" font-size="7.5" font-family="JetBrains Mono" fill="#f0ad4e">Zn²⁺/Zn : -0,76 V</text>
          <text x="52" y="98" font-size="7.5" font-family="JetBrains Mono" fill="#f0ad4e">Fe²⁺/Fe : -0,44 V</text>
          <text x="52" y="116" font-size="7.5" font-family="JetBrains Mono" fill="#52b8ac">Cu²⁺/Cu : +0,34 V</text>
          <text x="52" y="134" font-size="7.5" font-family="JetBrains Mono" fill="#52b8ac">Ag⁺/Ag  : +0,80 V</text>
          <text x="52" y="152" font-size="7.5" font-family="JetBrains Mono" fill="#d97b7b">ClO⁻/Cl⁻: +0,89 V</text>
          <text x="52" y="170" font-size="7.5" font-family="JetBrains Mono" fill="#b48ead">MnO₄⁻/Mn²⁺:+1,51V</text>
          <text x="125" y="192" font-size="6.8" font-family="JetBrains Mono" fill="#c4a25f" text-anchor="middle">E°sel = E°kat - E°an</text>
        </g>

        <!-- Rak Larutan Restorasi (x 248..502, y 52..106) -->
        <rect x="248" y="96" width="254" height="10" rx="2" fill="#281a13" stroke="#4a3122"/>
        ${[0,1,2,3,4,5,6].map(i => {
          const bx = 264 + i * 32;
          const cols = ['#f0dfaf','#52b8ac','#d97b7b','#9b59b6','#e67e22','#88c0d0','#a3be8c'];
          return `<rect x="${bx + 4}" y="54" width="10" height="6" rx="1" fill="#c4a25f"/>
                  <rect x="${bx}" y="60" width="18" height="36" rx="3" fill="#172230" stroke="#3b4d66"/>
                  <rect x="${bx+2}" y="70" width="14" height="24" rx="2" fill="${cols[i]}" opacity=".75"/>`;
        }).join('')}

        <!-- Lemari Arsip Studio (x 597..773, y 77..328) -->
        <rect x="597" y="77" width="176" height="251" rx="4" fill="#131c2a" stroke="#2c3e58" stroke-width="2"/>
        <rect x="604" y="84" width="162" height="237" fill="#0d1420"/>
        <rect x="618" y="96" width="134" height="18" fill="#2a6862" rx="2"/>
        <text x="685" y="108" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="#fff" text-anchor="middle">ARSIP KONSERVASI</text>
        <rect x="625" y="135" width="120" height="44" rx="2" fill="#1b2638" stroke="#334662"/>
        <text x="685" y="160" font-size="7" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle">POLA REDOKS</text>
        <rect x="625" y="188" width="120" height="44" rx="2" fill="#1b2638" stroke="#334662"/>
        <text x="685" y="213" font-size="7" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">LOG BAHAN NADIA</text>
        <rect x="625" y="241" width="120" height="44" rx="2" fill="#1b2638" stroke="#334662"/>
        <circle cx="685" cy="263" r="4" fill="#c4a25f"/>

        <!-- Meja Uji Redoks & Sel Volta (x 235..555, y 236..352) -->
        <rect x="235" y="285" width="320" height="50" fill="#182333" stroke="#2c3e58" stroke-width="1.5"/>
        <rect x="230" y="280" width="330" height="8" rx="2" fill="#2b3b50" stroke="#486080"/>
        <rect x="262" y="242" width="32" height="38" rx="2" fill="#88c0d0" opacity=".45" stroke="#90c8e0"/>
        <rect x="274" y="232" width="8" height="42" fill="#9aa7b8"/>
        <rect x="326" y="242" width="32" height="38" rx="2" fill="#5e81ac" opacity=".55" stroke="#90c8e0"/>
        <rect x="338" y="232" width="8" height="42" fill="#c87544"/>
        <path d="M286 252 Q310 226 334 252" fill="none" stroke="#e9e0c0" stroke-width="5"/>
        <rect x="292" y="202" width="36" height="22" rx="3" fill="#111926" stroke="#c4a25f"/>
        <text x="310" y="217" font-size="8" font-family="JetBrains Mono" fill="#00e5a3" text-anchor="middle">1.10V</text>
        <path d="M278 232 L278 213 L292 213" fill="none" stroke="#e06666" stroke-width="1.5"/>
        <path d="M342 232 L342 213 L328 213" fill="none" stroke="#52b8ac" stroke-width="1.5"/>
        <rect x="410" y="248" width="18" height="32" rx="3" fill="#8e44ad" opacity=".8" stroke="#c39bd3"/>
        <rect x="438" y="248" width="18" height="32" rx="3" fill="#d4ac0d" opacity=".8" stroke="#f7dc6f"/>
        <rect x="466" y="248" width="18" height="32" rx="3" fill="#d9edf7" opacity=".75" stroke="#85c1e9"/>

        <!-- FAR-RIGHT WING: Stereoscope Hood, Manuscript Rolls & Chemical Chart (800..965) -->
        <g id="studio-right-wing">
          <rect x="812" y="55" width="98" height="278" rx="3" fill="#17202e" stroke="#2c3d55" stroke-width="1.5"/>
          <rect x="820" y="64" width="82" height="40" fill="#101722"/>
          <text x="861" y="88" font-size="7" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">MIKROSKOP UV</text>
          <rect x="820" y="112" width="82" height="118" fill="url(#gl)" stroke="#486485"/>
          <rect x="850" y="198" width="22" height="28" rx="2" fill="#2c3e50"/>
          <line x1="861" y1="198" x2="861" y2="170" stroke="#c4a25f" stroke-width="3"/>
          <line x1="854" y1="170" x2="868" y2="170" stroke="#c4a25f" stroke-width="4"/>
          <rect x="818" y="236" width="86" height="90" fill="#121a26" stroke="#28374d"/>
          <path d="M926 250 L930 335 H960 L964 250Z" fill="#2b211a" stroke="#4f3b2c"/>
          <rect x="934" y="218" width="8" height="36" rx="2" fill="#e6dec8"/>
          <rect x="946" y="224" width="8" height="30" rx="2" fill="#c4a25f"/>
        </g>
      ` + person2(160, 335, 'nadia');
    }

    // utility
    return `
      <rect x="-180" y="0" width="16" height="294" fill="#181414" stroke="#2c2222"/>
      <rect x="0" y="0" width="14" height="294" fill="#181414" stroke="#2c2222"/>
      <rect x="772" y="0" width="14" height="294" fill="#181414" stroke="#2c2222"/>
      <rect x="970" y="0" width="16" height="294" fill="#181414" stroke="#2c2222"/>

      <!-- FAR-LEFT WING: Maintenance Locker #0822 & Industrial Accumulator Crates (-172..0) -->
      <g id="utility-left-wing">
        <rect x="-160" y="55" width="76" height="275" rx="3" fill="#1b222d" stroke="#2d3a4d" stroke-width="1.5"/>
        <line x1="-122" y1="55" x2="-122" y2="330" stroke="#2d3a4d" stroke-width="1.5"/>
        <line x1="-152" y1="78" x2="-130" y2="78" stroke="#0d121a" stroke-width="2"/>
        <line x1="-152" y1="86" x2="-130" y2="86" stroke="#0d121a" stroke-width="2"/>
        <line x1="-114" y1="78" x2="-92" y2="78" stroke="#0d121a" stroke-width="2"/>
        <line x1="-114" y1="86" x2="-92" y2="86" stroke="#0d121a" stroke-width="2"/>
        <text x="-122" y="130" font-size="7" font-family="JetBrains Mono" fill="#d8b268" font-weight="700" text-anchor="middle">#0822</text>
        <rect x="-74" y="254" width="54" height="76" rx="3" fill="#232c38" stroke="#425166"/>
        <text x="-47" y="294" font-size="7" font-family="JetBrains Mono" fill="#c4a25f" text-anchor="middle">AKI 12V</text>
      </g>

      <!-- Panel Catatan & Meter Listrik Bima (x 58..232, y 78..207) -->
      <rect x="58" y="78" width="174" height="129" rx="4" fill="#1c2430" stroke="#445670" stroke-width="1.5"/>
      <rect x="68" y="88" width="76" height="108" fill="#101722" stroke="#2c3e55"/>
      <circle cx="106" cy="116" r="16" fill="#0b1018" stroke="#52b8ac" stroke-width="1.5"/>
      <line x1="106" y1="116" x2="115" y2="108" stroke="#f1c40f" stroke-width="2"/>
      <text x="106" y="148" font-size="7" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">12,0 V DC</text>
      <rect x="78" y="160" width="22" height="18" rx="2" fill="#27ae60"/>
      <rect x="110" y="160" width="22" height="18" rx="2" fill="#27ae60"/>
      <rect x="152" y="92" width="70" height="96" fill="#e9e0c0" stroke="#9e8c68"/>
      <line x1="160" y1="108" x2="212" y2="108" stroke="#5c4c34" stroke-width="1.5"/>
      <line x1="160" y1="124" x2="208" y2="124" stroke="#5c4c34" stroke-width="1.5"/>
      <line x1="160" y1="140" x2="210" y2="140" stroke="#5c4c34" stroke-width="1.5"/>

      <!-- Rak Cairan & Sel Cadangan (x 516..734, y 166..348) -->
      <rect x="516" y="166" width="218" height="182" rx="4" fill="#1a222d" stroke="#36485e" stroke-width="1.5"/>
      <line x1="516" y1="226" x2="734" y2="226" stroke="#36485e" stroke-width="2"/>
      <line x1="516" y1="286" x2="734" y2="286" stroke="#36485e" stroke-width="2"/>
      <rect x="540" y="182" width="38" height="42" rx="4" fill="#2e8b76" stroke="#52b8ac"/>
      <rect x="550" y="194" width="18" height="14" fill="#fff" opacity=".85"/>
      <text x="640" y="206" font-size="7" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">pH 7 NETRAL</text>
      <rect x="615" y="242" width="46" height="42" rx="3" fill="#2c3e50" stroke="#c4a25f"/>
      <rect x="622" y="236" width="8" height="6" fill="#e74c3c"/>
      <rect x="646" y="236" width="8" height="6" fill="#3498db"/>
      <rect x="674" y="242" width="44" height="42" rx="3" fill="#2c3e50" stroke="#c4a25f"/>

      <!-- FAR-RIGHT WING: Conduit Pipes, Security Monitor & Mop Station (805..962) -->
      <g id="utility-right-wing">
        <line x1="820" y1="20" x2="820" y2="330" stroke="#5d4c3e" stroke-width="6"/>
        <line x1="842" y1="20" x2="842" y2="330" stroke="#3e5163" stroke-width="5"/>
        <circle cx="820" cy="120" r="11" fill="#ded4b8" stroke="#c4a25f" stroke-width="1.5"/>
        <line x1="820" y1="120" x2="826" y2="114" stroke="#b3202b" stroke-width="1.5"/>
        <!-- Security Monitor -->
        <rect x="862" y="88" width="96" height="68" rx="4" fill="#121822" stroke="#3c4f69" stroke-width="1.5"/>
        <rect x="870" y="96" width="80" height="44" fill="#071018"/>
        <text x="910" y="114" font-size="6.5" font-family="JetBrains Mono" fill="#00e5a3" text-anchor="middle">CAM L1 · 21:12</text>
        <text x="910" y="128" font-size="6" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle">SILUET TAS HITAM</text>
        <!-- Utility Cart -->
        <rect x="868" y="246" width="82" height="78" rx="4" fill="#232d3b" stroke="#425268"/>
        <rect x="880" y="220" width="38" height="28" rx="3" fill="#d4ac0d"/>
        <circle cx="884" cy="330" r="9" fill="#18202c" stroke="#5c6f88"/>
        <circle cx="934" cy="330" r="9" fill="#18202c" stroke="#5c6f88"/>
      </g>
    ` + person2(365, 338, 'bima');
  }

  /* ---------- MINI-GAME 1: PEMULIH TINTA REDOKS & SENTER UV (KONTRAK AV-14) ---------- */
  function openContractGame() {
    addEv('ev2_contract');
    unlockNote('tinta_besi');

    const totalCells = 24; // 6 x 4 signature scrub cells
    const painted = new Set(G.c2_contractRevealed ? Array.from({ length: totalCells }, (_, i) => i) : []);
    let tool = 'uv'; // 'uv' or 'brush'
    let tab = 'forensic'; // 'forensic' | 'flip'
    let isDrawing = false;

    const render = () => {
      const pct = Math.min(100, Math.round((painted.size / totalCells) * 100));
      const unlocked = !!G.c2_contractRevealed || pct >= 75;
      if (unlocked && !G.c2_contractRevealed) {
        G.c2_contractRevealed = true;
        if (!G.c2_contractBonus) {
          G.c2_contractBonus = true;
          add(5, 'Tanda tangan kontrak AV-14 dipulihkan');
        }
        touch();
      }
      const s1Taken = G.samples.includes('s1');

      const body = `
        <div class="jtabs" style="margin-bottom:10px">
          <button class="btn sm ${tab === 'forensic' ? 'primary' : ''}" id="c2TabForensic">🔬 Ruang Uji Dokumen &amp; UV</button>
          <button class="btn sm ${tab === 'flip' ? 'primary' : ''}" id="c2TabFlip">📄 Kartu Bukti Fisik (Flip)</button>
        </div>
        ${tab === 'forensic' ? `
          <div class="c2-doc-toolbar">
            <button class="btn sm ${tool === 'uv' ? 'primary' : ''}" id="c2ToolUV">🔦 Senter UV 365 nm</button>
            <button class="btn sm ${tool === 'brush' ? 'primary' : ''}" id="c2ToolBrush">🖌️ Kuas Reagen Redoks (Fe²⁺ + Tanin)</button>
            <span class="mono c2-pct-pill">${unlocked ? '✔ TERPULIHKAN' : `Pemulihan: ${pct}%`}</span>
          </div>
          <p style="font-size:.82rem;color:var(--muted);margin:6px 0 10px">
            ${tool === 'uv'
              ? 'Arahkan kursor/jari ke dokumen untuk menyinari bercak oksidator <b>NaClO</b> di bawah cahaya UV 365 nm, lalu ganti ke <b>Kuas Reagen Redoks</b> untuk memulihkan tanda tangan!'
              : 'Geser atau sentuh berulang di atas kotak putih pudar di bagian tanda tangan untuk mengembalikan kompleks pigmen besi-tanin.'}
          </p>
          <div class="c2-doc-pad ${tool === 'uv' ? 'mode-uv' : 'mode-brush'}" id="c2DocPad">
            <div class="c2-doc-paper">
              <div class="c2-doc-head">
                <span class="mono">ARSIP ATELIER VERMILION · NO. AV-14</span>
                <span class="stamp" style="font-size:.62rem">ASLI</span>
              </div>
              <h4>SURAT PERJANJIAN AKUISISI NASKAH</h4>
              <p>Pihak Galeri resmi mengakuisisi <b>Halaman 14 Naskah Herbarium Arkana</b> dari pengelola perpustakaan SMA Arkana senilai <b>Rp 185.000.000</b> dengan syarat kerahasiaan penuh.</p>
              <div class="c2-uv-splatter" id="c2UvLayer">
                <div class="c2-uv-ring" style="left:66%;top:58%">⚡ JEJAK NaClO · pH 12 · Cl⁻</div>
                <div class="c2-uv-ring sm" style="left:52%;top:72%">Percikan Oksidator ClO⁻ → Cl⁻</div>
              </div>
              <div class="c2-sig-zone" id="c2SigZone">
                <div class="c2-sig-label">Tanda Tangan &amp; Nama Pembeli Sah:</div>
                <div class="c2-sig-revealed ${unlocked ? 'is-clear' : ''}">
                  <span class="c2-sig-script">R. Mahesa</span>
                  <small class="mono">R. Mahesa — Pembeli Hal. 14</small>
                </div>
                <div class="c2-scrub-grid" id="c2ScrubGrid">
                  ${Array.from({ length: totalCells }, (_, i) => `
                    <div class="c2-scrub-cell ${painted.has(i) ? 'painted' : ''}" data-ci="${i}"></div>
                  `).join('')}
                </div>
              </div>
            </div>
            <div class="c2-uv-spot" id="c2UvSpot"></div>
          </div>
          <div id="c2DocMsg">
            ${unlocked
              ? `<div class="fb ok">✔ Kompleks Fe²⁺–Tanin pulih! Tanda tangan yang memudar akibat oksidator hipoklorit tertulis jelas: <b>“R. Mahesa — Pembeli Hal. 14”</b>.</div>`
              : `<div class="fb info">Gunakan Kuas Reagen Redoks dan usap area tanda tangan di kanan bawah (atau gunakan tombol Cepat Pulihkan bila memakai keyboard).</div>`}
          </div>
        ` : `
          <div class="flip" id="flip">
            <div class="flip-in">
              <div class="face"><div class="paper">${EV2.ev2_contract.front}</div></div>
              <div class="face bk"><div class="paper">${EV2.ev2_contract.back}</div></div>
            </div>
          </div>
          <div class="row" style="justify-content:center;margin-top:12px">
            <button class="btn" id="bflip">🔄 Balik Benda</button>
          </div>
        `}
        <div class="row" style="justify-content:center;margin-top:12px" id="exb2">
          ${!unlocked && tab === 'forensic' ? `<button class="btn sm" id="c2AutoBrush">✨ Oleskan Reagen Merata</button>` : ''}
          ${!s1Taken ? `<button class="btn primary" id="c2TakeS1">🧪 Ambil Swab Tinta Memudar (S1)</button>` : `<span class="pill on">✔ Sampel S1 Sudah di Rak Lab</span>`}
        </div>
      `;

      modal('Kontrak Pembelian Asli — Analisis Forensik', body, '', 'wide');

      $('#c2TabForensic').onclick = () => { tab = 'forensic'; render(); };
      $('#c2TabFlip').onclick = () => { tab = 'flip'; render(); };

      const takeBtn = $('#c2TakeS1');
      if (takeBtn) {
        takeBtn.onclick = () => {
          addSample('s1');
          render();
        };
      }

      if (tab === 'flip') {
        $('#bflip').onclick = () => $('#flip').classList.toggle('back');
        return;
      }

      $('#c2ToolUV').onclick = () => { tool = 'uv'; render(); };
      $('#c2ToolBrush').onclick = () => { tool = 'brush'; render(); };

      const autoBtn = $('#c2AutoBrush');
      if (autoBtn) {
        autoBtn.onclick = () => {
          for (let i = 0; i < totalCells; i++) painted.add(i);
          render();
        };
      }

      const pad = $('#c2DocPad');
      const spot = $('#c2UvSpot');
      const sigGrid = $('#c2ScrubGrid');

      const updateSpotlight = (clientX, clientY) => {
        if (!pad || !spot) return;
        const r = pad.getBoundingClientRect();
        const x = clientX - r.left;
        const y = clientY - r.top;
        pad.style.setProperty('--uv-x', x + 'px');
        pad.style.setProperty('--uv-y', y + 'px');
        spot.style.left = x + 'px';
        spot.style.top = y + 'px';
      };

      const paintAt = (clientX, clientY) => {
        if (!sigGrid) return;
        const cells = sigGrid.querySelectorAll('.c2-scrub-cell');
        let changed = false;
        cells.forEach(cell => {
          const cr = cell.getBoundingClientRect();
          if (clientX >= cr.left - 14 && clientX <= cr.right + 14 && clientY >= cr.top - 14 && clientY <= cr.bottom + 14) {
            const idx = +cell.dataset.ci;
            if (!painted.has(idx)) {
              painted.add(idx);
              cell.classList.add('painted');
              changed = true;
            }
          }
        });
        if (changed) {
          const nowPct = Math.min(100, Math.round((painted.size / totalCells) * 100));
          const pctEl = pad.parentElement.querySelector('.c2-pct-pill');
          if (pctEl) pctEl.textContent = nowPct >= 75 ? '✔ TERPULIHKAN' : `Pemulihan: ${nowPct}%`;
          if (nowPct >= 75 && !G.c2_contractRevealed) {
            render();
          }
        }
      };

      if (pad) {
        pad.onpointerdown = e => {
          isDrawing = true;
          updateSpotlight(e.clientX, e.clientY);
          if (tool === 'brush') paintAt(e.clientX, e.clientY);
        };
        pad.onpointermove = e => {
          updateSpotlight(e.clientX, e.clientY);
          if (tool === 'brush' && isDrawing) paintAt(e.clientX, e.clientY);
        };
        pad.onpointerup = () => { isDrawing = false; };
        pad.onpointercancel = () => { isDrawing = false; };
        if (window._c2DocUp) window.removeEventListener('pointerup', window._c2DocUp);
        window._c2DocUp = () => { isDrawing = false; };
        window.addEventListener('pointerup', window._c2DocUp);
      }
    };

    render();
  }

  /* ---------- MINI-GAME 2A: INSPEKSI BOTOL AMBER (PENGURAIAN NaClO) ---------- */
  function openBottleGame() {
    addEv('ev2_bottle');
    let uvExposed = false;
    let tab = 'inspect';

    const render = () => {
      const s2Taken = G.samples.includes('s2');
      const body = `
        <div class="jtabs" style="margin-bottom:10px">
          <button class="btn sm ${tab === 'inspect' ? 'primary' : ''}" id="bTabIn">🧴 Inspeksi Stabilitas Botol</button>
          <button class="btn sm ${tab === 'flip' ? 'primary' : ''}" id="bTabFl">📄 Kartu Bukti Fisik</button>
        </div>
        ${tab === 'inspect' ? `
          <div class="bench" style="align-items:center">
            <div style="text-align:center">
              <svg viewBox="0 0 130 190" width="130" height="190" style="background:#0d1420;border:1px solid var(--line);border-radius:8px">
                <rect x="52" y="18" width="26" height="14" rx="2" fill="#222" stroke="#c4a25f"/>
                <path d="M54 32 L54 54 L36 74 V165 Q36 174 46 174 H84 Q94 174 94 165 V74 L76 54 V32Z" fill="${uvExposed ? '#9b5928' : '#573314'}" stroke="#d8b268" stroke-width="1.5"/>
                <rect x="40" y="96" width="50" height="68" rx="3" fill="#d4e6b5" opacity=".45"/>
                <rect x="44" y="88" width="42" height="28" rx="2" fill="#efe6d0" stroke="#9e8c68"/>
                <text x="65" y="100" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#b3202b" text-anchor="middle">OXIDIZER</text>
                <text x="65" y="110" font-size="5.5" font-family="JetBrains Mono" fill="#222" text-anchor="middle">Simpan Gelap</text>
                ${uvExposed ? `
                  <circle cx="55" cy="140" r="3" fill="#fff" opacity=".8" class="c2-bubble"/>
                  <circle cx="72" cy="128" r="2.5" fill="#fff" opacity=".8" class="c2-bubble"/>
                  <circle cx="64" cy="112" r="3.5" fill="#fff" opacity=".75" class="c2-bubble"/>
                  <text x="65" y="72" font-size="7" font-family="JetBrains Mono" fill="#f1c40f" text-anchor="middle">O₂↑ terurai!</text>
                ` : ''}
              </svg>
            </div>
            <div>
              <h4 style="margin:0 0 6px;color:var(--gold)">Botol Kaca Amber 250 mL</h4>
              <p style="font-size:.86rem;line-height:1.55;margin:0 0 8px">
                Label depan telah disobek pelaku, tetapi kaca berwarna <b>amber gelap</b> dan peringatan di leher botol memberi petunjuk penting soal sifat kimianya.
              </p>
              <div class="row">
                <button class="btn sm ${uvExposed ? 'primary' : ''}" id="bToggleUV">${uvExposed ? '☀️ Simulasi Terkena Cahaya UV Aktif' : '☀️ Uji Mengapa Pakai Botol Gelap?'}</button>
              </div>
              <div class="fb ${uvExposed ? 'info' : ''}" style="font-size:.83rem">
                ${uvExposed
                  ? 'Zat oksidator ini peka cahaya! Terpapar cahaya mempercepat reaksi <b>Penguraian</b>: <code>2NaClO → 2NaCl + O₂↑</code> (gelembung gas oksigen keluar).'
                  : 'Tekan tombol di atas untuk menyimulasikan efek sinar matahari terhadap cairan di dalam botol.'}
              </div>
            </div>
          </div>
        ` : `
          <div class="flip" id="flip">
            <div class="flip-in">
              <div class="face"><div class="paper">${EV2.ev2_bottle.front}</div></div>
              <div class="face bk"><div class="paper">${EV2.ev2_bottle.back}</div></div>
            </div>
          </div>
          <div class="row" style="justify-content:center;margin-top:12px">
            <button class="btn" id="bflip">🔄 Balik Benda</button>
          </div>
        `}
        <div class="row" style="justify-content:center;margin-top:12px">
          ${!s2Taken ? `<button class="btn primary" id="bTakeS2">🧪 Ambil Residu Botol Gelap (S2)</button>` : `<span class="pill on">✔ Sampel S2 Sudah di Rak Lab</span>`}
        </div>
      `;
      modal('Keranjang Arsip — Botol Kaca Gelap', body);

      $('#bTabIn').onclick = () => { tab = 'inspect'; render(); };
      $('#bTabFl').onclick = () => { tab = 'flip'; render(); };
      const takeBtn = $('#bTakeS2');
      if (takeBtn) {
        takeBtn.onclick = () => { addSample('s2'); render(); };
      }
      if (tab === 'inspect') {
        $('#bToggleUV').onclick = () => { uvExposed = !uvExposed; render(); };
      } else {
        $('#bflip').onclick = () => $('#flip').classList.toggle('back');
      }
    };
    render();
  }

  /* ---------- MINI-GAME 2B: AUDIT ANOMALI LOG RFID (READER2) ---------- */
  function openLogGame() {
    addEv('ev2_log');
    const entries = [
      { id: 'r1', time: '17.30', card: '#0801 (R. Mahesa)', loc: 'Lobi Utama', dir: 'Keluar', anomaly: false },
      { id: 'r2', time: '18.00', card: '#0814 (Nadia K.)', loc: 'Studio', dir: 'Keluar', anomaly: false },
      { id: 'r3', time: '18.30', card: '#0822 (Pak Bima)', loc: 'Panel Listrik', dir: 'Masuk', anomaly: false },
      { id: 'r4', time: '20.00', card: '#0822 (Pak Bima)', loc: 'Panel Listrik', dir: 'Keluar', anomaly: false },
      { id: 'r5', time: '21.12', card: '#0801 (R. Mahesa)', loc: 'Galeri Vermilion', dir: 'Masuk', anomaly: true },
      { id: 'r6', time: '21.38', card: '#0801 (R. Mahesa)', loc: 'Galeri Vermilion', dir: 'Keluar', anomaly: true }
    ];
    let lastMsg = '';

    const render = () => {
      const body = `
        <p style="margin-top:0;font-size:.88rem">Periksa catatan masuk-keluar kartu akses malam kemarin. Klik baris log yang <b>mematahkan alibi</b> salah satu saksi (yang mengaku pulang pukul 17.30 dan tidak pernah kembali)!</p>
        <div class="tw">
          <table class="dtable c2-log-table">
            <thead><tr><th>Jam</th><th>Kartu ID</th><th>Lokasi</th><th>Arah</th><th>Status</th></tr></thead>
            <tbody>
              ${entries.map(r => {
                const isHit = G.c2_logFlagged && r.anomaly;
                return `<tr class="c2-log-row ${isHit ? 'is-flagged' : ''}" data-lid="${r.id}">
                  <td><b>${r.time}</b></td>
                  <td>${r.card}</td>
                  <td>${r.loc}</td>
                  <td>${r.dir}</td>
                  <td>${isHit ? '<span class="pill" style="background:rgba(232,102,102,.22);border-color:#e06666;color:#ff9c9c">🚩 ANOMALI</span>' : '<span class="mono" style="color:var(--muted)">Klik periksa</span>'}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div id="log2fb">
          ${G.c2_logFlagged
            ? '<div class="fb ok">✔ Tepat! Kartu <b>#0801 milik Raden Mahesa</b> kembali masuk ke Galeri pukul <b>21.12</b> — dan membuka sensor vitrin kontrak pada <b>21.15</b>. Pengakuannya pulang sejak 17.30 terbantahkan!</div>'
            : (lastMsg ? `<div class="fb info">${lastMsg}</div>` : '<div class="fb info">Bandingkan jam keluar 17.30–20.00 dengan aktivitas malam di Galeri Vermilion.</div>')}
        </div>
      `;
      modal('Panel Akses RFID — Audit Anomali', body, '', 'wide');

      document.querySelectorAll('.c2-log-row').forEach(tr => {
        tr.onclick = () => {
          const item = entries.find(x => x.id === tr.dataset.lid);
          if (!item) return;
          if (item.anomaly) {
            G.c2_logFlagged = true;
            if (!G.c2_logBonus) {
              G.c2_logBonus = true;
              add(3, 'Anomali log akses #0801 terdeteksi');
            }
            touch();
            render();
          } else {
            lastMsg = `Baris ${item.time} (${item.card}) sesuai dengan jam kepulangan/tugas normal. Cari aktivitas mencurigakan di atas pukul 21.00!`;
            render();
          }
        };
      });
    };
    render();
  }

  /* ---------- MINI-GAME 3A: KLASIFIKASI 4 POLA REAKSI REDOKS (CABINET2) ---------- */
  function openCabinetGame() {
    addEv('ev2_studio_log');
    const types = [
      { id: 'kombinasi', label: '01 Kombinasi' },
      { id: 'penguraian', label: '02 Penguraian' },
      { id: 'tunggal', label: '03 Penggantian Tunggal' },
      { id: 'disprop', label: '04 Disproporsionasi' }
    ];
    const cards = [
      {
        id: 'c1',
        eq: '2Fe(s) + O₂(g) → 2FeO(s)',
        ctx: 'Proses karat besi pengait lukisan: dua unsur bergabung membentuk satu senyawa oksida.',
        ans: 'kombinasi'
      },
      {
        id: 'c2',
        eq: '2NaClO(aq) → 2NaCl(aq) + O₂(g)',
        ctx: 'Penguraian pemutih hipoklorit di botol amber ketika terpapar cahaya UV.',
        ans: 'penguraian'
      },
      {
        id: 'c3',
        eq: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
        ctx: 'Logam Zn mendesak ion Cu²⁺ di dalam sensor Sel Volta brankas galeri.',
        ans: 'tunggal'
      },
      {
        id: 'c4',
        eq: 'Cl₂ + 2OH⁻ → ClO⁻ + Cl⁻ + H₂O',
        ctx: 'Pembuatan pemutih: satu unsur Cl (0) serentak naik (+1) dan turun (−1).',
        ans: 'disprop'
      }
    ];
    const picks = {};
    if (G.c2_reactionSorted) cards.forEach(c => { picks[c.id] = c.ans; });
    let activeCard = null;
    let tab = 'sort';
    let fbHtml = G.c2_reactionSorted
      ? '<div class="fb ok">✔ Semua 4 pola reaksi redoks berhasil diklasifikasikan! Pengetahuan pola reaksi terbuka di Notebook.</div>'
      : '';

    const render = () => {
      const body = `
        <div class="jtabs" style="margin-bottom:10px">
          <button class="btn sm ${tab === 'sort' ? 'primary' : ''}" id="cabTabSort">🧩 Tantangan 4 Pola Reaksi Redoks</button>
          <button class="btn sm ${tab === 'log' ? 'primary' : ''}" id="cabTabLog">📋 Log Bahan Studio Nadia</button>
        </div>
        ${tab === 'sort' ? `
          <p style="margin-top:0;font-size:.84rem;color:var(--muted)">
            Pilih kartu reaksi di bawah, lalu ketuk kategori <b>Pola Reaksi Redoks</b> yang sesuai (Materi Slide 06).
          </p>
          <div class="c2-type-bar" id="c2TypeBar">
            ${types.map(t => `<button class="btn sm c2-type-btn" data-tid="${t.id}">${t.label}</button>`).join('')}
          </div>
          <div class="c2-sort-grid">
            ${cards.map(c => {
              const sel = picks[c.id];
              const tObj = types.find(x => x.id === sel);
              return `<div class="c2-sort-card ${activeCard === c.id ? 'is-active' : ''} ${sel ? 'is-filled' : ''}" data-cid="${c.id}">
                <div class="mono c2-sort-eq">${c.eq}</div>
                <div class="c2-sort-ctx">${c.ctx}</div>
                <div class="c2-sort-slot">${tObj ? `<span class="pill on">${tObj.label}</span>` : '<span class="mono" style="color:var(--muted);font-size:.74rem">Klik lalu pilih pola…</span>'}</div>
              </div>`;
            }).join('')}
          </div>
          <div id="cabFb">${fbHtml}</div>
        ` : `
          <div class="flip" id="flip">
            <div class="flip-in">
              <div class="face"><div class="paper">${EV2.ev2_studio_log.front}</div></div>
              <div class="face bk"><div class="paper">${EV2.ev2_studio_log.back}</div></div>
            </div>
          </div>
          <div class="row" style="justify-content:center;margin-top:12px">
            <button class="btn" id="bflip">🔄 Balik Benda</button>
          </div>
        `}
      `;

      const foot = tab === 'sort'
        ? `<button class="btn primary" id="cabChk">Periksa Klasifikasi</button>`
        : '';

      modal('Lemari Arsip Studio & Pola Reaksi Redoks', body, foot, 'wide');

      $('#cabTabSort').onclick = () => { tab = 'sort'; render(); };
      $('#cabTabLog').onclick = () => { tab = 'log'; render(); };

      if (tab === 'log') {
        $('#bflip').onclick = () => $('#flip').classList.toggle('back');
        return;
      }

      document.querySelectorAll('.c2-sort-card').forEach(el => {
        el.onclick = () => {
          activeCard = el.dataset.cid;
          render();
        };
      });

      document.querySelectorAll('.c2-type-btn').forEach(btn => {
        btn.onclick = () => {
          const target = activeCard || cards.find(c => !picks[c.id])?.id;
          if (!target) return;
          picks[target] = btn.dataset.tid;
          const nextEmpty = cards.find(c => !picks[c.id]);
          activeCard = nextEmpty ? nextEmpty.id : null;
          fbHtml = '';
          render();
        };
      });

      $('#cabChk').onclick = () => {
        let ok = 0;
        const wrongHints = [];
        cards.forEach((c, idx) => {
          if (picks[c.id] === c.ans) ok++;
          else wrongHints.push(`Kartu ${idx + 1}: perhatikan apakah dua zat bergabung, satu terurai, satu menggantikan, atau satu unsur mengalami oksidasi & reduksi sekaligus.`);
        });
        if (ok === cards.length) {
          G.c2_reactionSorted = true;
          unlockNote('pola_redoks');
          if (!G.c2_reactionBonus) {
            G.c2_reactionBonus = true;
            add(8, '4 Pola Reaksi Redoks tuntas');
          }
          touch();
          fbHtml = '<div class="fb ok">✔ 4 dari 4 benar! Kamu menguasai keempat pola reaksi redoks (Kombinasi, Penguraian, Penggantian Tunggal, dan Disproporsionasi).</div>';
        } else {
          G.wrong++;
          add(-1);
          touch();
          fbHtml = `<div class="fb no">${ok} dari 4 benar.<br>${wrongHints.slice(0, 2).join('<br>')}</div>`;
        }
        render();
      };
    };
    render();
  }

  /* ---------- MINI-GAME 3B: RAK LARUTAN RESTORASI & DEMO REDUKSI KARAT ---------- */
  function openInkShelfGame() {
    if (!G.samples.includes('s3')) {
      addSample('s3');
    }
    let tested = !!G.c2_rustTested;
    const render = () => {
      modal(
        'Rak Larutan Restorasi — Asam Askorbat',
        `<div class="bench" style="align-items:center">
          <div style="text-align:center">
            <svg viewBox="0 0 130 160" width="130" height="160" style="background:#0f1826;border:1px solid var(--line);border-radius:8px">
              <rect x="20" y="20" width="90" height="118" rx="3" fill="#e9e0c0" stroke="#9e8c68"/>
              <text x="65" y="42" font-size="7" font-family="JetBrains Mono" fill="#241d14" text-anchor="middle">KERTAS UJI Fe³⁺</text>
              <circle cx="65" cy="86" r="24" fill="${tested ? '#e0d6b8' : '#b45309'}" opacity="${tested ? '.5' : '.85'}" style="transition:all .4s ease"/>
              <text x="65" y="90" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${tested ? '#2e6b4a' : '#fff'}" text-anchor="middle">${tested ? 'Fe²⁺ (Bersih)' : 'Noda Fe³⁺'}</text>
            </svg>
          </div>
          <div>
            <p style="margin-top:0;font-size:.88rem">Terdapat botol-botol <b>Asam Askorbat (Vitamin C)</b> dan bahan pembuatan tinta empedu besi yang tertata rapi. Sampel <b>S3</b> telah masuk ke rak laboratorium.</p>
            <div class="row">
              <button class="btn primary sm" id="c2DropVitC">${tested ? '✔ Reaksi Reduksi Diamati' : '💧 Tetes Asam Askorbat ke Noda Karat'}</button>
            </div>
            <div class="fb ok" style="font-size:.83rem">
              ${tested
                ? '✔ Ion besi(III) cokelat (Fe³⁺) tereduksi menjadi Fe²⁺ tak berwarna (<code>Fe³⁺ + e⁻ → Fe²⁺</code>) tanpa merusak serat selulosa!'
                : 'Klik tombol di atas untuk menguji cara kerja reduktor restorasi Nadia pada noda karat kertas.'}
            </div>
          </div>
        </div>`
      );
      $('#c2DropVitC').onclick = () => {
        tested = true;
        G.c2_rustTested = true;
        touch();
        render();
      };
    };
    render();
  }

  /* ---------- MINI-GAME 3C: POSTER DERET VOLTA INTERAKTIF ---------- */
  function openVoltaPoster() {
    unlockNote('deret_volta');
    const metals = [
      { sym: 'Zn', half: 'Zn²⁺ + 2e⁻ → Zn', e0: -0.76, note: 'Mudah teroksidasi (Anoda kuat)' },
      { sym: 'Fe', half: 'Fe²⁺ + 2e⁻ → Fe', e0: -0.44, note: 'Reduktor sedang' },
      { sym: 'Cu', half: 'Cu²⁺ + 2e⁻ → Cu', e0: 0.34, note: 'Mudah tereduksi' },
      { sym: 'Ag', half: 'Ag⁺ + e⁻ → Ag', e0: 0.80, note: 'Katoda sangat kuat' }
    ];
    let picked = ['Zn', 'Cu'];

    const render = () => {
      let readout = '';
      if (picked.length === 2) {
        const m1 = metals.find(x => x.sym === picked[0]);
        const m2 = metals.find(x => x.sym === picked[1]);
        const anode = m1.e0 < m2.e0 ? m1 : m2;
        const cathode = m1.e0 < m2.e0 ? m2 : m1;
        const eSel = (cathode.e0 - anode.e0).toFixed(2);
        readout = `Anoda (Oksidasi): <b style="color:var(--gold)">${anode.sym}</b> (${fmt(anode.e0.toFixed(2))} V) · Katoda (Reduksi): <b style="color:var(--teal)">${cathode.sym}</b> (+${fmt(cathode.e0.toFixed(2))} V) → <b>E°sel = +${fmt(eSel)} V</b>`;
      } else {
        readout = 'Ketuk 2 logam pada tabel di bawah untuk membandingkan Anoda, Katoda, dan E°sel.';
      }

      modal(
        'Poster Deret Volta & Aturan Biloks',
        `<div class="paper" style="max-width:580px;margin:auto">
          <h4>Potensial Reduksi Standar (E°) pada 25 °C</h4>
          <p style="font-size:.82rem;margin:0 0 8px">Klik 2 baris logam untuk menyimulasikan pasangan Sel Volta spontan secara cepat:</p>
          <table class="ptab c2-poster-tab">
            <tr><th>Logam</th><th>Setengah Reaksi Reduksi</th><th>E° (Volt)</th><th>Sifat</th></tr>
            ${metals.map(m => `
              <tr class="c2-poster-row ${picked.includes(m.sym) ? 'is-picked' : ''}" data-msym="${m.sym}">
                <td><b>${m.sym}</b></td>
                <td>${m.half}</td>
                <td>${m.e0 >= 0 ? '+' : ''}${fmt(m.e0.toFixed(2))} V</td>
                <td>${m.note}</td>
              </tr>
            `).join('')}
            <tr><td>ClO⁻</td><td>ClO⁻ + H₂O + 2e⁻ → Cl⁻ + 2OH⁻</td><td>+0,89 V</td><td>Oksidator kuat</td></tr>
            <tr><td>MnO₄⁻</td><td>MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O</td><td>+1,51 V</td><td>Oksidator sangat kuat</td></tr>
          </table>
          <div style="margin-top:8px;padding:8px;background:rgba(36,29,20,.1);border-radius:4px" class="mono">${readout}</div>
          <p class="mono" style="margin-bottom:0">Rumus Sel Volta: E°sel = E°katoda − E°anoda (spontan jika E°sel &gt; 0).</p>
        </div>`
      );

      document.querySelectorAll('.c2-poster-row').forEach(tr => {
        tr.onclick = () => {
          const sym = tr.dataset.msym;
          if (picked.includes(sym)) picked = picked.filter(x => x !== sym);
          else {
            picked.push(sym);
            if (picked.length > 2) picked.shift();
          }
          render();
        };
      });
    };
    render();
  }

  /* ---------- MINI-GAME 6: BRANKAS SENSOR ELEKTROKIMIA 2-TAHAP ---------- */
  function openLock2() {
    let slotAnode = null;
    let slotCathode = null;
    const v = [0, 0, 0];

    const render = (feedbackHtml = '') => {
      const pairOk = slotAnode === 'Zn' && slotCathode === 'Cu';
      const voltsText = `${v[0]},${v[1]}${v[2]} V`;

      const body = `
        <div class="paper" style="max-width:520px;margin:auto;min-height:auto;padding:14px 18px">
          <h4>Sensor Kunci Elektrokimia — 2 Tahap</h4>
          <p class="mono" style="margin-bottom:4px">1) Pasang pelat sensor <b>Anoda (−)</b> dan <b>Katoda (+)</b> untuk sel standar <b>Zn | Zn²⁺ || Cu²⁺ | Cu</b>.</p>
          <p class="mono" style="margin-bottom:0">2) Putar dial voltmeter tepat pada nilai <b>E°sel</b> pasangan tersebut (X,YZ V).</p>
        </div>
        <div class="c2-safe-panel">
          <div class="c2-safe-slots">
            <div class="c2-slot-box">
              <div class="mono" style="font-size:.72rem;color:var(--gold)">SLOT ANODA (−)</div>
              <div class="c2-slot-btns">
                ${['Zn', 'Fe', 'Cu', 'Ag'].map(m => `<button class="btn sm ${slotAnode === m ? 'primary' : ''}" data-sa="${m}">${m}</button>`).join('')}
              </div>
            </div>
            <div class="c2-slot-box">
              <div class="mono" style="font-size:.72rem;color:var(--teal)">SLOT KATODA (+)</div>
              <div class="c2-slot-btns">
                ${['Zn', 'Fe', 'Cu', 'Ag'].map(m => `<button class="btn sm ${slotCathode === m ? 'primary' : ''}" data-sc="${m}">${m}</button>`).join('')}
              </div>
            </div>
          </div>
          <div class="c2-safe-status mono">
            Elektroda: <b>${slotAnode || '?'}</b> | <b>${slotCathode || '?'}</b> · Dial Target: <b style="color:${pairOk ? 'var(--teal)' : 'var(--gold)'}">${voltsText}</b>
          </div>
          <div class="lock" id="lk2" style="margin:10px 0">
            ${v.map((n, i) => `
              <div class="dial">
                <button class="btn sm" data-d="${i}" data-s="1" aria-label="naik">▲</button>
                <output>${n}</output>
                <button class="btn sm" data-d="${i}" data-s="-1" aria-label="turun">▼</button>
              </div>
            `).join('')}
          </div>
        </div>
        <div id="lk2fb">${feedbackHtml}</div>
      `;

      modal(
        'Brankas Sensor Elektrokimia',
        body,
        G.lock
          ? `<button class="btn primary" id="lk2memo">📜 Baca Memo &amp; Nota NaClO</button><button class="btn" id="lk2go">⚡ Uji Ulang Solenoid</button>`
          : `<button class="btn primary" id="lk2go">⚡ Alirkan Arus &amp; Buka</button>`,
        'wide'
      );

      if ($('#lk2memo')) $('#lk2memo').onclick = () => viewEv('ev2_memo');

      document.querySelectorAll('[data-sa]').forEach(b => {
        b.onclick = () => { slotAnode = b.dataset.sa; render(); };
      });
      document.querySelectorAll('[data-sc]').forEach(b => {
        b.onclick = () => { slotCathode = b.dataset.sc; render(); };
      });
      document.querySelectorAll('#lk2 [data-d]').forEach(b => {
        b.onclick = () => {
          if (window.SFX) SFX.dial();
          const i = +b.dataset.d;
          v[i] = (v[i] + +b.dataset.s + 10) % 10;
          render();
        };
      });

      $('#lk2go').onclick = () => {
        if (!slotAnode || !slotCathode) {
          render('<div class="fb info">Pilih pelat logam untuk Slot Anoda dan Slot Katoda terlebih dahulu.</div>');
          return;
        }
        if (slotAnode !== 'Zn' || slotCathode !== 'Cu') {
          G.wrong++;
          add(-2);
          touch();
          render('<div class="fb no">Pasangan sensor salah! Brankas hanya merespons sel spontan dengan <b>Anoda = Zn</b> (−0,76 V) dan <b>Katoda = Cu</b> (+0,34 V).</div>');
          return;
        }
        const ans = [1, 1, 0];
        const ok = v.filter((x, i) => x === ans[i]).length;
        if (ok === 3) {
          G.lock = true;
          G.leadFound = true;
          if (window.SFX) SFX.unlock();
          add(15, 'Brankas terbuka (+1,10 V)');
          unlockNote('deret_volta');
          touch();
          render('<div class="fb ok">✔ KLIK! Kunci solenoid bergeser! Sensor Zn | Cu + tegangan <b>+1,10 V</b> cocok. Memo transfer &amp; nota pembelian NaClO ditemukan!</div>');
          addEv('ev2_memo', true);
          setTimeout(() => {
            if (document.querySelector('#lk2') && window.G && G.caseId === 2) {
              viewEv('ev2_memo');
            }
          }, 950);
        } else {
          G.wrong++;
          add(-2);
          touch();
          render(`<div class="fb no">Elektroda sudah benar, tetapi tegangan belum sesuai (${ok} dari 3 digit benar). Hitung E°sel = (+0,34) − (−0,76) V.</div>`);
        }
      };
    };
    render();
  }

  /* ---------- LAB 2: MEJA UJI REDOKS, PENYETARAAN & SIMULATOR SEL VOLTA ---------- */
  const REDOX_VISUAL = {
    'biru muda (pH 9)': { strip: '#4aa3df', liq: '#a3b8c9', ppt: null, cloud: false },
    'biru tua (pH 12)': { strip: '#1d4f91', liq: '#d4e6b5', ppt: null, cloud: false },
    'merah-oranye (pH 3)': { strip: '#d9482b', liq: '#f0dfaf', ppt: null, cloud: false },
    'hijau (pH 7)': { strip: '#27ae60', liq: '#bfe3d8', ppt: null, cloud: false },
    'biru tipis': { strip: null, liq: '#5b7aa8', ppt: null, cloud: true },
    'biru-hitam pekat': { strip: null, liq: '#1a2347', ppt: null, cloud: true },
    'tetap ungu': { strip: null, liq: '#8e44ad', ppt: null, cloud: false },
    'luntur (bening)': { strip: null, liq: '#e6eff5', ppt: null, cloud: true },
    'ppt putih AgCl': { strip: null, liq: '#d9e3ee', ppt: '#f8f9fa', cloud: true },
    'tetap bening': { strip: null, liq: '#dce8f0', ppt: null, cloud: false },
    'tidak ada': { strip: null, liq: '#dce8f0', ppt: null, cloud: false }
  };

  function tubeSVG2() {
    return `<svg viewBox="0 0 150 230" width="150" height="230" role="img" aria-label="Tabung reaksi redoks">
      <path id="liq2" d="M52 95 V170 Q52 193 70 193 Q88 193 88 170 V95Z" fill="#bcd9e0" fill-opacity=".75"/>
      <ellipse id="ppt2" cx="70" cy="186" rx="15" ry="6" fill="#f6f6f6" opacity="0"/>
      <g id="cloud2" opacity="0">
        <circle cx="62" cy="148" r="3" fill="#fff"/>
        <circle cx="77" cy="138" r="2.5" fill="#fff"/>
        <circle cx="68" cy="162" r="3.5" fill="#fff"/>
        <circle cx="76" cy="174" r="2.8" fill="#fff"/>
      </g>
      <path d="M50 20 V170 Q50 195 70 195 Q90 195 90 170 V20" fill="none" stroke="#9cc7d4" stroke-width="2"/>
      <circle id="drop2" cx="70" cy="28" r="4" fill="#cfe9ef" opacity="0"/>
      <rect x="108" y="50" width="16" height="100" fill="#e9e0c0" stroke="#6a5a3c"/>
      <rect id="strip2" x="108" y="95" width="16" height="55" fill="#e9e0c0"/>
      <text x="116" y="170" text-anchor="middle" font-size="9" fill="#97a3b8" font-family="JetBrains Mono">pH</text>
      <!-- Mini pH Spectrum Legend -->
      <rect x="18" y="206" width="18" height="7" rx="1" fill="#d9482b"/><text x="27" y="222" font-size="6.5" fill="#97a3b8" text-anchor="middle" font-family="JetBrains Mono">3</text>
      <rect x="40" y="206" width="18" height="7" rx="1" fill="#27ae60"/><text x="49" y="222" font-size="6.5" fill="#97a3b8" text-anchor="middle" font-family="JetBrains Mono">7</text>
      <rect x="62" y="206" width="18" height="7" rx="1" fill="#4aa3df"/><text x="71" y="222" font-size="6.5" fill="#97a3b8" text-anchor="middle" font-family="JetBrains Mono">9</text>
      <rect x="84" y="206" width="18" height="7" rx="1" fill="#1d4f91"/><text x="93" y="222" font-size="6.5" fill="#97a3b8" text-anchor="middle" font-family="JetBrains Mono">12</text>
      <text x="120" y="213" font-size="6.5" fill="#97a3b8" font-family="JetBrains Mono">Skala pH</text>
    </svg>`;
  }

  function dtable2() {
    const head = '<tr><th>Sampel</th>' + TESTS2.map(t => `<th>${t[1]}</th>`).join('') + '</tr>';
    const rows = G.samples
      .map(s => {
        const R = G.lab[s] || {};
        return (
          `<tr><th>${s.toUpperCase()} ${LAB2[s].short}</th>` +
          TESTS2.map(([k]) => `<td>${R[k] ? LAB2[s][k].v : '—'}</td>`).join('') +
          '</tr>'
        );
      })
      .join('');
    $('#dt2').innerHTML = head + rows;
  }

  let _labMolMode2 = false;
  let _lastTest2 = null;

  function renderMicroView2(sampleId, testKey) {
    const info = {
      s1: { label: 'Noda Kertas', ions: ['Fe³⁺', 'Cl⁻', 'Na⁺'], col: '#94a3b8' },
      s2: { label: 'NaClO (Oksidator)', ions: ['ClO⁻', 'Na⁺', 'OH⁻'], col: '#38bdf8' },
      s3: { label: 'Asam Askorbat (Reduktor)', ions: ['C₆H₈O₆', 'H⁺'], col: '#facc15' },
      s4: { label: 'Tinta Besi', ions: ['Fe²⁺', 'Fe³⁺', 'Tanin'], col: '#a8a29e' }
    }[sampleId] || { label: sampleId, ions: ['Ion'], col: '#52b8ac' };

    let caption = `Partikel terlarut dalam ${info.label}.`;
    let transferSvg = '';
    if (testKey === 'ki_am' && (sampleId === 's1' || sampleId === 's2')) {
      caption = 'Transfer 2e⁻: ClO⁻ (+1 → −1) mengoksidasi 2I⁻ (−1 → 0) menjadi kompleks biru I₂–Amilum!';
      transferSvg = `
        <path d="M52 72 Q90 48 128 72" fill="none" stroke="#ffe9a0" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="90" y="54" font-size="7.5" fill="#ffe9a0" text-anchor="middle" font-family="JetBrains Mono">2e⁻ → ClO⁻</text>
        <rect x="116" y="78" width="44" height="18" rx="4" fill="#1e3a8a" stroke="#60a5fa"/>
        <text x="138" y="90" font-size="8" fill="#dbeafe" text-anchor="middle" font-family="JetBrains Mono">I₂·Amilum</text>
      `;
    } else if (testKey === 'kmno4' && (sampleId === 's3' || sampleId === 's4')) {
      caption = 'Reduktor menyumbang elektron ke MnO₄⁻ (+7 ungu) → Mn²⁺ (+2 bening).';
      transferSvg = `
        <path d="M52 72 Q90 48 128 72" fill="none" stroke="#d8b4fe" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="90" y="54" font-size="7.5" fill="#d8b4fe" text-anchor="middle" font-family="JetBrains Mono">5e⁻ → MnO₄⁻</text>
        <circle cx="138" cy="87" r="11" fill="#cbd5e1" fill-opacity=".22" stroke="#cbd5e1"/>
        <text x="138" y="90" font-size="8" fill="#e2e8f0" text-anchor="middle" font-family="JetBrains Mono">Mn²⁺</text>
      `;
    } else if (testKey === 'agno3' && (sampleId === 's1' || sampleId === 's2')) {
      caption = 'Ion Ag⁺ + Cl⁻ → endapan kristal putih AgCl(s) membuktikan jejak reduksi ClO⁻.';
      transferSvg = `
        <circle cx="72" cy="102" r="7" fill="#f8fafc" opacity=".9"/>
        <circle cx="90" cy="100" r="8" fill="#e2e8f0" opacity=".95"/>
        <circle cx="108" cy="103" r="7" fill="#f8fafc" opacity=".9"/>
        <text x="90" y="88" font-size="8" fill="#f8fafc" text-anchor="middle" font-family="JetBrains Mono">AgCl(s) ↓</text>
      `;
    }

    return `
      <div class="mol-magnifier-box">
        <div class="mol-mag-head">
          <span>🔬 Kaca Pembesar Molekul (Transfer Elektron &amp; Ion)</span>
          <span class="mono" style="color:var(--teal)">${LAB2[sampleId].short}</span>
        </div>
        <div class="mol-mag-body">
          <svg viewBox="0 0 180 120" width="180" height="120" class="mol-svg" aria-label="Visualisasi partikel redoks">
            <rect x="4" y="4" width="172" height="112" rx="10" fill="#07101f" stroke="rgba(82,184,172,.45)"/>
            ${info.ions.map((ion, idx) => `
              <g class="mol-ion" style="animation-delay:${(idx * 0.3).toFixed(2)}s">
                <circle cx="${38 + idx * 46}" cy="34" r="12" fill="${info.col}" fill-opacity=".22" stroke="${info.col}" stroke-width="1.4"/>
                <text x="${38 + idx * 46}" y="37" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${info.col}" text-anchor="middle">${ion}</text>
              </g>
            `).join('')}
            ${transferSvg}
          </svg>
          <div class="mol-caption">${caption}</div>
        </div>
      </div>
    `;
  }

  function runTest2(t) {
    const s = G.sel;
    _lastTest2 = t;
    const R = LAB2[s][t];
    const drop = $('#drop2');
    $('#volta2').innerHTML = '';
    $('#liq2').setAttribute('fill', LAB2[s].color);
    $('#ppt2').setAttribute('opacity', 0);
    $('#cloud2').setAttribute('opacity', 0);
    $('#strip2').setAttribute('fill', '#e9e0c0');

    const applyVisual = () => {
      if (!$('#liq2')) return;
      const vis = REDOX_VISUAL[R.v] || {};
      if (vis.strip) $('#strip2').setAttribute('fill', vis.strip);
      if (vis.liq) $('#liq2').setAttribute('fill', vis.liq);
      if (vis.ppt) {
        $('#ppt2').setAttribute('fill', vis.ppt);
        $('#ppt2').setAttribute('opacity', 0.95);
      }
      if (vis.cloud) {
        $('#cloud2').querySelectorAll('circle').forEach(c => c.setAttribute('fill', vis.ppt || '#dbeafe'));
        $('#cloud2').setAttribute('opacity', 0.85);
      }
      $('#out2').innerHTML = `<b>${TESTS2.find(x => x[0] === t)[1]} + ${LAB2[s].short}:</b> ${R.r}.<div class="c2-eq-trace mono">⚗️ ${R.eq}</div>`;
      const mw = $('#molWrap2');
      if (mw && _labMolMode2) {
        mw.hidden = false;
        mw.innerHTML = renderMicroView2(s, t);
      }
    };

    if (t === 'ph') {
      if (window.SFX) SFX.click();
      applyVisual();
    } else {
      if (window.SFX) SFX.drop();
      drop.setAttribute('class', 'dropping');
      drop.setAttribute('opacity', 1);
      setTimeout(() => {
        if (!$('#drop2')) return;
        drop.setAttribute('class', '');
        drop.setAttribute('opacity', 0);
        applyVisual();
      }, 650);
    }

    G.lab[s] = G.lab[s] || {};
    if (!G.lab[s][t]) {
      G.lab[s][t] = true;
      add(2);
      if (t === 'ki_am' || t === 'kmno4') unlockNote('uji_redoks');
      if (LABCARD2[s]) addEv(LABCARD2[s], true);
      if (t === 'ki_am' && s === 's2' && !G.leadFound) {
        setTimeout(() => toast('Residu botol adalah oksidator kuat! Periksa Brankas & log akses Galeri.'), 1100);
      }
    }
    touch();
    dtable2();
  }

  /* ---------- MINI-GAME 5: SIMULATOR SEL VOLTA ANIMASI ELEKTRON & MISI KALIBRASI ---------- */
  function showVolta2() {
    let left = 'Zn';
    let right = 'Cu';
    let saltBridge = true;
    let connected = false;
    G.c2_voltaMissions = G.c2_voltaMissions || [];

    const missions = [
      { id: 'Zn-Cu', title: 'Misi 1: Sel Brankas', desc: 'Zn | Zn²⁺ || Cu²⁺ | Cu (+1,10 V)' },
      { id: 'Zn-Ag', title: 'Misi 2: Tegangan Puncak', desc: 'Zn | Zn²⁺ || Ag⁺ | Ag (+1,56 V)' },
      { id: 'Fe-Cu', title: 'Misi 3: Pasangan Besi–Tembaga', desc: 'Fe | Fe²⁺ || Cu²⁺ | Cu (+0,78 V)' }
    ];

    const render = () => {
      const eL = ELECTRODES[left];
      const eR = ELECTRODES[right];
      const same = left === right;
      const rawESel = +(eR.e0 - eL.e0).toFixed(2);
      const circuitClosed = connected && saltBridge && !same;
      const spontaneous = circuitClosed && rawESel > 0;
      const anode = rawESel >= 0 ? left : right;
      const cathode = rawESel >= 0 ? right : left;
      const eAn = ELECTRODES[anode];
      const eKat = ELECTRODES[cathode];

      $('#volta2').innerHTML = `
        <div class="box" style="margin-top:12px">
          <div class="box-head">
            <h3 style="margin:0">⚡ Simulator Sel Volta Interaktif — Jembatan Garam KNO₃</h3>
            <span class="mono" style="font-size:.72rem;color:var(--teal)">Misi: ${G.c2_voltaMissions.length}/3</span>
          </div>

          <div class="c2-volta-missions">
            ${missions.map(m => {
              const done = G.c2_voltaMissions.includes(m.id);
              return `<div class="c2-mission-chip ${done ? 'done' : ''}">
                <b>${done ? '✔ ' : '◎ '}${m.title}</b>
                <span class="mono">${m.desc}</span>
              </div>`;
            }).join('')}
          </div>

          <div class="c2-volta-pickers">
            <div>
              <div class="mono c2-pick-label">ELEKTRODA KIRI (KUTUB −)</div>
              <div class="c2-metal-grid">
                ${Object.entries(ELECTRODES).map(([k, v]) => `
                  <button class="c2-metal-card ${left === k ? 'on' : ''}" data-vl="${k}">
                    <span class="c2-metal-swatch" style="background:${v.color}"></span>
                    <b>${k}</b>
                    <small class="mono">${v.e0 >= 0 ? '+' : ''}${fmt(v.e0.toFixed(2))}V</small>
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="c2-swap-col">
              <button class="btn sm ghost" id="vSwap" title="Tukar Kiri dan Kanan">⇄ Tukar</button>
            </div>
            <div>
              <div class="mono c2-pick-label">ELEKTRODA KANAN (KUTUB +)</div>
              <div class="c2-metal-grid">
                ${Object.entries(ELECTRODES).map(([k, v]) => `
                  <button class="c2-metal-card ${right === k ? 'on' : ''}" data-vr="${k}">
                    <span class="c2-metal-swatch" style="background:${v.color}"></span>
                    <b>${k}</b>
                    <small class="mono">${v.e0 >= 0 ? '+' : ''}${fmt(v.e0.toFixed(2))}V</small>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="row" style="margin:10px 0">
            <button class="btn sm ${saltBridge ? 'primary' : ''}" id="vSalt">${saltBridge ? '🧂 Jembatan Garam KNO₃: TERPASANG' : '⚠️ Jembatan Garam KNO₃: LEPAS'}</button>
            <button class="btn sm ${connected ? 'primary' : ''}" id="vConnect">${connected ? '🔌 Sakelar Sirkuit: NYALA' : '🔌 Hubungkan Sakelar Sirkuit'}</button>
          </div>

          <div class="bench" style="margin-top:8px">
            <svg viewBox="0 0 320 190" width="320" height="190" class="c2-volta-svg">
              <!-- External Wire & Switch -->
              <path d="M74 58 V24 H122" fill="none" stroke="${circuitClosed ? '#d8b268' : '#4a5a70'}" stroke-width="2.2"/>
              <path d="M198 24 H246 V58" fill="none" stroke="${circuitClosed ? '#d8b268' : '#4a5a70'}" stroke-width="2.2"/>
              ${!connected ? `<line x1="94" y1="24" x2="108" y2="12" stroke="#e67e22" stroke-width="2.5" stroke-linecap="round"/>` : ''}
              <!-- Voltmeter -->
              <rect x="122" y="8" width="76" height="32" rx="4" fill="#101824" stroke="${circuitClosed ? (spontaneous ? '#5ec790' : '#e67e22') : '#384b66'}" stroke-width="1.5"/>
              <text x="160" y="28" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${circuitClosed ? (spontaneous ? '#00e5a3' : '#e67e22') : '#6c7a90'}" text-anchor="middle">
                ${circuitClosed ? (rawESel >= 0 ? '+' : '') + fmt(rawESel.toFixed(2)) + ' V' : '0,00 V'}
              </text>

              <!-- Animated Electrons along wire when spontaneous or reverse -->
              ${circuitClosed ? `
                <circle r="3.2" fill="#ffe9a0" class="c2-e-dot">
                  <animateMotion dur="1.7s" repeatCount="indefinite" path="${spontaneous ? 'M 74 58 V 24 H 246 V 58' : 'M 246 58 V 24 H 74 V 58'}"/>
                </circle>
                <circle r="3.2" fill="#ffe9a0" class="c2-e-dot">
                  <animateMotion dur="1.7s" begin="0.85s" repeatCount="indefinite" path="${spontaneous ? 'M 74 58 V 24 H 246 V 58' : 'M 246 58 V 24 H 74 V 58'}"/>
                </circle>
                <text x="160" y="51" font-size="7.5" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle">${spontaneous ? 'e⁻ mengalir ke Katoda ───▶' : '◀─── e⁻ terbalik (tukar logam)'}</text>
              ` : ''}

              <!-- Left Beaker -->
              <rect x="44" y="80" width="68" height="80" rx="4" fill="${eL.liq}" fill-opacity=".42" stroke="#7fb3d5"/>
              <rect x="${spontaneous ? 68 : 67}" y="56" width="${spontaneous ? 12 : 14}" height="86" rx="2" fill="${eL.color}" stroke="#ddd" stroke-width=".6"/>
              <text x="78" y="176" font-size="8.5" font-family="JetBrains Mono" fill="#f0ad4e" text-anchor="middle">${left} | ${eL.ion}</text>

              <!-- Right Beaker -->
              <rect x="208" y="80" width="68" height="80" rx="4" fill="${eR.liq}" fill-opacity=".42" stroke="#7fb3d5"/>
              <rect x="237" y="56" width="${spontaneous ? 17 : 14}" height="86" rx="2" fill="${eR.color}" stroke="#ddd" stroke-width=".6"/>
              <text x="242" y="176" font-size="8.5" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">${eR.ion} | ${right}</text>

              <!-- Salt Bridge KNO3 -->
              ${saltBridge ? `
                <path d="M98 106 V68 Q160 52 222 68 V106" fill="none" stroke="#e9e0c0" stroke-width="10" opacity=".88"/>
                <text x="160" y="75" font-size="6.8" font-family="JetBrains Mono" fill="#1a1a1a" font-weight="700" text-anchor="middle">K⁺ / NO₃⁻</text>
              ` : `
                <text x="160" y="86" font-size="7.2" font-family="JetBrains Mono" fill="#e06666" text-anchor="middle">Jembatan Garam Lepas!</text>
              `}
            </svg>

            <div style="flex:1">
              <div class="readout" id="vReadout">
                ${!connected
                  ? 'Pilih pasangan logam, pastikan Jembatan Garam KNO₃ terpasang, lalu tekan Hubungkan Sakelar Sirkuit.'
                  : !saltBridge
                    ? '<b>Rangkaian Terputus:</b> Tanpa Jembatan Garam KNO₃, keseimbangan muatan ion tidak terjaga sehingga elektron tidak dapat mengalir kontinu.'
                    : same
                      ? '<b>Beda Potensial 0,00 V:</b> Kedua elektroda identik! Pilih dua logam berbeda dalam Deret Volta.'
                      : spontaneous
                        ? `<b>E°sel = +${fmt(rawESel.toFixed(2))} V (SPONTAN ✔)</b><br><span class="mono" style="font-size:.78rem">Notasi sel: ${left} | ${eL.ion} || ${eR.ion} | ${right}<br>Anoda (melarut): ${left}(s) → ${eL.ion}(aq) + e⁻<br>Katoda (mengendap): ${eR.ion}(aq) + e⁻ → ${right}(s)<br>Jembatan garam: K⁺ ke gelas ${right}, NO₃⁻ ke gelas ${left}</span>`
                        : `<b>E°sel = ${fmt(rawESel.toFixed(2))} V (Negatif!)</b><br>Pada susunan ini ${anode} lebih kecil E°-nya daripada ${cathode}. Klik <b>⇄ Tukar</b> agar E°katoda &gt; E°anoda (spontan).`
                }
              </div>
              <div class="row" style="margin-top:8px">
                <button class="btn primary sm" id="vRecord" ${spontaneous ? '' : 'disabled'}>📌 Catat Pengukuran Sel</button>
              </div>
            </div>
          </div>
        </div>
      `;

      document.querySelectorAll('[data-vl]').forEach(b => {
        b.onclick = () => { left = b.dataset.vl; render(); };
      });
      document.querySelectorAll('[data-vr]').forEach(b => {
        b.onclick = () => { right = b.dataset.vr; render(); };
      });
      $('#vSwap').onclick = () => { const tmp = left; left = right; right = tmp; render(); };
      $('#vSalt').onclick = () => { saltBridge = !saltBridge; render(); };
      $('#vConnect').onclick = () => { connected = !connected; render(); };
      $('#vRecord').onclick = () => {
        const pairKey = `${left}-${right}`;
        if (!G.c2_voltaMissions.includes(pairKey) && missions.some(m => m.id === pairKey)) {
          G.c2_voltaMissions.push(pairKey);
          if (pairKey !== 'Zn-Cu') {
            add(4, `Misi Kalibrasi ${pairKey} selesai (+${fmt(rawESel.toFixed(2))} V)`);
          }
        }
        if (left === 'Zn' && right === 'Cu' && spontaneous) {
          const first = !G.lab.volta_zncu;
          G.lab.volta_zncu = 1.1;
          if (first) {
            add(10, 'Sel Volta Zn–Cu tercatat (+1,10 V)');
            unlockNote('deret_volta');
          }
          touch();
          if ($('#out2')) $('#out2').textContent = 'Pengukuran sel Zn | Zn²⁺ || Cu²⁺ | Cu (+1,10 V) tercatat! Lanjutkan “📐 Hitung E°sel Volta” atau buka Brankas Galeri.';
          else toast('Pengukuran sel Zn–Cu (+1,10 V) tercatat!');
        } else {
          touch();
          toast(`Sel ${left}–${right} tercatat (+${fmt(rawESel.toFixed(2))} V). Untuk kode brankas, pastikan juga mencatat misi Zn (Anoda) & Cu (Katoda)!`);
        }
        render();
      };
    };
    render();
  }

  /* ---------- MINI-GAME 4: ANALISIS BILOKS + PENYETARAAN PERSAMAAN REDOKS ---------- */
  function openRedoxPuzzle() {
    const r2 = G.lab.s2 || {};
    const r3 = G.lab.s3 || {};
    if (!r2.ki_am || !r2.agno3 || !r3.kmno4) {
      $('#lab2fb').innerHTML =
        '<div class="fb info">Uji sampel S2 (botol gelap) dengan KI+Amilum &amp; AgNO₃ serta sampel S3 (larutan Nadia) dengan KMnO₄ lebih dulu sebelum menafsirkan dan menyetarakan reaksi redoks.</div>';
      return;
    }

    const rows = [
      ['Perubahan ClO⁻ → Cl⁻ pada botol S2', '+1 → −1', 'Reduksi'],
      ['Perubahan I⁻ → I₂ saat S2 ditetesi KI', '−1 → 0', 'Oksidasi'],
      ['Peran zat dalam botol gelap S2 (NaClO)', 'Oksidator', 'Mengalami reduksi'],
      ['Peran larutan Nadia S3 (melunturkan KMnO₄)', 'Reduktor', 'Mengalami oksidasi']
    ];
    const col1Opts = ['+1 → −1', '−1 → 0', '+7 → +2', 'Oksidator', 'Reduktor'];
    const col2Opts = ['Oksidasi', 'Reduksi', 'Mengalami oksidasi', 'Mengalami reduksi'];

    const rowPicks = rows.map(r => G.ion ? [r[1], r[2]] : ['', '']);
    const coef = G.ion ? [1, 2, 1, 1, 1, 2] : [1, 1, 1, 1, 1, 1];
    let fbHtml = G.ion
      ? '<div class="fb ok">✔ Tepat! Pemetaan biloks dan penyetaraan persamaan ClO⁻ + 2I⁻ + H₂O → Cl⁻ + I₂ + 2OH⁻ sudah terpecahkan.</div>'
      : '';

    modal(
      'Analisis Biloks & Penyetaraan Redoks — S2 vs S3',
      '<div id="rxHost"></div>',
      `<button class="btn primary" id="rxchk">Periksa Semua</button><button class="btn ghost" id="rxback">Kembali ke lab</button>`,
      'wide'
    );
    $('#rxback').onclick = openLab2;

    const getBalancedState = () => {
      const lCl = coef[0], rCl = coef[3];
      const lI = coef[1], rI = coef[4] * 2;
      const lO = coef[0] + coef[2], rO = coef[5];
      const lH = coef[2] * 2, rH = coef[5];
      const lQ = -coef[0] - coef[1], rQ = -coef[3] - coef[5];
      const isBalanced = lCl === rCl && lI === rI && lO === rO && lH === rH && lQ === rQ;
      return { lCl, rCl, lI, rI, lO, rO, lH, rH, lQ, rQ, isBalanced };
    };

    const render = () => {
      const host = $('#rxHost');
      if (!host) return;
      const mb = host.closest('.mb');
      const prevScroll = mb ? mb.scrollTop : 0;
      const { lCl, rCl, lI, rI, lO, rO, lH, rH, lQ, rQ, isBalanced } = getBalancedState();

      host.innerHTML = `
        <div class="c2-rx-section">
          <h4 style="margin:0 0 6px;color:var(--gold)">Tahap 1 — Pemetaan Perubahan Biloks &amp; Peran Redoks</h4>
          <p style="font-size:.82rem;color:var(--muted);margin:0 0 10px">Ketuk chip pilihan yang tepat pada kedua kolom untuk setiap pengamatan S2 &amp; S3:</p>
          ${rows.map((r, i) => `
            <div class="c2-rx-row">
              <div class="c2-rx-prompt">${r[0]}</div>
              <div class="c2-chip-group">
                ${col1Opts.map(x => `<button class="btn sm c2-chip ${rowPicks[i][0] === x ? 'primary' : ''}" data-ri="${i}" data-c="0" data-v="${x}">${x}</button>`).join('')}
              </div>
              <div class="c2-chip-group">
                ${col2Opts.map(x => `<button class="btn sm c2-chip ${rowPicks[i][1] === x ? 'primary' : ''}" data-ri="${i}" data-c="1" data-v="${x}">${x}</button>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="c2-rx-section" style="margin-top:14px">
          <h4 style="margin:0 0 6px;color:var(--teal)">Tahap 2 — Penyetaraan Reaksi Redoks Suasana Basa (Uji S2 + KI)</h4>
          <p style="font-size:.82rem;color:var(--muted);margin:0 0 10px">Atur koefisien reaksi agar <b>jumlah atom dan total muatan</b> di sisi kiri dan kanan tepat sama (Materi Slide 07):</p>
          <div class="c2-bal-eq">
            ${[
              ['ClO⁻', 0],
              ['I⁻', 1],
              ['H₂O', 2]
            ].map(([sp, idx], k) => `${k > 0 ? '<span class="c2-plus">+</span>' : ''}
              <div class="c2-coef-box">
                <button class="btn sm" data-ci="${idx}" data-cd="-1">−</button>
                <b class="mono">${coef[idx]}</b>
                <button class="btn sm" data-ci="${idx}" data-cd="1">+</button>
                <span class="mono">${sp}</span>
              </div>`).join('')}
            <span class="c2-arrow">→</span>
            ${[
              ['Cl⁻', 3],
              ['I₂', 4],
              ['OH⁻', 5]
            ].map(([sp, idx], k) => `${k > 0 ? '<span class="c2-plus">+</span>' : ''}
              <div class="c2-coef-box">
                <button class="btn sm" data-ci="${idx}" data-cd="-1">−</button>
                <b class="mono">${coef[idx]}</b>
                <button class="btn sm" data-ci="${idx}" data-cd="1">+</button>
                <span class="mono">${sp}</span>
              </div>`).join('')}
          </div>
          <div class="c2-gauges mono">
            <span class="c2-g ${lCl === rCl ? 'ok' : ''}">Cl: ${lCl} = ${rCl}</span>
            <span class="c2-g ${lI === rI ? 'ok' : ''}">I: ${lI} = ${rI}</span>
            <span class="c2-g ${lO === rO ? 'ok' : ''}">O: ${lO} = ${rO}</span>
            <span class="c2-g ${lH === rH ? 'ok' : ''}">H: ${lH} = ${rH}</span>
            <span class="c2-g ${lQ === rQ ? 'ok' : ''}">Muatan: ${lQ} = ${rQ}</span>
            <span class="pill ${isBalanced ? 'on' : ''}">${isBalanced ? '✔ SETARA' : 'Belum Setara'}</span>
          </div>
        </div>
        <div id="rxfb">${fbHtml}</div>
      `;
      if (mb) mb.scrollTop = prevScroll;

      host.querySelectorAll('.c2-chip').forEach(b => {
        b.onclick = () => {
          rowPicks[+b.dataset.ri][+b.dataset.c] = b.dataset.v;
          fbHtml = '';
          render();
        };
      });
      host.querySelectorAll('[data-ci]').forEach(b => {
        b.onclick = () => {
          const i = +b.dataset.ci;
          coef[i] = Math.max(1, Math.min(6, coef[i] + +b.dataset.cd));
          fbHtml = '';
          render();
        };
      });
    };

    $('#rxchk').onclick = () => {
      const { isBalanced } = getBalancedState();
      let ok = 0;
      const msgs = [];
      rows.forEach((r, i) => {
        const [a, b] = rowPicks[i];
        if (a === r[1] && b === r[2]) ok++;
        else msgs.push(`Baris ${i + 1}: ${!a || !b ? 'belum lengkap dipilih' : 'periksa lagi aturan biloks serta peran oksidator (reduksi) vs reduktor (oksidasi).'}`);
      });
      if (!isBalanced) {
        msgs.push('Penyetaraan persamaan: pastikan atom Cl, I, O, H dan total muatan kedua sisi tepat sama (ClO⁻ + 2I⁻ + H₂O → Cl⁻ + I₂ + 2OH⁻).');
      }
      if (ok === 4 && isBalanced) {
        if (!G.ion) {
          G.ion = true;
          add(20, 'Analisis biloks & penyetaraan terpecahkan');
          unlockNote('biloks_clo');
        }
        if (window.recordTopicMastery) recordTopicMastery('redoks_biloks');
        touch();
        fbHtml = '<div class="fb ok">Tepat! Botol gelap S2 adalah oksidator kuat NaClO (Cl: +1 → −1 membentuk Cl⁻) dan persamaan 1 ClO⁻ + 2 I⁻ + 1 H₂O → 1 Cl⁻ + 1 I₂ + 2 OH⁻ setara baik atom maupun muatan (−3).</div>';
      } else {
        G.wrong++;
        add(-2);
        if (window.recordTopicMistake) recordTopicMistake('redoks_biloks');
        touch();
        fbHtml = `<div class="fb no">Pemetaan: ${ok}/4 benar · Penyetaraan: ${isBalanced ? 'Setara ✔' : 'Belum setara'}.<br>${msgs.join('<br>')}</div>`;
      }
      render();
    };
    render();
  }

  function openVoltaCalc() {
    if (!G.lab.volta_zncu) {
      $('#lab2fb').innerHTML =
        '<div class="fb info">Jalankan “⚡ Simulasi Sel Volta” untuk pasangan Zn (Anoda) dan Cu (Katoda), lalu klik “Catat Pengukuran Sel” terlebih dahulu.</div>';
      return;
    }

    modal(
      'Hitung Potensial Sel Volta (Zn | Zn²⁺ || Cu²⁺ | Cu)',
      `<p style="margin-top:0">Diketahui E° Zn²⁺/Zn = <b>−0,76 V</b> dan E° Cu²⁺/Cu = <b>+0,34 V</b>.</p>
      <div class="row"><label for="vcA" style="flex:1 1 220px">1. Elektroda Anoda (mengalami oksidasi)</label><select id="vcA"><option value="">pilih…</option><option>Zn</option><option>Cu</option></select></div>
      <div class="row"><label for="vcK" style="flex:1 1 220px">2. Elektroda Katoda (mengalami reduksi)</label><select id="vcK"><option value="">pilih…</option><option>Zn</option><option>Cu</option></select></div>
      <div class="row"><label for="vcE" style="flex:1 1 220px">3. Arah aliran elektron pada kawat luar</label><select id="vcE"><option value="">pilih…</option><option>Zn → Cu</option><option>Cu → Zn</option></select></div>
      <div class="row"><label for="vcV" style="flex:1 1 220px">4. Potensial sel standar E°sel (Volt)</label><input id="vcV" type="number" step="0.01" placeholder="cth: 1.10" style="width:10ch"></div>
      <div id="vcfb"></div>`,
      `<button class="btn primary" id="vcchk">Periksa</button><button class="btn ghost" id="vcback">Kembali ke lab</button>`
    );

    $('#vcback').onclick = openLab2;
    $('#vcchk').onclick = () => {
      const a = $('#vcA').value;
      const k = $('#vcK').value;
      const e = $('#vcE').value;
      const v = parseFloat($('#vcV').value);
      const fb = [];
      if (a !== 'Zn') fb.push('Anoda adalah elektroda dengan nilai E° lebih kecil (−0,76 V < +0,34 V).');
      if (k !== 'Cu') fb.push('Katoda adalah elektroda dengan nilai E° lebih besar.');
      if (e !== 'Zn → Cu') fb.push('Elektron mengalir dari Anoda (yang melepas elektron) menuju Katoda.');
      if (isNaN(v) || Math.abs(v - 1.1) > 0.03) fb.push('Gunakan rumus E°sel = E°katoda − E°anoda = (+0,34) − (−0,76) V.');

      if (!fb.length) {
        if (!G.calc.volta) {
          G.calc.volta = true;
          add(25, 'Potensial Sel Volta dihitung');
          unlockNote('deret_volta');
        }
        if (window.recordTopicMastery) recordTopicMastery('sel_volta');
        touch();
        $('#vcfb').innerHTML =
          '<div class="fb ok">Benar! E°sel = +1,10 V (reaksi spontan). Pasang pelat <b>Zn &amp; Cu</b> serta masukkan angka <b>1 · 1 · 0</b> V pada Brankas Sensor Elektrokimia di Galeri Vermilion!</div>';
      } else {
        G.wrong++;
        add(-2);
        if (window.recordTopicMistake) recordTopicMistake('sel_volta');
        touch();
        $('#vcfb').innerHTML = `<div class="fb no">${fb.join('<br>')}</div>`;
      }
    };
  }

  function openLab2() {
    if (!G.samples.length) {
      modal(
        'Meja Uji Redoks & Sel Volta',
        '<p>Rak sampel masih kosong. Ambil sampel dari lokasi (vitrin kontrak, keranjang arsip, rak restorasi Nadia, dan ruang panel Pak Bima), atau langsung buka Simulator Sel Volta jika ingin menguji pasangan logam.</p><div id="volta2"></div>',
        `<button class="btn primary" id="bDirectVolta">⚡ Simulator Sel Volta</button>`,
        'wide'
      );
      $('#bDirectVolta').onclick = showVolta2;
      return;
    }
    if (!G.sel || !G.samples.includes(G.sel)) G.sel = G.samples[0];

    modal(
      'Laboratorium Virtual — Uji Redoks & Sel Volta',
      `<div class="lab">
        <div>
          <div class="mono" style="font-size:.7rem;color:var(--muted);letter-spacing:.1em;margin-bottom:6px">RAK SAMPEL</div>
          <div class="rack" id="rack2"></div>
        </div>
        <div>
          <div class="bench">
            <div id="tubewrap2"></div>
            <div>
              <div class="mono" style="font-size:.7rem;color:var(--muted);letter-spacing:.1em;margin-bottom:6px">PEREAKSI &amp; ALAT</div>
              <div class="reag" id="reag2"></div>
              <div class="row" style="margin:6px 0 0">
                <button class="btn sm ${_labMolMode2 ? 'primary' : 'ghost'}" id="bMolToggle2">${_labMolMode2 ? '🔬 Kaca Pembesar Molekul: ON' : '🔬 Kaca Pembesar Molekul: OFF'}</button>
              </div>
              <div class="readout" id="out2" style="margin-top:8px">Pilih sampel di rak lalu pilih pereaksi redoks, atau jalankan Simulator Sel Volta.</div>
            </div>
          </div>
          <div id="molWrap2" ${_labMolMode2 ? '' : 'hidden'}></div>
          <div id="volta2"></div>
          <div class="tw"><table class="dtable" id="dt2"></table></div>
        </div>
      </div>
      <div id="lab2fb"></div>`,
      `<button class="btn" id="bRedox">⚗️ Analisis Biloks &amp; Penyetaraan</button><button class="btn" id="bVoltaCalc">📐 Hitung E°sel Volta</button>`,
      'wide'
    );

    $('#bRedox').onclick = openRedoxPuzzle;
    $('#bVoltaCalc').onclick = openVoltaCalc;

    const drawLab = () => {
      $('#rack2').innerHTML = G.samples
        .map(
          s => `
          <button class="samp ${s === G.sel ? 'on' : ''}" data-s="${s}">
            <svg width="22" height="30" viewBox="0 0 22 30">
              <rect x="6" y="2" width="10" height="5" fill="#c4a25f"/>
              <rect x="3" y="7" width="16" height="21" rx="3" fill="${LAB2[s].color}" opacity=".9"/>
            </svg>
            <span><b class="mono" style="font-weight:500">${s.toUpperCase()}</b><br>${LAB2[s].short}</span>
          </button>`
        )
        .join('');
      $('#rack2')
        .querySelectorAll('button')
        .forEach(b => {
          b.onclick = () => {
            G.sel = b.dataset.s;
            $('#volta2').innerHTML = '';
            drawLab();
            $('#out2').textContent = 'Sampel ' + b.dataset.s.toUpperCase() + ' dipilih: ' + LAB2[b.dataset.s].name + '.';
          };
        });
      $('#tubewrap2').innerHTML = tubeSVG2();
      $('#liq2').setAttribute('fill', LAB2[G.sel].color);
      $('#reag2').innerHTML =
        TESTS2.map(([k, n]) => `<button class="btn sm" data-t="${k}">${n}</button>`).join('') +
        `<button class="btn sm primary" id="bVoltaSim">⚡ Simulator Sel Volta</button>`;
      $('#reag2')
        .querySelectorAll('[data-t]')
        .forEach(b => {
          b.onclick = () => runTest2(b.dataset.t);
        });
      $('#bVoltaSim').onclick = showVolta2;
      if ($('#bMolToggle2')) {
        $('#bMolToggle2').onclick = () => {
          _labMolMode2 = !_labMolMode2;
          const btn = $('#bMolToggle2');
          const mw = $('#molWrap2');
          if (btn) {
            btn.className = `btn sm ${_labMolMode2 ? 'primary' : 'ghost'}`;
            btn.textContent = _labMolMode2 ? '🔬 Kaca Pembesar Molekul: ON' : '🔬 Kaca Pembesar Molekul: OFF';
          }
          if (mw) {
            mw.hidden = !_labMolMode2;
            if (_labMolMode2) mw.innerHTML = renderMicroView2(G.sel, _lastTest2);
          }
        };
      }
      if ($('#molWrap2') && _labMolMode2) {
        $('#molWrap2').hidden = false;
        $('#molWrap2').innerHTML = renderMicroView2(G.sel, _lastTest2);
      }
      dtable2();
    };
    drawLab();
  }

  /* ---------- NOTEBOOK KASUS 2 ---------- */
  function openNotebook2() {
    const body = `
      <div style="font-family:var(--f-mono);font-size:.8rem;color:var(--muted);letter-spacing:.08em;margin-bottom:12px">
        NOTEBOOK KIMIA — REDOKS, PENYETARAAN &amp; SEL VOLTA
      </div>
      <p style="font-size:.88rem;margin-top:0;color:var(--cream);line-height:1.6">
        Panduan investigasi reaksi redoks, perubahan bilangan oksidasi (biloks), 4 pola reaksi, penyetaraan persamaan, serta perhitungan potensial Sel Volta.
        Semua contoh menggunakan <b style="color:var(--gold)">unsur/senyawa pembanding</b> agar kamu menyimpulkan sendiri zat di dalam kasus!
      </p>
      <div class="c2-nb-grid">
        <div class="c2-nb-card">
          <div class="c2-nb-title">⚡ 1. Oksidasi, Reduksi &amp; Biloks</div>
          <p>
            • <b>Oksidasi:</b> Melepas elektron, biloks <b>naik</b>.<br>
            • <b>Reduksi:</b> Menerima elektron, biloks <b>turun</b>.<br>
            • <b>Oksidator:</b> Mengoksidasi zat lain (dirinya mengalami <b>reduksi</b>).<br>
            • <b>Reduktor:</b> Mereduksi zat lain (dirinya mengalami <b>oksidasi</b>).
          </p>
          <div class="c2-nb-code">
            Unsur bebas = 0 · F = −1 · O = −2 · H = +1 · Jumlah biloks ion = muatannya.
          </div>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">🧪 2. Pereaksi Uji Redoks</div>
          <p>
            • <b style="color:var(--teal)">KI + Amilum:</b> Mendeteksi <b>Oksidator</b> (2I⁻ → I₂, larutan <b>biru-kehitaman</b>).<br>
            • <b style="color:var(--teal)">KMnO₄ Ungu:</b> Mendeteksi <b>Reduktor</b> (MnO₄⁻ +7 → Mn²⁺ +2, warna <b>bening</b>).<br>
            • <b style="color:var(--teal)">AgNO₃:</b> Mendeteksi ion Cl⁻ (endapan putih <b>AgCl</b>).
          </p>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">🧩 3. Empat Pola Reaksi Redoks</div>
          <p>
            • <b>Kombinasi:</b> 2Mg + O₂ → 2MgO<br>
            • <b>Penguraian:</b> 2KClO₃ → 2KCl + 3O₂<br>
            • <b>Penggantian Tunggal:</b> Zn + CuSO₄ → ZnSO₄ + Cu<br>
            • <b>Disproporsionasi:</b> 2H₂O₂ → 2H₂O + O₂ (O: −1 → −2 &amp; 0).
          </p>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">⚖️ 4. Penyetaraan Reaksi Redoks</div>
          <p>
            Reaksi setara jika <b>jumlah atom tiap unsur</b> dan <b>total muatan</b> kedua sisi sama. Pada suasana basa, setarakan O dengan H₂O dan netralkan dengan OH⁻.
          </p>
          <div class="c2-nb-code">Contoh: 1 BrO⁻ + 2 I⁻ + H₂O → Br⁻ + I₂ + 2 OH⁻ (Muatan: −3 = −3)</div>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">🔋 5. Sel Volta &amp; Jembatan Garam</div>
          <p>
            Logam dengan E° lebih kecil menjadi <b>Anoda (oksidasi)</b> yang mengirim elektron melalui kawat luar ke <b>Katoda (reduksi)</b>. Jembatan garam KNO₃ menyeimbangkan muatan ion kedua wadah.
          </p>
          <div class="c2-nb-code">
            <b>E°sel = E°katoda − E°anoda</b><br>
            Contoh Mg (−2,37 V) &amp; Ag (+0,80 V) → (+0,80) − (−2,37) = <b style="color:var(--gold)">+3,17 V</b>
          </div>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">✒️ 6. Tinta Besi vs Pemutih</div>
          <p>
            • <b>Tinta Empedu Besi:</b> Pigmen kompleks Fe²⁺/Fe³⁺ &amp; tanin.<br>
            • <b>Pemutih Hipoklorit (NaClO):</b> Basa kuat (pH ~12) &amp; oksidator kuat yang meninggalkan ion <b>Cl⁻</b>.<br>
            • <b>Asam Askorbat:</b> Asam lemah &amp; reduktor aman untuk kertas.
          </p>
        </div>
      </div>
    `;
    const footer = `
      <a class="btn primary" href="/materi.html?topik=redoks" target="_blank" rel="noopener">📚 Buka Materi Redoks &amp; Elektrokimia ↗</a>
      <button class="btn" id="nbClose2">Tutup</button>
    `;
    modal('📓 Notebook Kimia — Redoks &amp; Elektrokimia', body, footer, 'wide');
    const nbClose2 = $('#nbClose2');
    if (nbClose2) nbClose2.onclick = closeModal;
  }

  /* ---------- SPOT ACTIONS FOR CASE 2 ---------- */
  function act2(id) {
    G.seen[id] = 1;
    save();
    const M = (t, b, f) => modal(t, b, f);

    switch (id) {
      case 'contract':
        openContractGame();
        break;
      case 'basket':
        openBottleGame();
        break;
      case 'reader2':
        openLogGame();
        break;
      case 'safe':
        if (G.lock) {
          addEv('ev2_memo');
          viewEv('ev2_memo');
        } else {
          openLock2();
        }
        break;
      case 'mahesa':
        talk('mahesa');
        break;
      case 'nadia':
        talk('nadia');
        break;
      case 'bima':
        talk('bima');
        break;
      case 'electro_bench':
        openLab2();
        break;
      case 'volta_poster':
        openVoltaPoster();
        break;
      case 'ink_shelf':
        openInkShelfGame();
        break;
      case 'cabinet2':
        openCabinetGame();
        break;
      case 'supply_rack':
        if (!G.samples.includes('s4')) {
          addSample('s4');
          M(
            'Rak Cairan &amp; Sel Cadangan',
            '<p>Jeriken cairan pembersih koridor berlabel <b>Pembersih Netral Bebas Klorin</b> serta baterai cadangan sel elektrokimia tersusun di rak. Kamu mengambil pembanding cairan pembersih (sampel S4).</p><div class="fb ok">Sampel S4 masuk ke rak laboratorium.</div>'
          );
        } else {
          M(
            'Rak Cairan &amp; Sel Cadangan',
            '<p>Jeriken cairan pembersih koridor Pak Bima dan baterai cadangan sel elektrokimia.</p><p style="color:var(--teal)">✔ Sampel S4 sudah pernah kamu ambil.</p>'
          );
        }
        break;
      case 'breaker':
        addEv('ev2_bima_note');
        viewEv('ev2_bima_note', [
          [
            '🔋 Cek Tegangan Baterai Cadangan',
            () => {
              $('#exb').innerHTML =
                '<div class="fb info">Aki darurat lampu koridor terbaca <b>12,0 V DC</b> (6 sel seri @ 2,0 V), sedangkan sensor Brankas Galeri di pintu pamer menggunakan sel mikro standar <b>Zn–Cu (+1,10 V)</b>.</div>';
            },
            ''
          ]
        ]);
        break;
    }
  }

  /* ---------- INTRO CASE 2 ---------- */
  function intro2() {
    const u = Auth.getCurrentUser();
    const userName = u && u.name ? u.name : 'Investigator';

    sequence(
      [
        ['narr', 'Narasi', '', `Satu minggu setelah kasus Halaman 14, kartu nama “Atelier Vermilion” dari laci Bu Laras membawa Anda, ${userName}, ke galeri restorasi pribadi milik Raden Mahesa.`],
        ['narr', 'Narasi', '', `Tadi malam, kontrak jual-beli asli Naskah Herbarium Arkana di vitrin galeri mendadak memudar hingga nyaris hilang. Senter UV 365 nm, uji redoks, dan simulasi Sel Volta siap dipakai untuk menguak kebenaran!`],
        ['narr', 'Narasi', '', `Tiga orang tercatat memiliki akses ke gedung: Raden Mahesa (Kurator/Pemilik), Nadia Kusuma (Restorer Naskah), dan Pak Bima (Teknisi Gedung).`],
        ['narr', 'Narasi', '', `Pulihkan tulisan yang hilang, setarakan reaksi redoksnya, kalibrasi Sel Volta, dan pecahkan brankas elektrokimia untuk meringkus pelaku sebenarnya!`]
      ],
      () => {
        addEv('ev2_brief', true);
        ['p_mahesa', 'p_nadia', 'p_bima'].forEach(p => addEv(p, true));
        toast('Mandat Kasus 2 dan profil saksi masuk inventaris');
        renderScene();
        showRoamingPulse(`Kasus 2 Dimulai — Selamat menyelidiki, ${userName}!`);
      }
    );
  }

  window.CASE2 = {
    caseId: 2,
    title: 'Kasus 2: Tinta yang Menghilang',
    subtitle: 'THE CHEMYSTERY · KASUS 2: TINTA YANG MENGHILANG',
    defaultScene: 'gallery',
    defaultNotes: ['redoks_dasar'],
    sceneColors: {
      gallery: ['#191424', '#0e0c18'],
      studio: ['#0f2230', '#0b1826'],
      utility: ['#1b1c1f', '#101216']
    },
    ports: {
      mahesa: '#5b1f2c',
      nadia: '#2a5f66',
      bima: '#3a4c5e',
      sekar: '#7b2231',
      narr: '#2b3a57'
    },
    learned: [
      'Konsep oksidasi, reduksi, oksidator, dan reduktor',
      'Penentuan bilangan oksidasi (biloks) & penyetaraan ClO⁻ + 2I⁻ + H₂O → Cl⁻ + I₂ + 2OH⁻',
      'Empat pola reaksi redoks (kombinasi, penguraian, penggantian tunggal, disproporsionasi)',
      'Uji pembeda oksidator (KI+Amilum) dan reduktor (KMnO₄)',
      'Rangkaian Sel Volta, jembatan garam KNO₃, anoda-katoda, arah elektron, dan E°sel'
    ],
    nextTeaseTitle: 'Petunjuk untuk kasus berikutnya',
    nextTeaseBody:
      'Di balik nota transfer Raden Mahesa terdapat stempel laboratorium gelap berinisial “Merah Vermilion — Sintesis HgS”. Kesetimbangan kimia dan senyawa karbon menanti di Kasus 3.',
    SCENES: SCENES2,
    PEOPLE: PEOPLE2,
    TALK: TALK2,
    ST: ST2,
    LAB: LAB2,
    TESTS: TESTS2,
    LABCARD: LABCARD2,
    NOTES: NOTES2,
    EV: EV2,
    LINKS: LINKS2,
    OBJ: OBJ2,
    ACH: ACH2,
    Q: Q2,
    STRONG: STRONG2,
    ENDINGS: ENDINGS2,
    DEDUCE_HINTS: HINTS_DEDUCE2,
    evInfo: evInfo2,
    decor: decor2,
    person: person2,
    portrait: portrait2,
    act: act2,
    openLab: openLab2,
    openNotebook: openNotebook2,
    intro: intro2
  };
})();
