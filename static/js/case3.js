/* ===================== KASUS 3: MERAH VERMILION (KESETIMBANGAN KIMIA & SENYAWA KARBON) ===================== */
(function() {
  const SCENES3 = {
    atelier_pigmen: {
      name: 'Atelier Pigmen',
      spots: [
        { id: 'canvas_vermilion', label: 'Kanvas Merah Vermilion', x: 286, y: 146, w: 228, h: 158 },
        { id: 'safe3', label: 'Brankas kode Kc', x: 34, y: 176, w: 172, h: 158 },
        { id: 'ester_kettle', label: 'Bejana esterifikasi', x: 638, y: 274, w: 112, h: 118 },
        { id: 'darma', label: 'Pak Darma', x: 548, y: 222, w: 62, h: 118 }
      ]
    },
    lab_organik: {
      name: 'Lab Sintesis & Organik',
      spots: [
        { id: 'karbon_bench', label: 'Meja uji karbon & Kc', x: 234, y: 232, w: 322, h: 120 },
        { id: 'lechatelier_board', label: 'Papan Asas Le Chatelier', x: 36, y: 38, w: 178, h: 168 },
        { id: 'rack_karbon', label: 'Rak pelarut & gugus fungsi', x: 594, y: 78, w: 178, h: 250 },
        { id: 'sinta', label: 'Sinta Dewi', x: 130, y: 224, w: 60, h: 120 }
      ]
    },
    gudang_pigmen: {
      name: 'Gudang Pigmen & Pendingin',
      spots: [
        { id: 'freezer_chamber', label: 'Ruang pendingin & log', x: 56, y: 80, w: 190, h: 168 },
        { id: 'drum_karbon', label: 'Drum pelarut hidrokarbon', x: 520, y: 168, w: 214, h: 180 },
        { id: 'reno', label: 'Reno Pratama', x: 344, y: 224, w: 62, h: 120 }
      ]
    }
  };

  const PEOPLE3 = {
    darma: {
      name: 'Pak Darma',
      role: 'Kepala Atelier Pigmen',
      id: '#0905',
      bio: 'Ahli sintesis pigmen klasik HgS (Vermilion). Menjaga resep rahasia warna merah kuno sekaligus mengawasi pengiriman ke kolektor.'
    },
    sinta: {
      name: 'Sinta Dewi',
      role: 'Asisten Kimia Organik',
      id: '#0912',
      bio: 'Meracik pelarut ester beraroma buah yang aman bagi kanvas tua dan memantau reaksi kesetimbangan di laboratorium.'
    },
    reno: {
      name: 'Reno Pratama',
      role: 'Penjaga Gudang & Kurir',
      id: '#0919',
      bio: 'Mengelola stok drum pelarut alkana pembersih kuas serta mencatat keluar-masuk barang di ruang pendingin pigmen.'
    }
  };

  const TALK3 = {
    darma: {
      topics: [
        {
          id: 't1',
          q: 'Mengapa lapisan merah di kanvas Vermilion berbau pelarut tajam?',
          a: 'Mungkin Sinta keliru mencampur pelarut organiknya kemarin sore! Saya meninggalkan atelier tepat pukul 18.00 dan tidak kembali lagi.',
          st: 'st3_darma_alibi'
        },
        {
          id: 't2',
          q: 'Apakah stok pigmen Merah Vermilion (HgS) asli di gudang masih utuh?',
          a: 'Tentu saja utuh! Semua guci pigmen HgS tersimpan di ruang pendingin dan tidak ada pengiriman keluar minggu ini.',
          st: 'st3_darma_hgs'
        },
        {
          id: 't3',
          q: 'Bagaimana cara membuka brankas resep di sebelah kiri atelier?',
          a: 'Brankas itu memakai sistem kunci kesetimbangan kimia Kc. Hanya kepala atelier yang berhak membukanya.'
        }
      ],
      present: {
        ev3_log: { a: 'Kartu #0905 memang punya saya, mungkin sensor suhunya hanya mencatat pantulan sinyal atau salah kalibrasi!' },
        ev3_ledger: { a: 'Itu... hanya pesanan contoh pigmen untuk pameran luar negeri! Saya berencana menggantinya lagi sebelum museum tahu!' },
        ev3_canvas: { a: 'Lapisan pernis kanvas memang sensitif terhadap perubahan suhu ruang.' },
        ev3_lab_bottle: { a: 'Saya hanya memakai pigmen mineral HgS, saya tidak tahu apa-apa soal hidrokarbon tak jenuh atau uji air bromin.' },
        st3_reno_parcel: { a: 'Reno salah baca label! Itu cuma bahan pengawet kayu bingkai!' }
      }
    },
    sinta: {
      topics: [
        {
          id: 't1',
          q: 'Pelarut karbon apa saja yang Anda gunakan di Lab Sintesis?',
          a: 'Saya hanya memakai pelarut ester (etil asetat, gugus -COO-) dari kesetimbangan asam asetat + etanol. Baunya harum buah, netral, dan tidak memiliki ikatan rangkap C=C.'
        },
        {
          id: 't2',
          q: 'Apakah Anda pernah memakai pelarut alkena (C=C) yang melunturkan air bromin?',
          a: 'Tidak pernah! Pelarut alkena berikatan rangkap terlalu reaktif terhadap pernis kanvas kuno dan mudah merusak pigmen.',
          st: 'st3_sinta_ester'
        },
        {
          id: 't3',
          q: 'Apa yang Anda lihat saat mengecek kanvas sebelum pulang pukul 18.30?',
          a: 'Kanvas Vermilion masih bersih dan utuh. Kerusakan pelarut itu pasti terjadi jauh setelah pukul 18.30.'
        }
      ],
      present: {
        ev3_ester_log: { a: 'Benar, catatan sintesis ester saya lengkap. Untuk menggeser esterifikasi ke kanan, saya menambahkan etanol atau menyerap H₂O.' },
        ev3_lab_ester: { a: 'Lihat hasil lab: larutan ester saya tidak melunturkan warna cokelat air bromin (Br₂), berbeda dari sampel residu kanvas dan botol gelap!' },
        ev3_lab_bottle: { a: 'Jika residu botol gelap melunturkan air bromin (Br₂), berarti zat itu mengandung hidrokarbon tak jenuh (alkena, C=C)!' },
        ev3_canvas: { a: 'Lapisan pelarut itu mengikis pernis karena adanya gugus alkena reaktif dan bekas penggosokan paksa.' }
      }
    },
    reno: {
      topics: [
        {
          id: 't1',
          q: 'Cairan apa yang ada di drum gudang Anda?',
          a: 'Hanya pelarut alkana jenuh (heksana, C₆H₁₄) untuk membersihkan kuas cat minyak. Alkana tidak punya ikatan rangkap sehingga tidak melunturkan air bromin di ruang gelap.'
        },
        {
          id: 't2',
          q: 'Apakah ada kiriman bahan kimia khusus minggu ini?',
          a: 'Kemarin siang ada kurir mengantar jerigen botol gelap berlabel “Sikloheksena (C=C) — Pelarut Industri” langsung ke meja Pak Darma, bukan ke lab Sinta.',
          st: 'st3_reno_parcel'
        },
        {
          id: 't3',
          q: 'Kapan Anda mengunci Gudang Pigmen semalam?',
          a: 'Saya pulang tepat pukul 19.30 setelah mengecek suhu ruang pendingin. Setelah itu hanya kartu kepala atelier yang punya akses malam.'
        }
      ],
      present: {
        ev3_hydro_log: { a: 'Stok pelarut alkana saya di gudang masih penuh dan baunya khas bensin ringan, bukan bau tajam pelarut kanvas.' },
        ev3_lab_alkana: { a: 'Alkana jenuh tidak bereaksi dengan air bromin (warna tetap cokelat), jadi pelarut saya jelas bukan perusak kanvas!' },
        ev3_log: { a: 'Tuh kan! Pukul 22.05 kartu #0905 milik Pak Darma membuka ruang pendingin pigmen! Padahal beliau bilang pulang jam 18.00.' },
        st3_darma_alibi: { a: 'Log ruang pendingin membuktikan ada aktivitas kartu #0905 pukul 22.05 malam.' }
      }
    }
  };

  const ST3 = {
    st3_darma_alibi: {
      title: 'Darma: mengaku pulang 18.00',
      txt: 'Pak Darma bersikeras pulang pukul 18.00 dan tidak pernah kembali ke Atelier Pigmen maupun Gudang.',
      by: 'Pak Darma'
    },
    st3_darma_hgs: {
      title: 'Darma: klaim stok HgS utuh',
      txt: 'Pak Darma mengklaim seluruh guci pigmen Merah Vermilion (HgS) asli di ruang pendingin masih utuh.',
      by: 'Pak Darma'
    },
    st3_sinta_ester: {
      title: 'Sinta: hanya memakai ester (-COO-)',
      txt: 'Sinta hanya meracik pelarut ester jenuh beraroma buah dan tidak pernah menyimpan hidrokarbon alkena.',
      by: 'Sinta Dewi'
    },
    st3_reno_parcel: {
      title: 'Reno: kiriman sikloheksena untuk Darma',
      txt: 'Reno menyaksikan kiriman botol gelap berlabel Sikloheksena (C=C) diantar langsung untuk Pak Darma.',
      by: 'Reno Pratama'
    }
  };

  const LAB3 = {
    s1: {
      name: 'Swab pelarut kanvas Vermilion',
      short: 'Swab kanvas',
      color: '#d98a7c',
      br2: {
        r: 'Warna cokelat Air Bromin (Br₂) langsung LUNTUR menjadi bening!',
        v: 'luntur (positif C=C)',
        eq: 'R−CH=CH−R′ + Br₂ → R−CHBr−CHBr−R′ (reaksi adisi ikatan rangkap alkena)'
      },
      na_lucas: {
        r: 'Tidak ada gelembung gas H₂ dengan logam Na (bukan alkohol)',
        v: 'negatif (-OH)',
        eq: 'Pelarut bukan golongan alkohol (−OH)'
      },
      nahco3: {
        r: 'Tidak terbentuk gelembung gas CO₂',
        v: 'negatif (-COOH)',
        eq: 'Pelarut tidak mengandung gugus asam karboksilat (−COOH)'
      },
      tollens: {
        r: 'Tidak terbentuk cermin perak Ag',
        v: 'negatif (-CHO)',
        eq: 'Bukan senyawa aldehida (−CHO)'
      }
    },
    s2: {
      name: 'Residu botol gelap di bejana',
      short: 'Botol gelap',
      color: '#c9b492',
      br2: {
        r: 'Warna cokelat Air Bromin (Br₂) LUNTUR seketika menjadi bening!',
        v: 'luntur (positif C=C)',
        eq: 'C₆H₁₀ (sikloheksena) + Br₂ → C₆H₁₀Br₂ (adisi ikatan rangkap C=C)'
      },
      na_lucas: {
        r: 'Tidak ada gelembung H₂ (bukan alkohol)',
        v: 'negatif (-OH)',
        eq: 'Tidak terdapat gugus hidroksil (−OH)'
      },
      nahco3: {
        r: 'Tidak ada gelembung CO₂ (bukan asam karboksilat)',
        v: 'negatif (-COOH)',
        eq: 'Tidak bersifat asam karboksilat'
      },
      tollens: {
        r: 'Tidak terbentuk cermin perak (bukan aldehida)',
        v: 'negatif (-CHO)',
        eq: 'Tidak terdapat gugus formil (−CHO)'
      }
    },
    s3: {
      name: 'Pelarut ester standar (Sinta)',
      short: 'Ester Sinta',
      color: '#f2e0a8',
      br2: {
        r: 'Warna cokelat Air Bromin (Br₂) TETAP bertahan (tidak luntur)',
        v: 'tetap cokelat',
        eq: 'Etil asetat (CH₃COOC₂H₅) tidak memiliki ikatan rangkap C=C'
      },
      na_lucas: {
        r: 'Beraroma buah khas ester (−COO−), tidak bereaksi cepat',
        v: 'aroma ester (-COO-)',
        eq: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O'
      },
      nahco3: {
        r: 'Netral, tidak membentuk gas CO₂',
        v: 'negatif (-COOH)',
        eq: 'Gugus −COOH telah teresterifikasi menjadi −COO−'
      },
      tollens: {
        r: 'Tidak terbentuk cermin perak',
        v: 'negatif (-CHO)',
        eq: 'Ester tidak mereduksi ion Ag⁺'
      }
    },
    s4: {
      name: 'Pelarut alkana pembersih (Reno)',
      short: 'Alkana Reno',
      color: '#c6dae6',
      br2: {
        r: 'Warna cokelat Air Bromin (Br₂) TETAP cokelat di tempat gelap',
        v: 'tetap cokelat',
        eq: 'Alkana jenuh (C₆H₁₄) hanya punya ikatan tunggal C−C, tidak mengadisi Br₂'
      },
      na_lucas: {
        r: 'Tidak bereaksi (hidrokarbon jenuh non-polar)',
        v: 'negatif (-OH)',
        eq: 'Tidak terdapat gugus fungsi oksigen'
      },
      nahco3: {
        r: 'Tidak ada gelembung CO₂',
        v: 'negatif (-COOH)',
        eq: 'Hidrokarbon jenuh bersifat netral'
      },
      tollens: {
        r: 'Tidak ada reaksi cermin perak',
        v: 'negatif (-CHO)',
        eq: 'Tidak mengandung gugus aldehida'
      }
    }
  };

  const TESTS3 = [
    ['br2', 'Air Bromin (Br₂)'],
    ['na_lucas', 'Uji Na / Ester'],
    ['nahco3', 'Uji NaHCO₃'],
    ['tollens', 'Uji Tollens']
  ];

  const LABCARD3 = {
    s1: 'ev3_lab_canvas',
    s2: 'ev3_lab_bottle',
    s3: 'ev3_lab_ester',
    s4: 'ev3_lab_alkana'
  };

  const NOTES3 = {
    kesetimbangan_dasar: {
      t: 'Kesetimbangan Dinamis, Kc, Kp & Derajat Disosiasi',
      p: 'Kesetimbangan tercapai saat laju maju = laju balik (konsentrasi tetap). Rumus Kc = [Produk]^koef / [Reaktan]^koef (tanpa zat padat (s) & cair murni (l)). Kp = Kc(RT)^Δn. Derajat disosiasi α = mol bereaksi / mol mula-mula.'
    },
    le_chatelier: {
      t: 'Asas Le Chatelier & Pergeseran Sistem',
      p: 'Jika sistem setimbang diganggu: (1) Tambah reaktan → geser kanan; (2) Tekanan naik → geser ke mol gas lebih sedikit; (3) Suhu naik pada reaksi eksoterm → geser kiri; (4) Katalis tidak menggeser kesetimbangan (hanya mempercepat).'
    },
    senyawa_karbon: {
      t: 'Hidrokarbon (Alkana vs Alkena) & Gugus Fungsi',
      p: 'Alkena (C=C) tak jenuh melunturkan warna cokelat Air Bromin (Br₂) melalui reaksi adisi, sedangkan Alkana (C−C) jenuh tidak. Gugus fungsi: Alkohol (−OH), Aldehida (−CHO), Asam Karboksilat (−COOH), Ester (−COO−).'
    },
    esterifikasi: {
      t: 'Kesetimbangan Esterifikasi',
      p: 'Asam Karboksilat + Alkohol ⇌ Ester + Air. Penambahan reaktan berlebih atau penyerapan H₂O menggeser reaksi ke kanan untuk memperbanyak produk ester beraroma buah.'
    }
  };

  const EV3 = {
    ev3_brief: {
      t: 'bukti',
      title: 'Mandat Kasus 3: Merah Vermilion',
      sub: 'Dokumen',
      front:
        '<h4>MANDAT PENYELIDIKAN KASUS 3</h4><p class="mono">DARI: Direktorat Warisan Budaya<br>LOKASI: Atelier Pigmen Vermilion</p><p>Menindaklanjuti stempel “Merah Vermilion — Sintesis HgS”, periksa kanvas utama yang tercemar pelarut tajam dan verifikasi keaslian stok pigmen HgS di ruang pendingin.</p><span class="stamp">PRIORITAS</span>',
      back:
        '<p class="mono">Fokus Materi: Kesetimbangan Kimia (Kc, Kp, α, Asas Le Chatelier) dan Senyawa Karbon (Alkana vs Alkena, Gugus Fungsi, Esterifikasi).</p>'
    },
    ev3_canvas: {
      t: 'bukti',
      title: 'Kanvas Merah Vermilion',
      sub: 'Barang bukti',
      front:
        '<h4>Kanvas Utama (Koleksi Museum)</h4><p>Permukaan pernis merah tua tampak terkelupas akibat pelarut organik berbau tajam. Uji spektrum UV menyingkap jejak serbuk tiruan di tepi bingkai.</p>',
      back:
        '<p class="mono">Jejak pelarut melunturkan air bromin (indikasi ikatan rangkap C=C) dan pigmen permukaan bukan HgS murni.</p>'
    },
    ev3_bottle: {
      t: 'bukti',
      title: 'Botol Gelap Dekat Bejana',
      sub: 'Barang bukti',
      front:
        '<h4>Botol Kaca Gelap 200 mL</h4><p>Ditemukan tersembunyi di dekat bejana esterifikasi. Berisi sisa cairan pelarut tak berwarna dengan aroma hidrokarbon menyengat.</p>',
      back:
        '<p class="mono">Residu cairan S2 siap diuji di meja laboratorium organik dengan Air Bromin (Br₂).</p>'
    },
    ev3_log: {
      t: 'bukti',
      title: 'Log Suhu & Akses Gudang',
      sub: 'Dokumen',
      front:
        '<h4>Log Digital Ruang Pendingin</h4><table><tr><th>Jam</th><th>Kartu</th><th>Aktivitas</th></tr><tr><td>18.00</td><td>#0905</td><td>Keluar Atelier</td></tr><tr><td>19.30</td><td>#0919</td><td>Kunci Gudang</td></tr><tr><td>22.05</td><td>#0905</td><td>Buka Pendingin HgS</td></tr></table>',
      back:
        '<p class="mono">Kartu #0905 milik Pak Darma membuka ruang pendingin pigmen pukul 22.05 malam.</p>'
    },
    ev3_ester_log: {
      t: 'bukti',
      title: 'Log Sintesis Ester Sinta',
      sub: 'Dokumen',
      front:
        '<h4>Catatan Lab Organik</h4><p>Semua pelarut di rak lab Sinta berjenis <b>Etil Asetat (Ester, −COO−)</b> dari reaksi kesetimbangan esterifikasi. Stok utuh 100%.</p>',
      back:
        '<p class="mono">Tidak ada penggunaan hidrokarbon alkena di laboratorium Sinta.</p>'
    },
    ev3_hydro_log: {
      t: 'bukti',
      title: 'Stok Pelarut Alkana Reno',
      sub: 'Dokumen',
      front:
        '<h4>Inventaris Gudang</h4><p>Drum pelarut pembersih berisi <b>Heksana (Alkana jenuh, C₆H₁₄)</b>. Segel dan volume sesuai catatan gudang pukul 19.30.</p>',
      back:
        '<p class="mono">Alkana jenuh tidak melunturkan Air Bromin (Br₂).</p>'
    },
    ev3_ledger: {
      t: 'bukti',
      title: 'Buku Besar Pengiriman HgS',
      sub: 'Dokumen Rahasia',
      front:
        '<h4>BRANKAS ATELIER — ARSIP RAHASIA</h4><p>1) <b>Nota Penjualan Pasar Gelap:</b> 4 guci pigmen <i>Merah Vermilion (HgS) Asli</i> dijual Pak Darma senilai Rp 240 juta.</p><p>2) <b>Faktur Pembelian:</b> 1 jerigen <i>Sikloheksena (C₆H₁₀, Alkena C=C)</i> atas nama <b>Pak Darma</b> untuk mengikis segel uji kanvas.</p>',
      back:
        '<p class="mono">Motif dan sumber pelarut alkena terkonfirmasi mengarah langsung kepada Pak Darma.</p>'
    }
  };

  function evInfo3(id) {
    if (EV3[id]) return EV3[id];
    if (ST3[id]) {
      return {
        t: 'saksi',
        title: ST3[id].title,
        sub: 'Kesaksian',
        front: `<h4>Kesaksian: ${ST3[id].by}</h4><p>${ST3[id].txt}</p>`,
        back: `<p class="mono">Kesaksian Kasus 3 — perlu diuji silang dengan data lab dan log gudang.</p>`
      };
    }
    if (id.startsWith('p_')) {
      const p = PEOPLE3[id.slice(2)];
      return p
        ? {
            t: 'orang',
            title: p.name,
            sub: p.role,
            front: `<h4>${p.name}</h4><p class="mono">${p.role} · ID akses ${p.id}</p><p>${p.bio}</p>`,
            back: `<p class="mono">ID kartu akses: ${p.id}</p>`
          }
        : { t: 'orang', title: id, sub: '', front: '', back: '' };
    }
    const sid = Object.keys(LABCARD3).find(k => LABCARD3[k] === id);
    if (sid) {
      const L = LAB3[sid];
      const R = (window.G && G.lab && G.lab[sid]) || {};
      const rows = TESTS3.map(([k, n]) => (R[k] ? `<tr><td>${n}</td><td>${LAB3[sid][k].v}</td></tr>` : '')).join('');
      return {
        t: 'lab',
        title: 'Hasil: ' + L.short,
        sub: 'Hasil lab',
        front: `<h4>Hasil Uji Karbon: ${L.name}</h4><table>${rows || '<tr><td>Belum diuji</td></tr>'}</table>`,
        back: `<p class="mono">Diuji dengan Air Bromin (Br₂) & pereaksi gugus fungsi di Lab Sintesis & Organik.</p>`
      };
    }
    return { t: 'bukti', title: id, sub: '', front: '', back: '' };
  }

  const LINKS3 = [
    [['ev3_lab_canvas', 'ev3_lab_bottle'], 'Swab kanvas dan residu botol gelap sama-sama melunturkan Air Bromin (Br₂), membuktikan pelarut mengandung ikatan rangkap C=C (alkena).', 12],
    [['ev3_lab_bottle', 'ev3_lab_ester'], 'Botol gelap melunturkan Br₂ (alkena), sedangkan ester Sinta mempertahankan warna cokelat Br₂. Pelarut perusak bukan milik Sinta.', 12],
    [['ev3_lab_bottle', 'ev3_lab_alkana'], 'Alkana jenuh milik Reno tidak mengadisi Br₂ (tetap cokelat), berbeda dengan residu botol gelap yang melunturkan Br₂ seketika.', 12],
    [['ev3_ledger', 'ev3_lab_bottle'], 'Faktur brankas membuktikan Pak Darma memesan Sikloheksena (alkena C=C) — cocok sempurna dengan hasil uji Br₂ pada botol gelap.', 15],
    [['ev3_log', 'p_darma'], 'Kartu #0905 milik Pak Darma membuka ruang pendingin pigmen pukul 22.05, mematahkan alibinya yang mengaku pulang pukul 18.00.', 12],
    [['st3_darma_alibi', 'ev3_log'], 'Pengakuan Pak Darma pulang pukul 18.00 bertentangan langsung dengan rekaman kartu akses #0905 pukul 22.05.', 12],
    [['st3_reno_parcel', 'ev3_ledger'], 'Kesaksian Reno tentang kiriman jerigen Sikloheksena untuk Pak Darma diperkuat oleh faktur resmi di brankas atelier.', 12],
    [['ev3_canvas', 'ev3_ledger'], 'Penjualan ilegal 4 guci pigmen HgS asli menjelaskan mengapa Pak Darma mengganti pigmen pada kanvas utama dan merusak segelnya dengan pelarut alkena.', 15],
    [['ev3_ester_log', 'p_sinta'], 'Catatan sintesis ester Sinta lengkap dan tidak pernah melibatkan pelarut hidrokarbon alkena.', 10],
    [['ev3_hydro_log', 'p_reno'], 'Reno mengunci gudang pukul 19.30 dengan stok alkana jenuh yang masih penuh.', 10]
  ];

  const OBJ3 = [
    {
      id: 'o1',
      t: 'Periksa Kanvas Merah Vermilion & ambil swab pelarut (S1)',
      done: () => G.samples.includes('s1'),
      h: ['Periksa Kanvas Merah Vermilion di Atelier Pigmen.', 'Gunakan Senter Spektrum UV & Pelarut Pengungkap pada kanvas.', 'Klik tombol “Ambil Swab Pelarut Kanvas (S1)”.']
    },
    {
      id: 'o2',
      t: 'Periksa Bejana Esterifikasi & ambil residu botol gelap (S2)',
      done: () => G.samples.includes('s2'),
      h: ['Cek bejana reaksi di sebelah kanan Atelier Pigmen.', 'Amati kesetimbangan esterifikasi lalu ambil sampel S2.']
    },
    {
      id: 'o3',
      t: 'Wawancarai Pak Darma, Sinta Dewi, dan Reno Pratama',
      done: () => ['darma', 'sinta', 'reno'].every(k => Object.keys(G.topics).some(x => x.startsWith(k + ':'))),
      h: ['Pak Darma di Atelier, Sinta di Lab Organik, Reno di Gudang Pigmen.', 'Ajukan semua topik wawancara kepada ketiganya.']
    },
    {
      id: 'o4',
      t: 'Kumpulkan pembanding Ester Sinta (S3) & Alkana Reno (S4)',
      done: () => G.samples.includes('s3') && G.samples.includes('s4'),
      h: ['Buka Rak pelarut & gugus fungsi di Lab Organik untuk S3.', 'Buka Drum pelarut hidrokarbon di Gudang Pigmen untuk S4.']
    },
    {
      id: 'o5',
      t: 'Uji sampel di Meja Uji Karbon & Kc (gunakan Air Bromin Br₂)',
      done: () => Object.keys(G.lab).length >= 3,
      h: ['Buka Meja Uji Karbon & Kc di Lab Sintesis & Organik.', 'Uji minimal 3 sampel dengan Air Bromin (Br₂) dan pereaksi lain.']
    },
    {
      id: 'o6',
      t: 'Selesaikan Simulasi Asas Le Chatelier & Hitungan Kc / α',
      done: () => G.ion && !!(G.calc && G.calc.eq),
      h: ['Uji 4 gangguan di Papan Asas Le Chatelier atau tombol Simulasi di Lab.', 'Buka “📐 Hitung Kc, Kp & α” di meja lab dan selesaikan kedua tahapnya.']
    },
    {
      id: 'o7',
      t: 'Periksa Ruang Pendingin & tandai anomali log akses (#0905)',
      done: () => !!G.c3_logFlagged,
      h: ['Pergi ke Gudang Pigmen & Pendingin.', 'Buka Ruang pendingin & log lalu klik baris anomali pukul 22.05 (#0905).']
    },
    {
      id: 'o8',
      t: 'Buka Brankas Kode Kc di Atelier Pigmen',
      done: () => G.lock,
      h: ['Periksa Brankas kode Kc di sebelah kiri Atelier Pigmen.', 'Tahap 1: Tekanan naik pada N₂ + 3H₂ ⇌ 2NH₃ geser ke kanan; katalis tidak menggeser.', 'Tahap 2: Hitung Kc = 0,8² / (0,2×0,2) = 16 → putar dial 0 · 1 · 6.']
    },
    {
      id: 'o9',
      t: 'Hubungkan minimal 6 teori bukti di Papan Bukti',
      done: () => G.links.length >= 6,
      h: ['Buka Papan Bukti di bilah atas.', 'Hubungkan 2 kartu yang saling menguatkan atau mematahkan alibi hingga 6 tautan.']
    },
    {
      id: 'o10',
      t: 'Ajukan Deduksi Akhir Kasus 3',
      done: () => G.done,
      h: ['Setelah bukti lengkap, buka Deduksi.', 'Pilih pelarut alkena (C=C), uji Br₂, pelaku Pak Darma, motif penjualan HgS, dan 3 bukti terkuat.']
    }
  ];

  const ACH3 = [
    ['a1', 'Tiga Kesaksian', 'Wawancarai Pak Darma, Sinta, dan Reno.', () => OBJ3[2].done()],
    ['a2', 'Detektif Spektrum', 'Ungkap lapisan tersembunyi di Kanvas Merah Vermilion.', () => !!G.c3_canvasRevealed],
    ['a3', 'Master Le Chatelier', 'Selesaikan tantangan pergeseran kesetimbangan di Papan Le Chatelier.', () => !!G.c3_leChatelierDone],
    ['a4', 'Ahli Gugus Fungsi', 'Cocokkan 4 golongan senyawa karbon di Rak Pelarut.', () => !!G.c3_carbonSorted],
    ['a5', 'Analis Kc & α', 'Tuntaskan tantangan hitungan Kc, Kp, dan derajat disosiasi.', () => !!(G.calc && G.calc.eq)],
    ['a6', 'Pembuka Brankas Kc', 'Pecahkan kode kesetimbangan brankas Atelier Pigmen.', () => G.lock],
    ['a7', 'Kolektor Vermilion', 'Kumpulkan seluruh dokumen dan bukti fisik Kasus 3.', () => Object.keys(EV3).every(k => G.inv.includes(k))],
    ['a8', 'Tanpa Petunjuk', 'Selesaikan Kasus 3 tanpa membuka petunjuk.', () => G.done && G.hints === 0],
    ['a9', 'Grandmaster Kesetimbangan', 'Tuntaskan Deduksi Akhir Kasus 3 dengan sempurna.', () => G.ending === 'sempurna']
  ];

  const Q3 = [
    [
      'q1',
      'Golongan senyawa karbon apa yang merusak lapisan pernis Kanvas Merah Vermilion?',
      ['Ester jenuh (−COO−) dari ruang lab', 'Alkana jenuh (C₆H₁₄) pembersih kuas', 'Alkena tak jenuh (Sikloheksena, ikatan rangkap C=C)', 'Asam karboksilat encer (−COOH)'],
      2
    ],
    [
      'q2',
      'Bagaimana hasil uji laboratorium yang membuktikan jenis senyawa karbon tersebut?',
      ['Melunturkan warna cokelat Air Bromin (Br₂) melalui reaksi adisi pada ikatan rangkap C=C', 'Menghasilkan cermin perak pada reagen Tollens', 'Membentuk gelembung CO₂ saat ditetesi NaHCO₃', 'Mempertahankan warna cokelat Air Bromin tetap utuh'],
      0
    ],
    ['q3', 'Siapa pelaku penukaran pigmen HgS dan perusakan kanvas di Atelier Pigmen?', ['Pak Darma', 'Sinta Dewi', 'Reno Pratama'], 0],
    [
      'q4',
      'Apa motif utama pelaku melakukan tindakan tersebut?',
      ['Salah mencampur pelarut saat membersihkan kuas lukis', 'Menjual pigmen Merah Vermilion (HgS) asli ke pasar gelap dan menyamarkan bukti sebelum inspeksi museum', 'Menguji kecepatan reaksi esterifikasi pada kanvas tua', 'Membalas dendam kepada asisten laboratorium'],
      1
    ]
  ];

  const STRONG3 = ['ev3_lab_bottle', 'ev3_ledger', 'ev3_log', 'ev3_canvas', 'ev3_lab_canvas'];

  const ENDINGS3 = {
    sempurna: [
      'Kasus 3 Tuntas dengan Sempurna',
      'Di hadapan tim warisan budaya, Pak Darma tidak dapat lagi mengelak. Swab kanvas, residu botol gelap yang melunturkan Air Bromin (C=C), faktur pembelian Sikloheksena serta catatan penjualan ilegal 4 guci HgS dari brankas kode Kc, dan anomali log ruang pendingin #0905 pukul 22.05 membuktikan keterlibatannya tanpa celah. Sinta dan Reno dibebaskan sepenuhnya.'
    ],
    tuntas: [
      'Kasus 3 Tuntas',
      'Pak Darma mengakui perbuatannya setelah bukti uji senyawa karbon, log ruang pendingin, dan catatan brankas memojokkannya. Sebagian mata rantai kimia masih bisa dipertajam, namun pigmen HgS asli berhasil dilacak dan diamankan.'
    ],
    sebagian: [
      'Tuntas, dengan Catatan',
      'Tersangka yang kamu tunjuk benar, namun bukti reaksi adisi alkena atau keterkaitan log & brankas belum terangkai penuh. Kebenaran terungkap sebagian, tetapi analisis kesetimbangan & karbon perlu dirapikan lagi.'
    ],
    salah: [
      'Salah Tuduh',
      'Tuduhanmu tidak didukung oleh hasil uji Air Bromin (Br₂) dan log akses #0905. Periksa kembali perbedaan Alkana, Ester, dan Alkena serta buku besar brankas Atelier Pigmen.'
    ]
  };

  const HINTS_DEDUCE3 = [
    'Zat: Swab kanvas & botol gelap melunturkan Air Bromin (Br₂) → Alkena tak jenuh (C=C).',
    'Mekanisme: Ikatan rangkap C=C mengadisi Br₂ sehingga warna cokelat air bromin berubah bening.',
    'Pelaku: Periksa kartu akses #0905 pada pukul 22.05 dan faktur Sikloheksena di brankas.',
    'Motif: Buku besar di brankas mencatat penjualan 4 guci pigmen HgS asli ke pasar gelap.',
    'Bukti: Pilih 3 bukti paling langsung (uji Br₂ botol gelap, buku besar brankas, dan log #0905).'
  ];

  /* ---------- SVG CHARACTERS & PORTRAITS ---------- */
  function person3(x, y, charKey) {
    const k = (charKey || '').toLowerCase();
    if (k === 'darma') {
      return `<g class="person-g" transform="translate(${x},${y})">
        <ellipse cx="0" cy="5" rx="28" ry="7" fill="#000" opacity=".46"/>
        <rect x="-13" y="-36" width="11" height="38" rx="2" fill="#1c191d"/>
        <rect x="2" y="-36" width="11" height="38" rx="2" fill="#1c191d"/>
        <ellipse cx="-7.5" cy="3" rx="7" ry="3" fill="#0d0c0f"/>
        <ellipse cx="7.5" cy="3" rx="7" ry="3" fill="#0d0c0f"/>
        <path d="M-21 -34 L-18 -72 Q0 -80 18 -72 L21 -34 Q0 -30 -21 -34Z" fill="#68222d" stroke="#3f1219" stroke-width=".9"/>
        <path d="M-8 -72 L0 -50 L8 -72Z" fill="#f3ebd8"/>
        <polygon points="-5,-68 5,-64 5,-72 -5,-68" fill="#c4a25f"/>
        <polygon points="5,-68 -5,-64 -5,-72 5,-68" fill="#c4a25f"/>
        <rect x="7" y="-58" width="8" height="10" rx="1.5" fill="#fff" stroke="#c4a25f" stroke-width=".6"/>
        <circle cx="11" cy="-54" r="2" fill="#d9534f"/>
        <rect x="-4" y="-79" width="8" height="8" fill="#c9a98a"/>
        <circle cx="0" cy="-87" r="13.5" fill="#c9a98a"/>
        <path d="M-13.5 -88 Q-6 -104 0 -101 Q8 -104 13.5 -88 Q7 -95 0 -95 Q-7 -95 -13.5 -88Z" fill="#2e292b"/>
        <circle cx="-4.8" cy="-87" r="4" fill="none" stroke="#cfd8e3" stroke-width="1"/>
        <circle cx="4.8" cy="-87" r="4" fill="none" stroke="#cfd8e3" stroke-width="1"/>
        <line x1="-0.8" y1="-87" x2="0.8" y2="-87" stroke="#cfd8e3" stroke-width="1"/>
        <circle cx="-4.8" cy="-87" r="1.2" fill="#1d1816"/>
        <circle cx="4.8" cy="-87" r="1.2" fill="#1d1816"/>
        <path d="M-4 -80.5 Q0 -79 4 -80.5" fill="none" stroke="#5c4033" stroke-width="1.4" stroke-linecap="round"/>
        <text x="0" y="22" font-size="7.5" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle" font-weight="600">PAK DARMA</text>
      </g>`;
    }
    if (k === 'sinta') {
      return `<g class="person-g" transform="translate(${x},${y})">
        <ellipse cx="0" cy="5" rx="26" ry="7" fill="#000" opacity=".44"/>
        <path d="M-13 2 L-11 -38 L11 -38 L13 2Z" fill="#223042"/>
        <path d="M-19 0 L-16 -70 Q0 -76 16 -70 L19 0 L10 0 L7 -38 L-7 -38 L-10 0Z" fill="#eef4f8" stroke="#96afc4" stroke-width=".9"/>
        <path d="M-6 -70 L0 -50 L6 -70Z" fill="#2f6c75"/>
        <rect x="-13" y="-50" width="8" height="10" rx="1.2" fill="#d9e5ef"/>
        <rect x="6" y="-48" width="8" height="10" rx="1.5" fill="#fff" stroke="#52b8ac" stroke-width=".6"/>
        <rect x="-4" y="-76" width="8" height="7" fill="#d4b393"/>
        <path d="M-14 -82 Q-14 -102 0 -102 Q14 -102 14 -82 Q13 -64 16 -60 L-16 -60 Q-13 -64 -14 -82Z" fill="#2b1e1a"/>
        <circle cx="0" cy="-84" r="12" fill="#d4b393"/>
        <rect x="-10" y="-88" width="20" height="6.5" rx="2" fill="#88d8e8" fill-opacity=".2" stroke="#52b8ac" stroke-width=".9"/>
        <circle cx="-4.2" cy="-84.5" r="1.2" fill="#1e1612"/>
        <circle cx="4.2" cy="-84.5" r="1.2" fill="#1e1612"/>
        <path d="M-3 -78.5 Q0 -76.5 3 -78.5" fill="none" stroke="#8c5b4a" stroke-width="1" stroke-linecap="round"/>
        <text x="0" y="22" font-size="7.5" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle" font-weight="600">SINTA</text>
      </g>`;
    }
    return `<g class="person-g" transform="translate(${x},${y})">
      <ellipse cx="0" cy="5" rx="26" ry="7" fill="#000" opacity=".45"/>
      <rect x="-14" y="-38" width="11" height="40" rx="3" fill="#232b36"/>
      <rect x="3" y="-38" width="11" height="40" rx="3" fill="#232b36"/>
      <ellipse cx="-8.5" cy="4" rx="7" ry="3" fill="#14161a"/>
      <ellipse cx="8.5" cy="4" rx="7" ry="3" fill="#14161a"/>
      <path d="M-20 -38 L-17 -72 Q0 -78 17 -72 L20 -38Z" fill="#32465a"/>
      <path d="M-14 -72 L-16 -38 H16 L14 -72 H6 V-52 H-6 V-72Z" fill="#c96b2c"/>
      <rect x="-15" y="-48" width="30" height="3.5" fill="#f0e6ce" opacity=".8"/>
      <rect x="-4" y="-78" width="8" height="8" fill="#bc9673"/>
      <circle cx="0" cy="-86" r="13" fill="#bc9673"/>
      <path d="M-13 -90 Q0 -104 13 -90Z" fill="#293545" stroke="#18202c"/>
      <rect x="-14" y="-91" width="30" height="3.5" rx="1.5" fill="#d8b268"/>
      <circle cx="-4.2" cy="-84.5" r="1.2" fill="#222"/>
      <circle cx="4.2" cy="-84.5" r="1.2" fill="#222"/>
      <path d="M-3.5 -80 Q0 -78.5 3.5 -80" fill="none" stroke="#423228" stroke-width="1.2" stroke-linecap="round"/>
      <text x="0" y="22" font-size="7.5" font-family="JetBrains Mono" fill="#9fb2c9" text-anchor="middle" font-weight="600">RENO</text>
    </g>`;
  }

  function portrait3(who, c, label, mood = 'neutral') {
    const k = (who || '').toLowerCase();
    const shocked = mood === 'shocked';
    if (k === 'darma') {
      return `<svg viewBox="0 0 96 112" width="80" height="96" aria-hidden="true" class="vn-portrait-svg">
        <defs><linearGradient id="p3d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c151d"/><stop offset="1" stop-color="#140a0e"/></linearGradient></defs>
        <rect width="96" height="112" fill="url(#p3d)"/>
        <path d="M8 112 Q12 66 48 64 Q84 66 88 112Z" fill="#68222d"/>
        <path d="M36 65 L48 92 L60 65Z" fill="#f3ebd8"/>
        <polygon points="40,70 48,74 40,78" fill="#c4a25f"/>
        <polygon points="56,70 48,74 56,78" fill="#c4a25f"/>
        <rect x="42" y="54" width="12" height="12" fill="#c9a98a"/>
        <circle cx="48" cy="40" r="19" fill="#c9a98a"/>
        <path d="M29 36 Q38 14 48 16 Q59 14 67 36 Q59 23 48 24 Q37 23 29 36Z" fill="#2e292b"/>
        <circle cx="40" cy="40" r="6.5" fill="#b4e0f0" fill-opacity=".12" stroke="#cfd8e3" stroke-width="1.3"/>
        <circle cx="56" cy="40" r="6.5" fill="#b4e0f0" fill-opacity=".12" stroke="#cfd8e3" stroke-width="1.3"/>
        <line x1="46.5" y1="40" x2="49.5" y2="40" stroke="#cfd8e3" stroke-width="1.3"/>
        <circle cx="40" cy="40" r="${shocked ? '3.1' : '2'}" fill="#1e1816"/>
        <circle cx="56" cy="40" r="${shocked ? '3.1' : '2'}" fill="#1e1816"/>
        ${shocked
          ? `<ellipse cx="48" cy="51" rx="4" ry="2.8" fill="#5e322b"/><path d="M70 28 Q74 35 70 39 Q66 35 70 28Z" fill="#70d6e0"/>`
          : `<path d="M42 50 Q48 52 54 50" fill="none" stroke="#6c4938" stroke-width="1.8" stroke-linecap="round"/>`}
        <rect x="8" y="96" width="80" height="13" rx="3" fill="#0d080c" opacity=".84"/>
        <text x="48" y="106" text-anchor="middle" font-size="8" fill="#d8b268" font-family="JetBrains Mono" font-weight="700">DARMA · #0905</text>
      </svg>`;
    }
    if (k === 'sinta') {
      return `<svg viewBox="0 0 96 112" width="80" height="96" aria-hidden="true" class="vn-portrait-svg">
        <defs><linearGradient id="p3s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#122834"/><stop offset="1" stop-color="#09151d"/></linearGradient></defs>
        <rect width="96" height="112" fill="url(#p3s)"/>
        <path d="M26 40 Q25 14 48 14 Q71 14 70 40 Q73 66 75 76 L21 76 Q23 66 26 40Z" fill="#2b1e1a"/>
        <path d="M10 112 Q14 66 48 64 Q82 66 86 112Z" fill="#eef4f8"/>
        <path d="M36 65 L48 92 L60 65Z" fill="#2f6c75"/>
        <rect x="42" y="54" width="12" height="12" fill="#d4b393"/>
        <circle cx="48" cy="40" r="18" fill="#d4b393"/>
        <path d="M30 37 Q42 16 66 37 Q56 26 48 26 Q40 26 30 37Z" fill="#2b1e1a"/>
        <rect x="31" y="34" width="34" height="11" rx="3" fill="#88d8e8" fill-opacity=".18" stroke="#52b8ac" stroke-width="1.2"/>
        <circle cx="41" cy="40" r="${shocked ? '3' : '2'}" fill="#1e1612"/>
        <circle cx="55" cy="40" r="${shocked ? '3' : '2'}" fill="#1e1612"/>
        ${shocked
          ? `<ellipse cx="48" cy="50" rx="3.4" ry="2.4" fill="#703b32"/><path d="M70 28 Q74 35 70 39 Q66 35 70 28Z" fill="#70d6e0"/>`
          : `<path d="M43 49 Q48 53 53 49" fill="none" stroke="#8b5948" stroke-width="1.5" stroke-linecap="round"/>`}
        <rect x="8" y="96" width="80" height="13" rx="3" fill="#09131a" opacity=".84"/>
        <text x="48" y="106" text-anchor="middle" font-size="8" fill="#52b8ac" font-family="JetBrains Mono" font-weight="700">SINTA · #0912</text>
      </svg>`;
    }
    if (k === 'reno') {
      return `<svg viewBox="0 0 96 112" width="80" height="96" aria-hidden="true" class="vn-portrait-svg">
        <defs><linearGradient id="p3r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2430"/><stop offset="1" stop-color="#0d121a"/></linearGradient></defs>
        <rect width="96" height="112" fill="url(#p3r)"/>
        <path d="M8 112 Q12 66 48 64 Q84 66 88 112Z" fill="#32465a"/>
        <path d="M22 112 L25 68 H38 V96 H58 V68 H71 L74 112Z" fill="#c96b2c"/>
        <rect x="42" y="54" width="12" height="12" fill="#bc9673"/>
        <circle cx="48" cy="41" r="18.5" fill="#bc9673"/>
        <path d="M28 32 Q48 10 68 32Z" fill="#293545" stroke="#18202c" stroke-width="1.2"/>
        <rect x="25" y="30" width="48" height="5" rx="2" fill="#d8b268"/>
        <circle cx="41" cy="42" r="${shocked ? '3' : '2'}" fill="#221e1a"/>
        <circle cx="55" cy="42" r="${shocked ? '3' : '2'}" fill="#221e1a"/>
        ${shocked
          ? `<ellipse cx="48" cy="51" rx="3.4" ry="2.4" fill="#5e322b"/><path d="M70 28 Q74 35 70 39 Q66 35 70 28Z" fill="#70d6e0"/>`
          : `<path d="M43 50 Q48 52.5 53 50" fill="none" stroke="#7c5642" stroke-width="1.4" stroke-linecap="round"/>`}
        <rect x="8" y="96" width="80" height="13" rx="3" fill="#0b1018" opacity=".84"/>
        <text x="48" y="106" text-anchor="middle" font-size="8" fill="#9fb2c9" font-family="JetBrains Mono" font-weight="700">RENO · #0919</text>
      </svg>`;
    }
    return null;
  }

  /* ---------- SVG SCENES FOR CASE 3 (FULL -180..980 PANORAMA) ---------- */
  function decor3(name) {
    const safeUnlocked = !!(window.G && G.lock);
    const canvasRevealed = !!(window.G && G.c3_canvasRevealed);
    const logFlagged = !!(window.G && G.c3_logFlagged);

    if (name === 'atelier_pigmen') {
      return `
        <rect x="-350" y="218" width="1800" height="6" fill="#2a161d" stroke="#4d2633" stroke-width="0.8"/>
        <rect x="-350" y="224" width="1800" height="70" fill="#180d12"/>
        <rect x="-180" y="0" width="16" height="294" fill="#1a1118" stroke="#36222c"/>
        <rect x="0" y="0" width="14" height="294" fill="#1f141c" stroke="#3e2734"/>
        <rect x="772" y="0" width="14" height="294" fill="#1f141c" stroke="#3e2734"/>
        <rect x="970" y="0" width="16" height="294" fill="#1a1118" stroke="#36222c"/>

        <!-- FAR-LEFT WING (-160..-10) -->
        <g id="c3-atelier-left">
          <rect x="-152" y="34" width="136" height="82" rx="4" fill="#1e1218" stroke="#c4a25f" stroke-width="1.2"/>
          <text x="-84" y="64" font-size="10" font-family="Outfit" font-weight="700" fill="#e67a73" text-anchor="middle" letter-spacing=".12em">MERAH</text>
          <text x="-84" y="81" font-size="9.5" font-family="Outfit" font-weight="700" fill="#d8b268" text-anchor="middle" letter-spacing=".14em">VERMILION</text>
          <text x="-84" y="98" font-size="6.5" font-family="JetBrains Mono" fill="#9fb2c9" text-anchor="middle">SINTESIS HgS</text>
          <rect x="-126" y="180" width="84" height="114" rx="3" fill="#21161c" stroke="#4d323b"/>
          <circle cx="-84" cy="216" r="14" fill="#a83232" stroke="#d8b268"/>
          <text x="-84" y="220" font-size="7" font-family="JetBrains Mono" fill="#fff" text-anchor="middle">HgS</text>
        </g>

        <!-- Brankas Kode Kc (x 34..206, y 176..334) -->
        <g id="c3-safe">
          <rect x="34" y="176" width="172" height="158" rx="6" fill="#19212c" stroke="#3d4f68" stroke-width="2"/>
          <rect x="46" y="188" width="148" height="134" rx="4" fill="#111722" stroke="${safeUnlocked ? '#5ec790' : '#c4a25f'}" stroke-width="1.5"/>
          <rect x="64" y="206" width="112" height="24" rx="3" fill="#090f18" stroke="#2c3e55"/>
          <text x="120" y="222" font-size="8.5" font-family="JetBrains Mono" fill="${safeUnlocked ? '#5ec790' : '#e67a73'}" text-anchor="middle" font-weight="700">${safeUnlocked ? 'Kc = 016 OPEN ✔' : 'KODE Kc TERKUNCI'}</text>
          <circle cx="120" cy="268" r="24" fill="#1c2736" stroke="#c4a25f" stroke-width="2"/>
          <circle cx="120" cy="268" r="10" fill="${safeUnlocked ? '#5ec790' : '#c4a25f'}"/>
        </g>

        <!-- Kanvas Merah Vermilion (x 286..514, y 146..304) -->
        <g id="c3-canvas">
          <rect x="286" y="146" width="228" height="158" rx="4" fill="#2b1b12" stroke="#c4a25f" stroke-width="2.5"/>
          <rect x="298" y="158" width="204" height="134" fill="#8f2424"/>
          <circle cx="400" cy="216" r="38" fill="#c93b2b" opacity=".88"/>
          <path d="M330 272 Q400 225 470 272" fill="none" stroke="#d8b268" stroke-width="2.5" opacity=".7"/>
          <rect x="330" y="252" width="140" height="24" rx="3" fill="#f0e6ce" opacity="${canvasRevealed ? '0.94' : '0.45'}"/>
          <text x="400" y="267" font-size="7.5" font-family="JetBrains Mono" fill="#241d14" text-anchor="middle" font-weight="700">${canvasRevealed ? 'ALKENA C=C · #0905 ✔' : 'LAPISAN PERNIS PUDAR'}</text>
        </g>

        <!-- Bejana Esterifikasi (x 638..750, y 274..392) -->
        <g id="c3-ester-kettle">
          <rect x="646" y="330" width="96" height="60" rx="4" fill="#202a38" stroke="#3d4f66"/>
          <ellipse cx="694" cy="308" rx="28" ry="26" fill="#2b3d52" stroke="#6898b8" stroke-width="1.5"/>
          <ellipse cx="694" cy="314" rx="22" ry="14" fill="#d8b268" opacity=".45"/>
          <rect x="688" y="274" width="12" height="14" fill="#88a8c0"/>
          <rect x="644" y="346" width="20" height="32" rx="3" fill="#523018" stroke="#c4a25f"/>
        </g>

        <!-- FAR-RIGHT WING (800..966) -->
        <g id="c3-atelier-right">
          <rect x="810" y="54" width="146" height="236" rx="4" fill="#17111a" stroke="#3a2936" stroke-width="1.5"/>
          <rect x="822" y="70" width="122" height="90" fill="#110d14" stroke="#5a3644"/>
          <circle cx="852" cy="115" r="14" fill="#b33030"/>
          <circle cx="888" cy="115" r="14" fill="#d89438"/>
          <circle cx="922" cy="115" r="14" fill="#3a7ca5"/>
          <text x="883" y="148" font-size="7" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle">PALET PIGMEN KUNO</text>
        </g>
      ` + person3(578, 336, 'darma');
    }

    if (name === 'lab_organik') {
      return `
        <rect x="-180" y="0" width="16" height="294" fill="#141e2a" stroke="#223244"/>
        <rect x="0" y="0" width="14" height="294" fill="#141e2a" stroke="#223244"/>
        <rect x="772" y="0" width="14" height="294" fill="#141e2a" stroke="#223244"/>
        <rect x="970" y="0" width="16" height="294" fill="#141e2a" stroke="#223244"/>

        <!-- FAR-LEFT WING (-160..-20) -->
        <g id="c3-lab-left">
          <rect x="-152" y="48" width="128" height="240" rx="4" fill="#121d2a" stroke="#2a3f57"/>
          <text x="-88" y="76" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="#52b8ac" text-anchor="middle">DESTILASI FRAKSI</text>
          <circle cx="-88" cy="138" r="24" fill="#1b2c3d" stroke="#52b8ac"/>
          <rect x="-92" y="162" width="8" height="60" fill="#2c3e50"/>
          <rect x="-126" y="232" width="76" height="44" rx="3" fill="#0d1520" stroke="#364d66"/>
        </g>

        <!-- Papan Asas Le Chatelier (x 36..214, y 38..206) -->
        <g id="c3-lechatelier-board">
          <rect x="36" y="38" width="178" height="168" rx="4" fill="#182334" stroke="#c4a25f" stroke-width="1.5"/>
          <rect x="44" y="46" width="162" height="152" fill="#0d1522"/>
          <text x="125" y="64" font-size="8" font-family="Outfit" font-weight="700" fill="#d8b268" text-anchor="middle">ASAS LE CHATELIER</text>
          <text x="125" y="84" font-size="7.5" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">N₂(g) + 3H₂(g) ⇌ 2NH₃(g)</text>
          <text x="52" y="106" font-size="7" font-family="JetBrains Mono" fill="#f4ede0">• + Reaktan → Kanan</text>
          <text x="52" y="124" font-size="7" font-family="JetBrains Mono" fill="#f4ede0">• Tekanan ↑ → Mol gas kecil</text>
          <text x="52" y="142" font-size="7" font-family="JetBrains Mono" fill="#f4ede0">• Suhu ↑ (Eksoterm) → Kiri</text>
          <text x="52" y="160" font-size="7" font-family="JetBrains Mono" fill="#d8b268">• Katalis → Tidak geser</text>
          <text x="125" y="184" font-size="6.8" font-family="JetBrains Mono" fill="#9cb0cc" text-anchor="middle">Kp = Kc(RT)^Δn</text>
        </g>

        <!-- Meja Uji Karbon & Kc (x 234..556, y 232..352) -->
        <g id="c3-karbon-bench">
          <rect x="234" y="284" width="322" height="54" fill="#162230" stroke="#2c3e58" stroke-width="1.5"/>
          <rect x="228" y="278" width="334" height="9" rx="2" fill="#2a3b50" stroke="#4b6484"/>
          <rect x="268" y="242" width="16" height="36" rx="3" fill="#c9793a" opacity=".8" stroke="#f0b87a"/>
          <text x="276" y="236" font-size="6.5" font-family="JetBrains Mono" fill="#f0b87a" text-anchor="middle">Br₂</text>
          <rect x="314" y="246" width="16" height="32" rx="3" fill="#e8e2c8" opacity=".8" stroke="#c4a25f"/>
          <rect x="358" y="246" width="16" height="32" rx="3" fill="#88d8e8" opacity=".8" stroke="#52b8ac"/>
          <rect x="430" y="242" width="88" height="36" rx="3" fill="#0d1522" stroke="#52b8ac"/>
          <text x="474" y="264" font-size="8" font-family="JetBrains Mono" fill="#5ec790" text-anchor="middle">Kc = [HI]²/[H₂][I₂]</text>
        </g>

        <!-- Rak Pelarut & Gugus Fungsi (x 594..772, y 78..328) -->
        <g id="c3-rack-karbon">
          <rect x="594" y="78" width="178" height="250" rx="4" fill="#141e2c" stroke="#2e425c" stroke-width="1.8"/>
          <rect x="610" y="92" width="146" height="20" rx="2" fill="#2a6870"/>
          <text x="683" y="105" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="#fff" text-anchor="middle">GUGUS FUNGSI KARBON</text>
          <rect x="614" y="128" width="60" height="44" rx="3" fill="#1c2a3a" stroke="#52b8ac"/>
          <text x="644" y="153" font-size="7.5" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">-OH</text>
          <rect x="692" y="128" width="60" height="44" rx="3" fill="#1c2a3a" stroke="#d8b268"/>
          <text x="722" y="153" font-size="7.5" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle">-COO-</text>
          <rect x="614" y="186" width="60" height="44" rx="3" fill="#1c2a3a" stroke="#e86b7c"/>
          <text x="644" y="211" font-size="7.5" font-family="JetBrains Mono" fill="#e86b7c" text-anchor="middle">C=C</text>
          <rect x="692" y="186" width="60" height="44" rx="3" fill="#1c2a3a" stroke="#9cb0cc"/>
          <text x="722" y="211" font-size="7.5" font-family="JetBrains Mono" fill="#9cb0cc" text-anchor="middle">-COOH</text>
          <rect x="620" y="252" width="126" height="54" rx="3" fill="#0d1522" stroke="#364d66"/>
          <text x="683" y="282" font-size="7" font-family="JetBrains Mono" fill="#f4ede0" text-anchor="middle">S3: ESTER STANDAR</text>
        </g>

        <!-- FAR-RIGHT WING (805..962) -->
        <g id="c3-lab-right">
          <rect x="810" y="52" width="146" height="240" rx="4" fill="#16202e" stroke="#2c3e55"/>
          <rect x="826" y="76" width="114" height="84" fill="#0e1622" stroke="#3d5270"/>
          <text x="883" y="122" font-size="7.5" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">SPEKTROMETER IR</text>
        </g>
      ` + person3(160, 336, 'sinta');
    }

    // gudang_pigmen
    return `
      <rect x="-180" y="0" width="16" height="294" fill="#18171e" stroke="#2f2e3a"/>
      <rect x="0" y="0" width="14" height="294" fill="#18171e" stroke="#2f2e3a"/>
      <rect x="772" y="0" width="14" height="294" fill="#18171e" stroke="#2f2e3a"/>
      <rect x="970" y="0" width="16" height="294" fill="#18171e" stroke="#2f2e3a"/>

      <!-- FAR-LEFT WING (-160..-10) -->
      <g id="c3-gudang-left">
        <rect x="-152" y="64" width="132" height="226" rx="4" fill="#181a24" stroke="#33384a"/>
        <text x="-86" y="96" font-size="7" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle">RAK ARSIP PIGMEN</text>
        <rect x="-132" y="114" width="92" height="28" rx="2" fill="#232836"/>
        <rect x="-132" y="154" width="92" height="28" rx="2" fill="#232836"/>
      </g>

      <!-- Ruang Pendingin & Log (x 56..246, y 80..248) -->
      <g id="c3-freezer">
        <rect x="56" y="80" width="190" height="168" rx="5" fill="#1a2433" stroke="${logFlagged ? '#e86b7c' : '#52b8ac'}" stroke-width="2"/>
        <rect x="70" y="96" width="162" height="58" rx="3" fill="#09101a" stroke="#2c3e55"/>
        <text x="151" y="118" font-size="8" font-family="JetBrains Mono" fill="#52b8ac" text-anchor="middle">2NO₂(g) ⇌ N₂O₄(g)</text>
        <text x="151" y="138" font-size="7.5" font-family="JetBrains Mono" fill="${logFlagged ? '#ff8a8a' : '#d8b268'}" text-anchor="middle">${logFlagged ? '🚩 LOG 22.05 (#0905)' : 'SUHU & LOG PINTU'}</text>
        <rect x="86" y="172" width="130" height="58" rx="3" fill="#111926" stroke="#334863"/>
        <circle cx="151" cy="201" r="14" fill="#233246" stroke="#c4a25f"/>
      </g>

      <!-- Drum Pelarut Hidrokarbon (x 520..734, y 168..348) -->
      <g id="c3-drum">
        <rect x="520" y="168" width="214" height="180" rx="4" fill="#191e28" stroke="#343f54" stroke-width="1.5"/>
        <rect x="548" y="206" width="66" height="114" rx="6" fill="#2d4c66" stroke="#52b8ac" stroke-width="1.5"/>
        <text x="581" y="256" font-size="8" font-family="JetBrains Mono" font-weight="700" fill="#fff" text-anchor="middle">C₆H₁₄</text>
        <text x="581" y="270" font-size="6.5" font-family="JetBrains Mono" fill="#d8b268" text-anchor="middle">ALKANA (S4)</text>
        <rect x="636" y="226" width="76" height="94" rx="4" fill="#232c3b" stroke="#485a76"/>
      </g>

      <!-- FAR-RIGHT WING (805..962) -->
      <g id="c3-gudang-right">
        <rect x="812" y="76" width="144" height="214" rx="4" fill="#171b24" stroke="#303848"/>
        <text x="884" y="112" font-size="7" font-family="JetBrains Mono" fill="#9cb0cc" text-anchor="middle">PINTU BONGKAR MUAT</text>
        <rect x="832" y="132" width="104" height="140" fill="#10141c" stroke="#2c3545"/>
      </g>
    ` + person3(374, 336, 'reno');
  }

  /* ---------- MINI-GAME 1: KANVAS MERAH VERMILION (UV + PELARUT) ---------- */
  function openCanvasGame() {
    addEv('ev3_canvas');
    const totalCells = 24;
    const painted = new Set(G.c3_canvasRevealed ? Array.from({ length: totalCells }, (_, i) => i) : []);
    let tool = 'uv';
    let tab = 'forensic';
    let isDrawing = false;

    const render = () => {
      const pct = Math.min(100, Math.round((painted.size / totalCells) * 100));
      const unlocked = !!G.c3_canvasRevealed || pct >= 75;
      if (unlocked && !G.c3_canvasRevealed) {
        G.c3_canvasRevealed = true;
        if (!G.c3_canvasBonus) {
          G.c3_canvasBonus = true;
          add(5, 'Lapisan palsu kanvas Vermilion terungkap');
        }
        touch();
      }
      const s1Taken = G.samples.includes('s1');

      const body = `
        <div class="jtabs" style="margin-bottom:10px">
          <button class="btn sm ${tab === 'forensic' ? 'primary' : ''}" id="c3TabFor">🔬 Uji Spektrum &amp; Pelarut</button>
          <button class="btn sm ${tab === 'flip' ? 'primary' : ''}" id="c3TabFlip">📄 Kartu Bukti Fisik</button>
        </div>
        ${tab === 'forensic' ? `
          <div class="c2-doc-toolbar">
            <button class="btn sm ${tool === 'uv' ? 'primary' : ''}" id="c3ToolUV">🔦 Senter Spektrum UV</button>
            <button class="btn sm ${tool === 'brush' ? 'primary' : ''}" id="c3ToolBrush">🧪 Kuas Pelarut Netral</button>
            <span class="mono c2-pct-pill">${unlocked ? '✔ TERUNGKAP' : `Progres: ${pct}%`}</span>
          </div>
          <p style="font-size:.82rem;color:var(--muted);margin:6px 0 10px">
            ${tool === 'uv'
              ? 'Sorot permukaan kanvas untuk mendeteksi jejak pelarut hidrokarbon tak jenuh, lalu pakai <b>Kuas Pelarut Netral</b> untuk membuka lapisan di bawah pernis!'
              : 'Geser atau klik kotak buram pada area tanda pigmen untuk menyingkap lapisan tersembunyi.'}
          </p>
          <div class="c2-doc-pad ${tool === 'uv' ? 'mode-uv' : 'mode-brush'}" id="c3DocPad">
            <div class="c2-doc-paper" style="background:linear-gradient(180deg,#4a1818,#2d1010);color:#f4ede0">
              <div class="c2-doc-head" style="color:#d8b268"><span>KOLEKSI VERMILION · KODE #V-01</span><span class="stamp">KANVAS</span></div>
              <h4 style="color:#ffd8a8">Lapisan Cat Merah Vermilion</h4>
              <p style="font-size:.86rem">Bau menyengat pelarut organik muncul di sudut kanan bawah tepat di atas segel keaslian pigmen HgS.</p>
              <div class="c2-uv-splatter">
                <div class="c2-uv-ring" style="left:66%;top:56%">⚡ JEJAK ALKENA C=C · LUNTUR Br₂</div>
              </div>
              <div class="c2-uv-spot" id="c3UvSpot"></div>
              <div class="c2-sig-zone" style="background:rgba(244,237,224,.9)">
                <div class="c2-sig-label">Segel Pigmen &amp; Jejak Pelarut:</div>
                <div class="c2-sig-revealed ${unlocked ? 'is-clear' : ''}">
                  <span class="c2-sig-script" style="font-size:1.35rem;color:#7a1c1c">HgS ASLI DIGANTI · ALKENA C=C</span>
                  <span class="mono" style="font-size:.74rem;color:#5c4932">Tercatat segel gudang #0905</span>
                </div>
                <div class="c2-scrub-grid">
                  ${Array.from({ length: totalCells }, (_, i) => `<div class="c2-scrub-cell ${painted.has(i) ? 'painted' : ''}" data-cell="${i}"></div>`).join('')}
                </div>
              </div>
            </div>
          </div>
          <div class="row" style="justify-content:center">
            ${!unlocked ? `<button class="btn sm" id="c3QuickBrush">✨ Bersihkan Lapisan Merata</button>` : ''}
            ${!s1Taken ? `<button class="btn primary" id="c3TakeS1">🧪 Ambil Swab Pelarut Kanvas (S1)</button>` : `<span class="pill on">✔ Sampel S1 Sudah di Rak Lab</span>`}
          </div>
        ` : `
          <div class="flip" id="flip">
            <div class="flip-in">
              <div class="face"><div class="paper">${EV3.ev3_canvas.front}</div></div>
              <div class="face bk"><div class="paper">${EV3.ev3_canvas.back}</div></div>
            </div>
          </div>
          <div class="row" style="justify-content:center;margin-top:12px">
            <button class="btn" id="bflip">🔄 Balik Benda</button>
          </div>
        `}
      `;
      modal('Kanvas Merah Vermilion — Inspeksi Forensik', body, '', 'wide');

      $('#c3TabFor').onclick = () => { tab = 'forensic'; render(); };
      $('#c3TabFlip').onclick = () => { tab = 'flip'; render(); };
      if (tab !== 'forensic') {
        $('#bflip').onclick = () => $('#flip').classList.toggle('back');
        return;
      }

      $('#c3ToolUV').onclick = () => { tool = 'uv'; render(); };
      $('#c3ToolBrush').onclick = () => { tool = 'brush'; render(); };
      if ($('#c3QuickBrush')) {
        $('#c3QuickBrush').onclick = () => {
          for (let i = 0; i < totalCells; i++) painted.add(i);
          render();
        };
      }
      if ($('#c3TakeS1')) {
        $('#c3TakeS1').onclick = () => { addSample('s1'); render(); };
      }

      const pad = $('#c3DocPad');
      const spot = $('#c3UvSpot');
      const updateSpot = (cx, cy) => {
        if (!pad) return;
        const r = pad.getBoundingClientRect();
        const x = Math.max(0, Math.min(r.width, cx - r.left));
        const y = Math.max(0, Math.min(r.height, cy - r.top));
        pad.style.setProperty('--uv-x', `${x}px`);
        pad.style.setProperty('--uv-y', `${y}px`);
        if (spot) { spot.style.left = `${x}px`; spot.style.top = `${y}px`; }
      };
      const paintAt = (cx, cy) => {
        if (!pad) return;
        let changed = false;
        pad.querySelectorAll('.c2-scrub-cell').forEach(cell => {
          const cr = cell.getBoundingClientRect();
          if (cx >= cr.left - 8 && cx <= cr.right + 8 && cy >= cr.top - 8 && cy <= cr.bottom + 8) {
            const idx = +cell.dataset.cell;
            if (!painted.has(idx)) { painted.add(idx); cell.classList.add('painted'); changed = true; }
          }
        });
        if (changed) {
          const nowPct = Math.min(100, Math.round((painted.size / totalCells) * 100));
          const pill = pad.parentElement.querySelector('.c2-pct-pill');
          if (pill) pill.textContent = nowPct >= 75 ? '✔ TERUNGKAP' : `Progres: ${nowPct}%`;
          if (nowPct >= 75 && !G.c3_canvasRevealed) render();
        }
      };
      if (pad) {
        pad.onpointerdown = e => { isDrawing = true; updateSpot(e.clientX, e.clientY); if (tool === 'brush') paintAt(e.clientX, e.clientY); };
        pad.onpointermove = e => { updateSpot(e.clientX, e.clientY); if (tool === 'brush' && isDrawing) paintAt(e.clientX, e.clientY); };
        pad.onpointerup = () => { isDrawing = false; };
        pad.onpointercancel = () => { isDrawing = false; };
        if (window._c3DocUp) window.removeEventListener('pointerup', window._c3DocUp);
        window._c3DocUp = () => { isDrawing = false; };
        window.addEventListener('pointerup', window._c3DocUp);
      }
    };
    render();
  }

  /* ---------- MINI-GAME 2: BEJANA ESTERIFIKASI & BOTOL GELAP (S2) ---------- */
  function openEsterKettleGame() {
    addEv('ev3_bottle');
    unlockNote('esterifikasi');
    let extraEtanol = false;
    let removeWater = false;

    const render = () => {
      const yieldPct = 50 + (extraEtanol ? 20 : 0) + (removeWater ? 20 : 0);
      const s2Taken = G.samples.includes('s2');
      const body = `
        <div class="c2-rx-section">
          <div class="c2-rx-prompt">Kesetimbangan Esterifikasi: <code>CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</code></div>
          <p style="font-size:.84rem;color:var(--muted);margin:6px 0 10px">
            Uji bagaimana penambahan reaktan atau pengurangan produk H₂O menggeser kesetimbangan pembuatan ester harum buah (pelarut aman milik Sinta). Di samping bejana ini ditemukan <b>Botol Kaca Gelap</b> yang baunya berbeda tajam!
          </p>
          <div class="row">
            <button class="btn sm ${extraEtanol ? 'primary' : ''}" id="c3AddEt">➕ Tambah C₂H₅OH (Reaktan)</button>
            <button class="btn sm ${removeWater ? 'primary' : ''}" id="c3RemH2O">💧 Serap H₂O (Produk)</button>
            <span class="pill on">Hasil Ester: ${yieldPct}%</span>
          </div>
          <div class="fb ${yieldPct > 50 ? 'ok' : 'info'}" style="font-size:.82rem">
            ${yieldPct > 50
              ? '✔ Kesetimbangan bergeser ke <b>KANAN</b> membentuk lebih banyak Etil Asetat (aroma buah). Namun bau tajam di botol gelap dekat bejana jelas BUKAN aroma ester!'
              : 'Coba tambahkan pereaksi atau serap air untuk melihat pergeseran kesetimbangan ke arah produk ester.'}
          </div>
        </div>
        <div class="row" style="justify-content:center;margin-top:12px">
          ${!s2Taken ? `<button class="btn primary" id="c3TakeS2">🧪 Ambil Residu Botol Gelap (S2)</button>` : `<span class="pill on">✔ Sampel S2 Sudah di Rak Lab</span>`}
        </div>
      `;
      modal('Bejana Esterifikasi & Botol Gelap', body);
      $('#c3AddEt').onclick = () => { extraEtanol = !extraEtanol; render(); };
      $('#c3RemH2O').onclick = () => { removeWater = !removeWater; render(); };
      if ($('#c3TakeS2')) $('#c3TakeS2').onclick = () => { addSample('s2'); render(); };
    };
    render();
  }

  /* ---------- MINI-GAME 3: SIMULATOR PAPAN ASAS LE CHATELIER ---------- */
  function openLeChatelierBoard() {
    unlockNote('le_chatelier');
    const items = [
      { id: 'c1', label: 'Tambah konsentrasi gas N₂ (reaktan)', ans: 'kanan', exp: 'Reaktan ditambah → sistem mengurangi N₂ dengan bergeser ke kanan.' },
      { id: 'c2', label: 'Tekanan sistem diperbesar (volume diperkecil)', ans: 'kanan', exp: 'Kiri 4 mol gas (1+3), kanan 2 mol gas → tekanan naik bergeser ke mol gas lebih sedikit (kanan).' },
      { id: 'c3', label: 'Suhu dinaikkan (reaksi eksoterm, ΔH = −92 kJ)', ans: 'kiri', exp: 'Reaksi eksoterm melepas panas di kanan; suhu naik menggeser kesetimbangan ke arah endoterm (kiri).' },
      { id: 'c4', label: 'Ditambahkan katalis besi (Fe)', ans: 'tetap', exp: 'Katalis mempercepat laju maju dan balik secara seimbang, sehingga tidak menggeser kesetimbangan.' }
    ];
    const picks = G.c3_lcPicks || {};
    let fb = '';

    modal('Papan Asas Le Chatelier Interaktif', '<div id="c3LcHost"></div>', `<button class="btn primary" id="c3LcCheck">Periksa Semua Pergeseran</button>`, 'wide');

    const render = () => {
      const host = $('#c3LcHost');
      if (!host) return;
      const mb = host.closest('.mb');
      const prevScroll = mb ? mb.scrollTop : 0;

      host.innerHTML = `
        <div class="paper" style="max-width:620px;margin:0 auto 12px;min-height:auto;padding:12px 16px">
          <h4 style="margin-bottom:4px">Sistem Kesetimbangan Gas: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) · ΔH = −92 kJ</h4>
          <p class="mono" style="margin:0">Tentukan arah pergeseran untuk setiap gangguan (Materi Slide 07–09):</p>
        </div>
        ${items.map(it => `
          <div class="c2-rx-row">
            <div class="c2-rx-prompt">${it.label}</div>
            <div class="c2-chip-group">
              ${[['kanan', '→ Geser Kanan'], ['kiri', '← Geser Kiri'], ['tetap', '⚖️ Tetap (Tidak Geser)']].map(([val, lbl]) => `
                <button class="btn sm ${picks[it.id] === val ? 'primary' : ''}" data-lcid="${it.id}" data-lcval="${val}">${lbl}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}
        <div id="c3LcFb">${fb}</div>
      `;
      if (mb) mb.scrollTop = prevScroll;

      host.querySelectorAll('[data-lcid]').forEach(b => {
        b.onclick = () => { picks[b.dataset.lcid] = b.dataset.lcval; G.c3_lcPicks = picks; render(); };
      });
    };
    $('#c3LcCheck').onclick = () => {
      const right = items.filter(it => picks[it.id] === it.ans).length;
      if (right === items.length) {
        G.c3_leChatelierDone = true;
        if (!G.c3_lcBonus) { G.c3_lcBonus = true; add(8, 'Simulasi Asas Le Chatelier tuntas'); }
        if (window.recordTopicMastery) recordTopicMastery('le_chatelier');
        touch();
        fb = '<div class="fb ok">✔ Tepat semua! Kamu menguasai pengaruh konsentrasi, tekanan/volume, suhu, dan katalis.</div>';
      } else {
        G.wrong++; add(-2);
        if (window.recordTopicMistake) recordTopicMistake('le_chatelier');
        touch();
        fb = `<div class="fb no">Baru ${right} dari 4 tepat. Ingat: katalis tidak menggeser kesetimbangan; tekanan naik memilih mol gas lebih sedikit.</div>`;
      }
      render();
    };
    render();
  }

  /* ---------- MINI-GAME 4: PEMILAH GUGUS FUNGSI KARBON & S3 ---------- */
  function openCarbonRackGame() {
    addEv('ev3_ester_log');
    unlockNote('senyawa_karbon');
    const items = [
      { id: 'k1', name: 'Sikloheksena (C₆H₁₀)', hint: 'Melunturkan warna cokelat Air Bromin (Br₂)', ans: 'Alkena (C=C)' },
      { id: 'k2', name: 'Etil Asetat (CH₃COOC₂H₅)', hint: 'Pelarut standar Sinta, aroma buah khas', ans: 'Ester (−COO−)' },
      { id: 'k3', name: 'Etanol (C₂H₅OH)', hint: 'Bereaksi dengan logam Na melepas H₂', ans: 'Alkohol (−OH)' },
      { id: 'k4', name: 'Asam Asetat (CH₃COOH)', hint: 'Membentuk gelembung CO₂ dengan NaHCO₃', ans: 'Asam Karboksilat (−COOH)' }
    ];
    const groups = ['Alkohol (−OH)', 'Asam Karboksilat (−COOH)', 'Ester (−COO−)', 'Alkena (C=C)'];
    const picks = G.c3_carbonPicks || {};
    let activeGroup = groups[0];
    let fb = '';

    modal('Rak Pelarut & Pemilah Gugus Fungsi Karbon', '<div id="c3CarbHost"></div>', `<button class="btn primary" id="c3CarbCheck">Periksa Klasifikasi</button>`, 'wide');

    const render = () => {
      const host = $('#c3CarbHost');
      if (!host) return;
      const mb = host.closest('.mb');
      const prevScroll = mb ? mb.scrollTop : 0;
      const s3Taken = G.samples.includes('s3');
      host.innerHTML = `
        <p style="margin-top:0;font-size:.86rem">Pilih gugus fungsi di atas lalu klik kartu senyawa karbon yang sesuai, dan ambil <b>Pelarut Ester Sinta (S3)</b> sebagai pembanding di laboratorium.</p>
        <div class="c2-type-bar">
          ${groups.map(g => `<button class="btn sm ${activeGroup === g ? 'primary' : ''}" data-cg="${g}">${g}</button>`).join('')}
        </div>
        <div class="c2-sort-grid">
          ${items.map(it => `
            <div class="c2-sort-card ${picks[it.id] ? 'is-filled' : ''}" data-cid="${it.id}">
              <div class="c2-sort-eq">${it.name}</div>
              <div class="c2-sort-ctx">${it.hint}</div>
              <span class="pill ${picks[it.id] ? 'on' : ''}">${picks[it.id] || 'Klik untuk pasangkan'}</span>
            </div>
          `).join('')}
        </div>
        <div id="c3CarbFb">${fb}</div>
        <div class="row" style="justify-content:center;margin-top:10px">
          ${!s3Taken ? `<button class="btn primary" id="c3TakeS3">🧪 Ambil Pelarut Ester Sinta (S3)</button>` : `<span class="pill on">✔ Sampel S3 Sudah di Rak Lab</span>`}
        </div>
      `;
      if (mb) mb.scrollTop = prevScroll;

      host.querySelectorAll('[data-cg]').forEach(b => {
        b.onclick = () => { activeGroup = b.dataset.cg; render(); };
      });
      host.querySelectorAll('[data-cid]').forEach(c => {
        c.onclick = () => { picks[c.dataset.cid] = activeGroup; G.c3_carbonPicks = picks; render(); };
      });
      if ($('#c3TakeS3')) $('#c3TakeS3').onclick = () => { addSample('s3'); render(); };
    };
    $('#c3CarbCheck').onclick = () => {
      const right = items.filter(it => picks[it.id] === it.ans).length;
      if (right === items.length) {
        G.c3_carbonSorted = true;
        if (!G.c3_carbBonus) { G.c3_carbBonus = true; add(8, 'Klasifikasi gugus fungsi karbon tepat'); }
        if (window.recordTopicMastery) recordTopicMastery('senyawa_karbon');
        touch();
        fb = '<div class="fb ok">✔ Tepat semua! Kamu membedakan Alkena (C=C), Ester (−COO−), Alkohol (−OH), dan Asam Karboksilat (−COOH).</div>';
      } else {
        G.wrong++; add(-2);
        if (window.recordTopicMistake) recordTopicMistake('senyawa_karbon');
        touch();
        fb = `<div class="fb no">Baru ${right} dari 4 tepat. Perhatikan reaksi Br₂ untuk ikatan rangkap C=C dan aroma buah untuk Ester.</div>`;
      }
      render();
    };
    render();
  }

  /* ---------- MINI-GAME 5: RUANG PENDINGIN (2NO2 ⇌ N2O4) & LOG AKSES ---------- */
  function openFreezerLogGame() {
    addEv('ev3_log');
    let tempMode = 'cold';
    const logs = [
      { id: 'l1', time: '18.00', card: '#0905 (Pak Darma)', act: 'Keluar Atelier', anomaly: false },
      { id: 'l2', time: '18.30', card: '#0912 (Sinta Dewi)', act: 'Keluar Lab Organik', anomaly: false },
      { id: 'l3', time: '19.30', card: '#0919 (Reno Pratama)', act: 'Kunci Gudang', anomaly: false },
      { id: 'l4', time: '22.05', card: '#0905 (Pak Darma)', act: 'Buka Ruang Pendingin HgS', anomaly: true }
    ];
    let msg = '';

    modal('Ruang Pendingin & Log Akses Gudang', '<div id="c3FreezerHost"></div>', '', 'wide');

    const render = () => {
      const host = $('#c3FreezerHost');
      if (!host) return;
      const mb = host.closest('.mb');
      const prevScroll = mb ? mb.scrollTop : 0;
      const isHot = tempMode === 'hot';
      host.innerHTML = `
        <div class="c2-rx-section" style="margin-bottom:12px">
          <div class="c2-rx-prompt">Simulasi Suhu Ruang Pendingin: <code>2NO₂(g) [cokelat] ⇌ N₂O₄(g) [tak berwarna] · ΔH = −57 kJ (Eksoterm)</code></div>
          <div class="row" style="margin-top:8px">
            <button class="btn sm ${!isHot ? 'primary' : ''}" id="c3Cold">❄️ Dinginkan (5 °C)</button>
            <button class="btn sm ${isHot ? 'primary' : ''}" id="c3Hot">🔥 Panaskan (60 °C)</button>
            <span class="pill" style="background:${isHot ? '#8c3b1e' : '#244b5e'};color:#fff;border-color:var(--gold)">
              ${isHot ? 'Cokelat Pekat (Geser Kiri → 2NO₂)' : 'Pucat/Bening (Geser Kanan → N₂O₄)'}
            </span>
          </div>
          <div class="mol-magnifier-box" style="margin-top:8px">
            <div class="mol-mag-head">
              <span>🔬 Tampilan Submikroskopik Gas Kesetimbangan</span>
              <span class="mono" style="color:var(--teal)">${isHot ? '60 °C · Dominan NO₂' : '5 °C · Dominan N₂O₄'}</span>
            </div>
            <div class="mol-mag-body">
              <svg viewBox="0 0 180 74" width="180" height="74" class="mol-svg" aria-label="Partikel NO2 dan N2O4">
                <rect x="4" y="4" width="172" height="66" rx="8" fill="#07101f" stroke="rgba(82,184,172,.45)"/>
                ${isHot
                  ? [24, 52, 82, 112, 142, 160].map((x, idx) => `<g class="mol-ion" style="animation-delay:${idx * 0.2}s"><circle cx="${x}" cy="${24 + (idx % 2) * 24}" r="8" fill="#c96b38" fill-opacity=".35" stroke="#e08b58"/><text x="${x}" y="${27 + (idx % 2) * 24}" font-size="6.5" fill="#ffd2b8" text-anchor="middle" font-family="JetBrains Mono">NO₂</text></g>`).join('')
                  : [36, 90, 144].map((x, idx) => `<g class="mol-ion" style="animation-delay:${idx * 0.25}s"><rect x="${x - 16}" y="26" width="32" height="20" rx="8" fill="#94a3b8" fill-opacity=".22" stroke="#cbd5e1"/><text x="${x}" y="39" font-size="7" fill="#e2e8f0" text-anchor="middle" font-family="JetBrains Mono">N₂O₄</text></g>`).join('')
                }
              </svg>
              <div class="mol-caption">${isHot ? 'Suhu naik → reaksi bergeser ke arah endoterm (kiri), dimer N₂O₄ terurai menjadi molekul NO₂ berwarna cokelat.' : 'Suhu turun → reaksi bergeser ke arah eksoterm (kanan), 2 molekul NO₂ bergabung membentuk N₂O₄ yang pucat.'}</div>
            </div>
          </div>
        </div>
        <p style="font-size:.86rem;margin:0 0 6px">Periksa log pintu ruang pendingin malam kemarin. Klik baris log yang <b>membantah alibi</b> saksi!</p>
        <div class="tw">
          <table class="dtable c2-log-table">
            <thead><tr><th>Jam</th><th>Kartu ID</th><th>Aktivitas</th><th>Status</th></tr></thead>
            <tbody>
              ${logs.map(r => {
                const hit = G.c3_logFlagged && r.anomaly;
                return `<tr class="c2-log-row ${hit ? 'is-flagged' : ''}" data-l3="${r.id}">
                  <td><b>${r.time}</b></td><td>${r.card}</td><td>${r.act}</td>
                  <td>${hit ? '<span class="pill" style="background:rgba(232,102,102,.22);border-color:#e06666;color:#ff9c9c">🚩 ANOMALI</span>' : '<span class="mono" style="color:var(--muted)">Klik periksa</span>'}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div>
          ${G.c3_logFlagged
            ? '<div class="fb ok">✔ Tepat! Kartu <b>#0905 milik Pak Darma</b> membuka ruang pendingin HgS pukul <b>22.05</b>, padahal ia mengaku pulang pukul 18.00!</div>'
            : (msg ? `<div class="fb info">${msg}</div>` : '')}
        </div>
      `;
      if (mb) mb.scrollTop = prevScroll;

      $('#c3Cold').onclick = () => { tempMode = 'cold'; render(); };
      $('#c3Hot').onclick = () => { tempMode = 'hot'; render(); };
      host.querySelectorAll('[data-l3]').forEach(tr => {
        tr.onclick = () => {
          const item = logs.find(x => x.id === tr.dataset.l3);
          if (!item) return;
          if (item.anomaly) {
            G.c3_logFlagged = true;
            if (!G.c3_logBonus) { G.c3_logBonus = true; add(5, 'Anomali log #0905 ditemukan'); }
            touch(); render();
          } else {
            msg = `Baris ${item.time} (${item.card}) sesuai jam pulang/kunci normal. Cari akses larut malam di atas pukul 21.00!`;
            render();
          }
        };
      });
    };
    render();
  }

  /* ---------- MINI-GAME 6: BRANKAS KODE Kc 2-TAHAP ---------- */
  function openLock3() {
    let shiftPick = '';
    let catPick = '';
    const v = [0, 0, 0];

    const render = (fb = '') => {
      const codeStr = `${v[0]}${v[1]}${v[2]}`;
      const body = `
        <div class="paper" style="max-width:560px;margin:auto;min-height:auto;padding:12px 16px">
          <h4>Brankas Resep Merah Vermilion — Kunci Kesetimbangan 2 Tahap</h4>
          <p class="mono" style="margin:4px 0">1) Untuk <b>N₂(g) + 3H₂(g) ⇌ 2NH₃(g)</b>, tentukan pergeseran jika <b>tekanan dinaikkan</b> dan pengaruh <b>katalis</b>.</p>
          <p class="mono" style="margin:0">2) Untuk <b>H₂(g) + I₂(g) ⇌ 2HI(g)</b> dengan [H₂] = 0,2 M, [I₂] = 0,2 M, [HI] = 0,8 M, hitung <b>Kc</b> (3 digit: X Y Z).</p>
        </div>
        <div class="c2-safe-panel">
          <div class="c2-safe-slots">
            <div class="c2-slot-box">
              <div class="mono" style="font-size:.72rem;color:var(--gold)">TEKANAN DINAIKKAN:</div>
              <div class="c2-slot-btns">
                ${[['kanan', '→ Kanan (2 mol gas)'], ['kiri', '← Kiri (4 mol gas)']].map(([val, lbl]) =>
                  `<button class="btn sm ${shiftPick === val ? 'primary' : ''}" data-s3a="${val}">${lbl}</button>`
                ).join('')}
              </div>
            </div>
            <div class="c2-slot-box">
              <div class="mono" style="font-size:.72rem;color:var(--teal)">PENGARUH KATALIS:</div>
              <div class="c2-slot-btns">
                ${[['tetap', 'Tidak menggeser'], ['kanan', 'Menggeser ke kanan']].map(([val, lbl]) =>
                  `<button class="btn sm ${catPick === val ? 'primary' : ''}" data-s3b="${val}">${lbl}</button>`
                ).join('')}
              </div>
            </div>
          </div>
          <div class="c2-safe-status mono">Kode Kc Dial: <b>${codeStr}</b></div>
          <div class="lock" id="lk3" style="margin:8px 0">
            ${v.map((n, i) => `
              <div class="dial">
                <button class="btn sm" data-d3="${i}" data-s="1" aria-label="naik">▲</button>
                <output>${n}</output>
                <button class="btn sm" data-d3="${i}" data-s="-1" aria-label="turun">▼</button>
              </div>
            `).join('')}
          </div>
        </div>
        <div>${fb}</div>
      `;
      modal(
        'Brankas Kode Kc Atelier',
        body,
        G.lock
          ? `<button class="btn primary" id="lk3ledger">📜 Baca Buku Besar Brankas</button><button class="btn" id="lk3go">⚡ Uji Ulang Kunci</button>`
          : `<button class="btn primary" id="lk3go">🔓 Uji Kesetimbangan &amp; Buka</button>`,
        'wide'
      );

      if ($('#lk3ledger')) $('#lk3ledger').onclick = () => viewEv('ev3_ledger');
      document.querySelectorAll('[data-s3a]').forEach(b => { b.onclick = () => { shiftPick = b.dataset.s3a; render(); }; });
      document.querySelectorAll('[data-s3b]').forEach(b => { b.onclick = () => { catPick = b.dataset.s3b; render(); }; });
      document.querySelectorAll('#lk3 [data-d3]').forEach(b => {
        b.onclick = () => {
          if (window.SFX) SFX.dial();
          const i = +b.dataset.d3;
          v[i] = (v[i] + +b.dataset.s + 10) % 10;
          render();
        };
      });

      $('#lk3go').onclick = () => {
        if (!shiftPick || !catPick) {
          render('<div class="fb info">Pilih jawaban Tahap 1 (tekanan & katalis) terlebih dahulu.</div>');
          return;
        }
        if (shiftPick !== 'kanan' || catPick !== 'tetap') {
          G.wrong++; add(-2); touch();
          render('<div class="fb no">Analisis Le Chatelier Tahap 1 belum tepat. Tekanan naik → mol gas lebih sedikit (kanan); katalis tidak menggeser kesetimbangan.</div>');
          return;
        }
        const ans = [0, 1, 6];
        const ok = v.filter((x, i) => x === ans[i]).length;
        if (ok === 3) {
          G.lock = true;
          G.leadFound = true;
          if (window.SFX) SFX.unlock();
          add(15, 'Brankas Kc terbuka (016)');
          touch();
          addEv('ev3_ledger', true);
          render('<div class="fb ok">✔ KLIK! Kunci brankas terbuka! Kc = [HI]²/([H₂][I₂]) = 0,64/0,04 = <b>16</b> (016). Buku Besar Pengiriman HgS & faktur Sikloheksena ditemukan!</div>');
          setTimeout(() => {
            if (document.querySelector('#lk3') && window.G && G.caseId === 3) viewEv('ev3_ledger');
          }, 950);
        } else {
          G.wrong++; add(-2); touch();
          render(`<div class="fb no">Tahap 1 benar, tetapi kode Kc belum tepat (${ok}/3 digit cocok). Hitung Kc = (0,8)² / (0,2 × 0,2).</div>`);
        }
      };
    };
    render();
  }

  /* ---------- LAB 3: UJI KARBON, KALKULATOR Kc / Kp / α ---------- */
  const KARBON_VIS = {
    'luntur (positif C=C)': { liq: '#eef5fa', cloud: true },
    'tetap cokelat': { liq: '#a65a28', cloud: false },
    'aroma ester (-COO-)': { liq: '#f2e0a8', cloud: false },
    'negatif (-OH)': { liq: '#dce8f0', cloud: false },
    'negatif (-COOH)': { liq: '#dce8f0', cloud: false },
    'negatif (-CHO)': { liq: '#dce8f0', cloud: false }
  };

  function openEquilibriumPuzzle() {
    unlockNote('kesetimbangan_dasar');
    const cChips = { qA: '', qB: '' };
    let kcIn = '', kpDn = '', alphaIn = '';
    let fb = '';

    modal('Analisis Kesetimbangan (Kc, Kp, α) & Uji Karbon', '<div id="c3EqHost"></div>', `<button class="btn primary" id="c3EqGo">Periksa Semua</button><button class="btn ghost" id="c3EqBack">Kembali ke lab</button>`, 'wide');
    $('#c3EqBack').onclick = openLab3;

    const render = () => {
      const host = $('#c3EqHost');
      if (!host) return;
      const mb = host.closest('.mb');
      const prevScroll = mb ? mb.scrollTop : 0;

      host.innerHTML = `
        <div class="c2-rx-section" style="margin-bottom:12px">
          <h4 style="margin:0 0 8px;color:var(--gold)">Tahap 1 — Konsep Kesetimbangan &amp; Senyawa Karbon</h4>
          <div class="c2-rx-row">
            <div class="c2-rx-prompt">1) Pada CaCO₃(s) ⇌ CaO(s) + CO₂(g), mengapa CaCO₃(s) tidak ditulis dalam Kc?</div>
            <div class="c2-chip-group">
              ${[['solid', 'Zat padat (s) & cair murni (l) tidak masuk rumus Kc'], ['gas', 'Hanya zat padat yang masuk rumus Kc']].map(([v, l]) =>
                `<button class="btn sm ${cChips.qA === v ? 'primary' : ''}" data-c3a="${v}">${l}</button>`
              ).join('')}
            </div>
          </div>
          <div class="c2-rx-row">
            <div class="c2-rx-prompt">2) Mengapa residu botol S2 melunturkan warna cokelat Air Bromin (Br₂)?</div>
            <div class="c2-chip-group">
              ${[['alkena', 'Mengandung ikatan rangkap Alkena (C=C) yang mengadisi Br₂'], ['alkana', 'Mengandung Alkana jenuh (C−C)']].map(([v, l]) =>
                `<button class="btn sm ${cChips.qB === v ? 'primary' : ''}" data-c3b="${v}">${l}</button>`
              ).join('')}
            </div>
          </div>
        </div>
        <div class="c2-rx-section">
          <h4 style="margin:0 0 8px;color:var(--gold)">Tahap 2 — Hitungan Kc, Kp &amp; Derajat Disosiasi (α)</h4>
          <div class="row">
            <label for="c3Kc" style="flex:1 1 280px">1. Hitung Kc untuk H₂(g) + I₂(g) ⇌ 2HI(g) jika [H₂]=0,2 M, [I₂]=0,2 M, [HI]=0,8 M:</label>
            <input id="c3Kc" type="number" step="0.1" placeholder="cth: 16" value="${kcIn}">
          </div>
          <div class="row">
            <label for="c3Dn" style="flex:1 1 280px">2. Pada N₂(g) + 3H₂(g) ⇌ 2NH₃(g), nilai Δn pada Kp = Kc(RT)^Δn adalah:</label>
            <input id="c3Dn" type="number" step="1" placeholder="cth: -2" value="${kpDn}">
          </div>
          <div class="row">
            <label for="c3Al" style="flex:1 1 280px">3. Dari 10 mol zat A mula-mula, 4 mol bereaksi saat setimbang. Nilai α (%) adalah:</label>
            <input id="c3Al" type="number" step="1" placeholder="cth: 40" value="${alphaIn}">
          </div>
        </div>
        <div>${fb}</div>
      `;
      if (mb) mb.scrollTop = prevScroll;

      host.querySelectorAll('[data-c3a]').forEach(b => { b.onclick = () => { cChips.qA = b.dataset.c3a; render(); }; });
      host.querySelectorAll('[data-c3b]').forEach(b => { b.onclick = () => { cChips.qB = b.dataset.c3b; render(); }; });
      $('#c3Kc').oninput = e => { kcIn = e.target.value; };
      $('#c3Dn').oninput = e => { kpDn = e.target.value; };
      $('#c3Al').oninput = e => { alphaIn = e.target.value; };
    };
    $('#c3EqGo').onclick = () => {
      const ok1 = cChips.qA === 'solid' && cChips.qB === 'alkena';
      const ok2 = Math.abs(+kcIn - 16) < 0.05 && +kpDn === -2 && Math.abs(+alphaIn - 40) < 0.5;
      if (ok1 && ok2) {
        G.ion = true;
        G.calc.eq = true;
        add(12, 'Analisis Kesetimbangan & Karbon tuntas');
        if (window.recordTopicMastery) {
          recordTopicMastery('kesetimbangan_kc');
          recordTopicMastery('senyawa_karbon');
        }
        touch();
        fb = '<div class="fb ok">✔ Sempurna! Kc = 16, Δn = −2 (2 − 4), α = 40%, dan sampel S2 teridentifikasi sebagai hidrokarbon Alkena (C=C)!</div>';
      } else {
        G.wrong++; add(-2);
        if (window.recordTopicMistake) recordTopicMistake('kesetimbangan_kc');
        touch();
        fb = '<div class="fb no">Masih ada bagian yang belum tepat. Cek: padat (s) tidak masuk Kc; S2 melunturkan Br₂ (C=C); Kc = 0,8²/(0,2×0,2); Δn = 2 − 4; α = (4/10)×100%.</div>';
      }
      render();
    };
    render();
  }

  let _labMolMode3 = false;
  let _lastTest3 = null;

  function renderMicroView3(sampleId, testKey) {
    const map = {
      s1: { label: 'Swab Alkena (C=C)', type: 'alkene' },
      s2: { label: 'Sikloheksena (C=C)', type: 'alkene' },
      s3: { label: 'Etil Asetat (−COO−)', type: 'ester' },
      s4: { label: 'n-Heksana (C−C)', type: 'alkane' }
    };
    const item = map[sampleId] || { label: sampleId, type: 'alkane' };
    let caption = `Struktur molekul ${item.label} sebelum ditetesi pereaksi.`;
    let svgInner = '';

    if (item.type === 'alkene') {
      if (testKey === 'br2') {
        caption = 'Reaksi Adisi! Ikatan rangkap C=C putus dan mengikat dua atom Br → larutan Br₂ cokelat langsung luntur tak berwarna.';
        svgInner = `
          <rect x="28" y="42" width="124" height="36" rx="8" fill="rgba(82,184,172,.14)" stroke="#52b8ac"/>
          <text x="90" y="57" font-size="8.5" fill="#e2e8f0" text-anchor="middle" font-family="JetBrains Mono">R−CH(Br)−CH(Br)−R'</text>
          <text x="90" y="71" font-size="7.2" fill="#5ec790" text-anchor="middle" font-family="JetBrains Mono">Ikatan C=C teradisi Br₂ (Luntur ✔)</text>`;
      } else {
        caption = 'Molekul alkena memiliki ikatan rangkap C=C yang kaya elektron dan reaktif terhadap Br₂.';
        svgInner = `
          <text x="90" y="56" font-size="9" fill="#52b8ac" text-anchor="middle" font-family="JetBrains Mono">−CH═CH− (Ikatan Rangkap π)</text>
          <text x="90" y="72" font-size="7.2" fill="#9cb0cc" text-anchor="middle" font-family="JetBrains Mono">Siap mengadisi molekul Br₂</text>`;
      }
    } else if (item.type === 'ester') {
      caption = testKey === 'br2'
        ? 'Gugus ester (−COO−) tidak memiliki ikatan rangkap C=C antar karbon → tidak mengadisi Br₂ (warna tetap cokelat).'
        : 'Gugus fungsi ester (−COO−) menghasilkan aroma buah khas yang aman bagi pernis kanvas.';
      svgInner = `
        <text x="90" y="56" font-size="9" fill="#d8b268" text-anchor="middle" font-family="JetBrains Mono">CH₃−C(=O)−O−C₂H₅</text>
        <text x="90" y="72" font-size="7.2" fill="#9cb0cc" text-anchor="middle" font-family="JetBrains Mono">Gugus Ester (−COO−)</text>`;
    } else {
      caption = testKey === 'br2'
        ? 'Alkana hanya punya ikatan tunggal C−C jenuh → Br₂ tetap utuh di ruang gelap (warna tetap cokelat).'
        : 'Hidrokarbon jenuh Alkana (ikatan tunggal C−C stabil).';
      svgInner = `
        <text x="90" y="56" font-size="9" fill="#cbd5e1" text-anchor="middle" font-family="JetBrains Mono">CH₃−(CH₂)₄−CH₃</text>
        <text x="90" y="72" font-size="7.2" fill="#9cb0cc" text-anchor="middle" font-family="JetBrains Mono">Ikatan Tunggal Jenuh (C−C)</text>`;
    }

    return `
      <div class="mol-magnifier-box">
        <div class="mol-mag-head">
          <span>🔬 Kaca Pembesar Molekul (Ikatan Karbon)</span>
          <span class="mono" style="color:var(--teal)">${LAB3[sampleId].short}</span>
        </div>
        <div class="mol-mag-body">
          <svg viewBox="0 0 180 100" width="180" height="100" class="mol-svg" aria-label="Visualisasi struktur ikatan karbon">
            <rect x="4" y="4" width="172" height="92" rx="10" fill="#07101f" stroke="rgba(82,184,172,.45)"/>
            ${svgInner}
          </svg>
          <div class="mol-caption">${caption}</div>
        </div>
      </div>
    `;
  }

  function openEqBalancePuzzle3() {
    const eqs = [
      {
        title: '1) Kesetimbangan Sintesis Amonia (Haber-Bosch)',
        left: [['N₂(g)', 1], ['H₂(g)', 3]],
        right: [['NH₃(g)', 2]]
      },
      {
        title: '2) Reaksi Adisi Alkena dengan Air Bromin (Uji C=C)',
        left: [['C₆H₁₀', 1], ['Br₂', 1]],
        right: [['C₆H₁₀Br₂', 1]]
      }
    ];
    const state = eqs.map(e => ({ l: e.left.map(() => 1), r: e.right.map(() => 1) }));
    let fb = G.eqBal3 ? '<div class="fb ok">✔ Persamaan kesetimbangan &amp; adisi alkena Kasus 3 sudah tuntas disetarakan!</div>' : '';

    modal('Susun Persamaan Kesetimbangan & Adisi Karbon', '<div id="eq3Host"></div>', `<button class="btn primary" id="eq3chk">Periksa Persamaan</button><button class="btn ghost" id="eq3back">Kembali ke lab</button>`, 'wide');
    $('#eq3back').onclick = openLab3;

    const render = () => {
      const host = $('#eq3Host');
      if (!host) return;
      const mb = host.closest('.mb');
      const prevScroll = mb ? mb.scrollTop : 0;

      host.innerHTML = `
        <p style="margin-top:0;font-size:.86rem;color:var(--muted)">Setarakan koefisien reaksi kesetimbangan dan adisi hidrokarbon berikut:</p>
        ${eqs.map((eq, ei) => `
          <div class="c2-rx-section" style="margin-bottom:12px">
            <h4 style="margin:0 0 8px;color:var(--gold)">${eq.title}</h4>
            <div class="c2-bal-eq">
              ${eq.left.map(([sp], si) => `${si > 0 ? '<span class="c2-plus">+</span>' : ''}
                <div class="c2-coef-box">
                  <button class="btn sm" data-eq3="${ei}" data-side="l" data-si="${si}" data-d="-1">−</button>
                  <b class="mono">${state[ei].l[si]}</b>
                  <button class="btn sm" data-eq3="${ei}" data-side="l" data-si="${si}" data-d="1">+</button>
                  <span class="mono">${sp}</span>
                </div>`).join('')}
              <span class="c2-arrow">⇌ / →</span>
              ${eq.right.map(([sp], si) => `${si > 0 ? '<span class="c2-plus">+</span>' : ''}
                <div class="c2-coef-box">
                  <button class="btn sm" data-eq3="${ei}" data-side="r" data-si="${si}" data-d="-1">−</button>
                  <b class="mono">${state[ei].r[si]}</b>
                  <button class="btn sm" data-eq3="${ei}" data-side="r" data-si="${si}" data-d="1">+</button>
                  <span class="mono">${sp}</span>
                </div>`).join('')}
            </div>
          </div>
        `).join('')}
        <div id="eq3fb">${fb}</div>
      `;
      if (mb) mb.scrollTop = prevScroll;

      host.querySelectorAll('[data-eq3]').forEach(b => {
        b.onclick = () => {
          const ei = +b.dataset.eq3, side = b.dataset.side, si = +b.dataset.si, d = +b.dataset.d;
          state[ei][side][si] = Math.max(1, Math.min(4, state[ei][side][si] + d));
          fb = '';
          render();
        };
      });
    };
    $('#eq3chk').onclick = () => {
      const okCount = eqs.filter((eq, ei) =>
        eq.left.every(([, ans], si) => state[ei].l[si] === ans) &&
        eq.right.every(([, ans], si) => state[ei].r[si] === ans)
      ).length;
      if (okCount === eqs.length) {
        if (!G.eqBal3) {
          G.eqBal3 = true;
          add(10, 'Persamaan kesetimbangan & adisi setara');
        }
        if (window.recordTopicMastery) recordTopicMastery('kesetimbangan_kc');
        touch();
        fb = '<div class="fb ok">✔ Tepat! N₂ + 3H₂ ⇌ 2NH₃ (Δn = 2 − 4 = −2) dan C₆H₁₀ + Br₂ → C₆H₁₀Br₂.</div>';
      } else {
        G.wrong++; add(-2);
        if (window.recordTopicMistake) recordTopicMistake('kesetimbangan_kc');
        touch();
        fb = `<div class="fb no">Baru ${okCount} dari 2 persamaan tepat. Periksa jumlah atom N &amp; H pada sintesis amonia!</div>`;
      }
      render();
    };
    render();
  }

  function openLab3() {
    if (!G.samples.length) {
      modal('Meja Uji Karbon & Kesetimbangan', '<p>Rak sampel masih kosong. Ambil swab kanvas (S1), botol gelap (S2), ester Sinta (S3), atau alkana Reno (S4).</p>');
      return;
    }
    if (!G.sel || !G.samples.includes(G.sel)) G.sel = G.samples[0];

    const body = `
      <div class="lab">
        <div>
          <div class="mono" style="font-size:.7rem;color:var(--muted);letter-spacing:.1em;margin-bottom:6px">RAK SAMPEL</div>
          <div class="rack" id="rack3"></div>
        </div>
        <div>
          <div class="bench">
            <div id="tubewrap3">
              <svg viewBox="0 0 150 230" width="150" height="230" role="img" aria-label="Tabung reaksi karbon">
                <path id="liq3" d="M52 95 V170 Q52 193 70 193 Q88 193 88 170 V95Z" fill="#bcd9e0" fill-opacity=".75"/>
                <g id="cloud3" opacity="0"><circle cx="62" cy="148" r="3" fill="#fff"/><circle cx="76" cy="138" r="2.5" fill="#fff"/></g>
                <path d="M50 20 V170 Q50 195 70 195 Q90 195 90 170 V20" fill="none" stroke="#9cc7d4" stroke-width="2"/>
                <circle id="drop3" cx="70" cy="28" r="4" fill="#c9793a" opacity="0"/>
              </svg>
            </div>
            <div>
              <div class="mono" style="font-size:.7rem;color:var(--muted);letter-spacing:.1em;margin-bottom:6px">PEREAKSI SENYAWA KARBON</div>
              <div class="reag" id="reag3"></div>
              <div class="row" style="margin:6px 0 0">
                <button class="btn sm ${_labMolMode3 ? 'primary' : 'ghost'}" id="bMolToggle3">${_labMolMode3 ? '🔬 Kaca Pembesar Molekul: ON' : '🔬 Kaca Pembesar Molekul: OFF'}</button>
              </div>
              <div class="readout" id="out3" style="margin-top:8px">Pilih sampel di rak lalu pilih pereaksi karbon (uji Air Bromin Br₂ untuk mendeteksi ikatan rangkap C=C).</div>
            </div>
          </div>
          <div id="molWrap3" ${_labMolMode3 ? '' : 'hidden'}></div>
          <div class="tw"><table class="dtable" id="dt3"></table></div>
        </div>
      </div>
    `;
    modal(
      'Laboratorium Organik — Uji Karbon & Kesetimbangan',
      body,
      `<button class="btn" id="bLeChatLab">⚖️ Simulasi Le Chatelier</button><button class="btn" id="bEqBal3">🧬 Susun Persamaan Reaksi</button><button class="btn primary" id="bEqPuzzle">📐 Hitung Kc, Kp &amp; α</button>`,
      'wide'
    );

    $('#bLeChatLab').onclick = openLeChatelierBoard;
    $('#bEqBal3').onclick = openEqBalancePuzzle3;
    $('#bEqPuzzle').onclick = openEquilibriumPuzzle;
    $('#bMolToggle3').onclick = () => {
      _labMolMode3 = !_labMolMode3;
      const btn = $('#bMolToggle3');
      const mw = $('#molWrap3');
      if (btn) {
        btn.className = `btn sm ${_labMolMode3 ? 'primary' : 'ghost'}`;
        btn.textContent = _labMolMode3 ? '🔬 Kaca Pembesar Molekul: ON' : '🔬 Kaca Pembesar Molekul: OFF';
      }
      if (mw) {
        mw.hidden = !_labMolMode3;
        if (_labMolMode3) mw.innerHTML = renderMicroView3(G.sel, _lastTest3);
      }
    };

    const drawTable = () => {
      const head = '<tr><th>Sampel</th>' + TESTS3.map(t => `<th>${t[1]}</th>`).join('') + '</tr>';
      const rows = G.samples.map(s => {
        const R = G.lab[s] || {};
        return `<tr><th>${s.toUpperCase()} ${LAB3[s].short}</th>` + TESTS3.map(([k]) => `<td>${R[k] ? LAB3[s][k].v : '—'}</td>`).join('') + '</tr>';
      }).join('');
      $('#dt3').innerHTML = head + rows;
    };

    const drawLab = () => {
      $('#rack3').innerHTML = G.samples.map(s => `
        <button class="samp ${s === G.sel ? 'on' : ''}" data-s3="${s}">
          <svg width="22" height="30" viewBox="0 0 22 30">
            <rect x="6" y="2" width="10" height="5" fill="#c4a25f"/>
            <rect x="3" y="7" width="16" height="21" rx="3" fill="${LAB3[s].color}" opacity=".9"/>
          </svg>
          <span><b class="mono" style="font-weight:500">${s.toUpperCase()}</b><br>${LAB3[s].short}</span>
        </button>
      `).join('');
      $('#rack3').querySelectorAll('button').forEach(b => {
        b.onclick = () => {
          G.sel = b.dataset.s3;
          _lastTest3 = null;
          drawLab();
          $('#out3').textContent = 'Sampel ' + G.sel.toUpperCase() + ' dipilih: ' + LAB3[G.sel].name + '.';
        };
      });
      $('#liq3').setAttribute('fill', LAB3[G.sel].color);
      $('#reag3').innerHTML = TESTS3.map(([k, n]) => `<button class="btn sm" data-t3="${k}">${n}</button>`).join('');
      $('#reag3').querySelectorAll('button').forEach(b => {
        b.onclick = () => {
          if (window.SFX) SFX.drop();
          const s = G.sel;
          const t = b.dataset.t3;
          _lastTest3 = t;
          const R = LAB3[s][t];
          const vis = KARBON_VIS[R.v] || {};
          if (vis.liq) $('#liq3').setAttribute('fill', vis.liq);
          $('#cloud3').setAttribute('opacity', vis.cloud ? 0.85 : 0);
          $('#out3').innerHTML = `<b>${TESTS3.find(x => x[0] === t)[1]} + ${LAB3[s].short}:</b> ${R.r}.<div class="c2-eq-trace mono">⚗️ ${R.eq}</div>`;
          const mw = $('#molWrap3');
          if (mw && _labMolMode3) {
            mw.hidden = false;
            mw.innerHTML = renderMicroView3(s, t);
          }
          G.lab[s] = G.lab[s] || {};
          if (!G.lab[s][t]) {
            G.lab[s][t] = true;
            add(2);
            unlockNote('senyawa_karbon');
            if (LABCARD3[s]) addEv(LABCARD3[s], true);
          }
          touch();
          drawTable();
        };
      });
      if ($('#molWrap3') && _labMolMode3) {
        $('#molWrap3').hidden = false;
        $('#molWrap3').innerHTML = renderMicroView3(G.sel, _lastTest3);
      }
      drawTable();
    };
    drawLab();
  }

  /* ---------- NOTEBOOK KASUS 3 ---------- */
  function openNotebook3() {
    const body = `
      <div style="font-family:var(--f-mono);font-size:.8rem;color:var(--muted);letter-spacing:.08em;margin-bottom:12px">
        NOTEBOOK KIMIA — KESETIMBANGAN &amp; SENYAWA KARBON
      </div>
      <div class="c2-nb-grid">
        <div class="c2-nb-card">
          <div class="c2-nb-title">⚖️ 1. Kesetimbangan Dinamis &amp; Kc</div>
          <p>Laju reaksi maju sama dengan laju reaksi balik. Zat padat murni (s) &amp; cairan murni (l) tidak dimasukkan ke rumus Kc.</p>
          <div class="c2-nb-code">Kc = [Produk]^koef / [Reaktan]^koef · Kp = Kc(RT)^Δn</div>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">🔄 2. Asas Le Chatelier</div>
          <p>• Reaktan ditambah → geser kanan<br>• Tekanan naik → mol gas lebih sedikit<br>• Suhu naik (eksoterm) → geser kiri<br>• Katalis → mempercepat saja, tidak menggeser</p>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">📊 3. Derajat Disosiasi (α)</div>
          <p>Menunjukkan fraksi zat mula-mula yang bereaksi hingga keadaan setimbang.</p>
          <div class="c2-nb-code">α = (mol bereaksi / mol mula-mula) · α% = α × 100%</div>
        </div>
        <div class="c2-nb-card">
          <div class="c2-nb-title">🧪 4. Alkana vs Alkena &amp; Gugus Fungsi</div>
          <p>• <b>Alkena (C=C):</b> Melunturkan cokelat Air Bromin (Br₂) lewat adisi.<br>• <b>Alkana (C−C):</b> Tidak melunturkan Br₂ di tempat gelap.<br>• <b>Ester (−COO−):</b> Harum buah, dari asam karboksilat + alkohol.</p>
        </div>
      </div>
    `;
    const footer = `
      <a class="btn primary" href="/materi.html?topik=kesetimbangan" target="_blank" rel="noopener">📚 Buka Materi Kesetimbangan Lengkap ↗</a>
      <button class="btn" id="nbClose3">Tutup</button>
    `;
    modal('📓 Notebook Kimia — Kesetimbangan &amp; Karbon', body, footer, 'wide');
    const nbClose3 = $('#nbClose3');
    if (nbClose3) nbClose3.onclick = closeModal;
  }

  /* ---------- ACTION ROUTER ---------- */
  function act3(id) {
    G.seen[id] = 1;
    save();
    switch (id) {
      case 'canvas_vermilion': openCanvasGame(); break;
      case 'ester_kettle': openEsterKettleGame(); break;
      case 'lechatelier_board': openLeChatelierBoard(); break;
      case 'rack_karbon': openCarbonRackGame(); break;
      case 'freezer_chamber': openFreezerLogGame(); break;
      case 'drum_karbon':
        addEv('ev3_hydro_log');
        if (!G.samples.includes('s4')) {
          addSample('s4');
          modal('Drum Pelarut Hidrokarbon', '<p>Drum berlabel <b>Heksana (C₆H₁₄) — Alkana Jenuh</b> milik Reno untuk membersihkan kuas. Kamu mengambil sampel pembanding S4.</p><div class="fb ok">✔ Sampel S4 masuk ke rak lab.</div>');
        } else {
          viewEv('ev3_hydro_log');
        }
        break;
      case 'karbon_bench': openLab3(); break;
      case 'safe3':
        if (G.lock) { addEv('ev3_ledger', true); viewEv('ev3_ledger'); }
        else openLock3();
        break;
      case 'darma': talk('darma'); break;
      case 'sinta': talk('sinta'); break;
      case 'reno': talk('reno'); break;
    }
  }

  function intro3() {
    const u = Auth.getCurrentUser();
    const userName = u && u.name ? u.name : 'Investigator';
    sequence(
      [
        ['narr', 'Narasi', '', `Stempel “Merah Vermilion — Sintesis HgS” membawa Anda, ${userName}, ke Atelier Pigmen milik Pak Darma. Menjelang inspeksi museum, kanvas utama rusak berbau pelarut tajam dan pigmen HgS asli diduga ditukar!`],
        ['narr', 'Narasi', '', `Gunakan uji spektrum kanvas, reaksi kesetimbangan (Kc, Kp, α, Le Chatelier), serta uji senyawa karbon (Air Bromin Br₂ & gugus fungsi) untuk meringkus pelakunya.`]
      ],
      () => {
        addEv('ev3_brief', true);
        ['p_darma', 'p_sinta', 'p_reno'].forEach(p => addEv(p, true));
        toast('Mandat Kasus 3 dan profil saksi masuk inventaris');
        renderScene();
        showRoamingPulse(`Kasus 3 Dimulai — Selamat menyelidiki, ${userName}!`);
      }
    );
  }

  window.CASE3 = {
    caseId: 3,
    title: 'Kasus 3: Merah Vermilion',
    subtitle: 'THE CHEMYSTERY · KASUS 3: MERAH VERMILION',
    defaultScene: 'atelier_pigmen',
    defaultNotes: ['kesetimbangan_dasar'],
    learned: [
      'Kesetimbangan dinamis, rumus Kc (tanpa padatan/cairan murni), dan Kp = Kc(RT)^Δn',
      'Asas Le Chatelier (pengaruh konsentrasi, tekanan/volume, suhu, dan katalis)',
      'Perhitungan derajat disosiasi (α)',
      'Uji pembeda hidrokarbon Alkena (C=C) vs Alkana (C−C) menggunakan Air Bromin (Br₂)',
      'Identifikasi gugus fungsi Alkohol (−OH), Asam Karboksilat (−COOH), dan Ester (−COO−)'
    ],
    nextTeaseTitle: 'Penutup Seri Investigasi',
    nextTeaseBody:
      'Ketiga kasus utama SMA Arkana & Atelier Vermilion telah terpecahkan tuntas dengan ilmu kimia forensik: Asam-Basa, Redoks & Sel Volta, serta Kesetimbangan & Senyawa Karbon.',
    SCENES: SCENES3,
    PEOPLE: PEOPLE3,
    TALK: TALK3,
    ST: ST3,
    LAB: LAB3,
    TESTS: TESTS3,
    LABCARD: LABCARD3,
    NOTES: NOTES3,
    EV: EV3,
    LINKS: LINKS3,
    OBJ: OBJ3,
    ACH: ACH3,
    Q: Q3,
    STRONG: STRONG3,
    ENDINGS: ENDINGS3,
    DEDUCE_HINTS: HINTS_DEDUCE3,
    evInfo: evInfo3,
    decor: decor3,
    person: person3,
    portrait: portrait3,
    act: act3,
    openLab: openLab3,
    openNotebook: openNotebook3,
    intro: intro3
  };
})();
