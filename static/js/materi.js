/* ===================== INTERAKTIF PUSAT MATERI KIMIA ===================== */
(function() {
  const ATOM_NAMES = [
    '', 'Hidrogen (H)', 'Helium (He)', 'Litium (Li)', 'Berilium (Be)', 'Boron (B)', 'Karbon (C)',
    'Nitrogen (N)', 'Oksigen (O)', 'Fluorin (F)', 'Neon (Ne)', 'Natrium (Na)', 'Magnesium (Mg)',
    'Aluminium (Al)', 'Silikon (Si)', 'Fosforus (P)', 'Belerang (S)', 'Klorin (Cl)', 'Argon (Ar)',
    'Kalium (K)', 'Kalsium (Ca)', 'Skandium (Sc)', 'Titanium (Ti)', 'Vanadium (V)', 'Kromium (Cr)',
    'Mangan (Mn)', 'Besi (Fe)', 'Kobalt (Co)', 'Nikel (Ni)', 'Tembaga (Cu)', 'Seng (Zn)',
    'Galium (Ga)', 'Germanium (Ge)', 'Arsenik (As)', 'Selenium (Se)', 'Bromin (Br)', 'Kripton (Kr)'
  ];

  function calcBohr(z) {
    const num = Math.max(1, Math.min(36, Math.round(Number(z) || 1)));
    let shells = [];
    if (num <= 2) {
      shells = [num];
    } else if (num <= 10) {
      shells = [2, num - 2];
    } else if (num <= 18) {
      shells = [2, 8, num - 10];
    } else if (num <= 20) {
      shells = [2, 8, 8, num - 18];
    } else if (num <= 30) {
      // Unsur transisi periode 4 (kulit M terisi bertahap 9..18)
      const val = num === 24 || num === 29 ? 1 : 2;
      shells = [2, 8, num - 10 - val, val];
    } else {
      shells = [2, 8, 18, num - 28];
    }
    const valensi = shells[shells.length - 1];
    const periode = shells.length;
    const isTransisi = num >= 21 && num <= 30;
    const gol = isTransisi
      ? 'Golongan Transisi (B)'
      : (num === 2 ? 'VIIIA (Gas Mulia)' : `${['I','II','III','IV','V','VI','VII','VIII'][valensi - 1]}A`);
    return { num, name: ATOM_NAMES[num] || `Z=${num}`, shells, valensi, periode, gol };
  }

  const VOLTA_E0 = {
    Mg: -2.37, Zn: -0.76, Fe: -0.44, Ni: -0.25, Sn: -0.14, Pb: -0.13, Cu: 0.34, Ag: 0.80
  };

  function bindInteractiveTools(root) {
    if (!root) return;

    // 0. Tabel Periodik Interaktif 118 Unsur
    root.querySelectorAll('[data-tool="periodic-table"]').forEach(el => {
      if (window.renderPeriodicTableWidget) {
        window.renderPeriodicTableWidget(el);
      }
    });

    // 1. Kalkulator Konfigurasi Elektron (Bohr)
    root.querySelectorAll('[data-tool="bohr"]').forEach(box => {
      const inp = box.querySelector('input[type="number"]');
      const out = box.querySelector('[data-out="bohr"]');
      if (!inp || !out) return;
      const update = () => {
        const res = calcBohr(inp.value);
        out.innerHTML = `
          <div><strong>${res.name}</strong> (Z = ${res.num})</div>
          <div>Konfigurasi kulit: <strong>${res.shells.join(' · ')}</strong></div>
          <div>Elektron valensi: <strong>${res.valensi}</strong> · Periode <strong>${res.periode}</strong> · <strong>${res.gol}</strong></div>
        `;
      };
      inp.addEventListener('input', update);
      update();
    });

    // 2. Kalkulator Molaritas & Pengenceran
    root.querySelectorAll('[data-tool="dilution"]').forEach(box => {
      const m1 = box.querySelector('[data-in="m1"]');
      const m2 = box.querySelector('[data-in="m2"]');
      const v2 = box.querySelector('[data-in="v2"]');
      const out = box.querySelector('[data-out="dilution"]');
      if (!m1 || !m2 || !v2 || !out) return;
      const update = () => {
        const a = parseFloat(m1.value) || 0;
        const b = parseFloat(m2.value) || 0;
        const c = parseFloat(v2.value) || 0;
        if (a <= 0 || b <= 0 || c <= 0) {
          out.textContent = 'Masukkan angka positif untuk M₁, M₂, dan V₂.';
          return;
        }
        const v1 = (b * c) / a;
        const nTotal = b * c;
        out.innerHTML = `
          <div>Mol terlarut (n): <strong>${nTotal.toFixed(2).replace('.', ',')} mmol</strong></div>
          <div>Volume stok pekat (V₁ = M₂·V₂ / M₁): <strong>${v1.toFixed(2).replace('.', ',')} mL</strong></div>
          <div>Air (aquades) ditambahkan: <strong>${Math.max(0, c - v1).toFixed(2).replace('.', ',')} mL</strong></div>
        `;
      };
      [m1, m2, v2].forEach(el => el.addEventListener('input', update));
      update();
    });

    // 3. Simulator Mini pH & Titrasi
    root.querySelectorAll('[data-tool="titration"]').forEach(box => {
      const acidSel = box.querySelector('[data-in="acid"]');
      const maIn = box.querySelector('[data-in="ma"]');
      const vaIn = box.querySelector('[data-in="va"]');
      const mbIn = box.querySelector('[data-in="mb"]');
      const out = box.querySelector('[data-out="titration"]');
      if (!acidSel || !maIn || !vaIn || !mbIn || !out) return;
      const update = () => {
        const aVal = acidSel.value === 'h2so4' ? 2 : 1;
        const ma = parseFloat(maIn.value) || 0;
        const va = parseFloat(vaIn.value) || 0;
        const mb = parseFloat(mbIn.value) || 0;
        if (ma <= 0 || va <= 0 || mb <= 0) {
          out.textContent = 'Isi Ma, Va, dan Mb > 0.';
          return;
        }
        const vb = (aVal * ma * va) / mb;
        const hConc = aVal * ma;
        const ph0 = Math.max(0, -Math.log10(hConc));
        out.innerHTML = `
          <div>Valensi asam (a): <strong>${aVal}</strong> · pH awal ≈ <strong>${ph0.toFixed(2).replace('.', ',')}</strong></div>
          <div>Volume titik ekuivalen NaOH (Vb): <strong>${vb.toFixed(2).replace('.', ',')} mL</strong></div>
        `;
      };
      [acidSel, maIn, vaIn, mbIn].forEach(el => el.addEventListener('input', update));
      update();
    });

    // 4. Kalkulator Sel Volta
    root.querySelectorAll('[data-tool="volta"]').forEach(box => {
      const anSel = box.querySelector('[data-in="anode"]');
      const katSel = box.querySelector('[data-in="cathode"]');
      const out = box.querySelector('[data-out="volta"]');
      if (!anSel || !katSel || !out) return;
      const update = () => {
        const a = anSel.value, k = katSel.value;
        const eA = VOLTA_E0[a], eK = VOLTA_E0[k];
        const eSel = eK - eA;
        const spont = eSel > 0;
        out.innerHTML = `
          <div>Notasi Sel: <strong>${a} | ${a}ⁿ⁺ || ${k}ᵐ⁺ | ${k}</strong></div>
          <div>E°sel = (${eK.toFixed(2)}) − (${eA.toFixed(2)}) = <strong style="color:${spont ? 'var(--good)' : 'var(--bad)'}">${eSel >= 0 ? '+' : ''}${eSel.toFixed(2).replace('.', ',')} V</strong> (${spont ? 'Spontan ✔' : 'Tidak Spontan ✘'})</div>
        `;
      };
      anSel.addEventListener('change', update);
      katSel.addEventListener('change', update);
      update();
    });

    // 5. Kalkulator Kc, Kp & Derajat Disosiasi (α)
    root.querySelectorAll('[data-tool="eq"]').forEach(box => {
      const m0 = box.querySelector('[data-in="m0"]');
      const mr = box.querySelector('[data-in="mr"]');
      const out = box.querySelector('[data-out="eq"]');
      if (!m0 || !mr || !out) return;
      const update = () => {
        const init = parseFloat(m0.value) || 0;
        const react = parseFloat(mr.value) || 0;
        if (init <= 0 || react < 0 || react > init) {
          out.textContent = 'Pastikan 0 ≤ mol bereaksi ≤ mol mula-mula (dan mol mula-mula > 0).';
          return;
        }
        const alpha = react / init;
        out.innerHTML = `
          <div>Mol sisa saat setimbang: <strong>${(init - react).toFixed(2).replace('.', ',')} mol</strong></div>
          <div>Derajat Disosiasi (α): <strong>${alpha.toFixed(2).replace('.', ',')}</strong> (<strong>${(alpha * 100).toFixed(1).replace('.', ',')}%</strong>)</div>
        `;
      };
      m0.addEventListener('input', update);
      mr.addEventListener('input', update);
      update();
    });

    // 6. Kalkulator Hukum Faraday I (Elektrolisis)
    root.querySelectorAll('[data-tool="faraday"]').forEach(box => {
      const metalSel = box.querySelector('[data-in="metal"]');
      const ampIn = box.querySelector('[data-in="amp"]');
      const secIn = box.querySelector('[data-in="sec"]');
      const out = box.querySelector('[data-out="faraday"]');
      if (!metalSel || !ampIn || !secIn || !out) return;
      const METALS = {
        Cu: { ar: 63.5, val: 2, label: 'Cu (Ar=63,5, biloks=+2)' },
        Ag: { ar: 108, val: 1, label: 'Ag (Ar=108, biloks=+1)' },
        Zn: { ar: 65, val: 2, label: 'Zn (Ar=65, biloks=+2)' },
        Al: { ar: 27, val: 3, label: 'Al (Ar=27, biloks=+3)' }
      };
      const update = () => {
        const m = METALS[metalSel.value] || METALS.Cu;
        const i = parseFloat(ampIn.value) || 0;
        const t = parseFloat(secIn.value) || 0;
        if (i <= 0 || t <= 0) {
          out.textContent = 'Masukkan arus listrik (i > 0) dan waktu (t > 0).';
          return;
        }
        const e = m.ar / m.val;
        const faraday = (i * t) / 96500;
        const w = e * faraday;
        out.innerHTML = `
          <div>Massa ekuivalen (e = Ar / valensi): <strong>${e.toFixed(2).replace('.', ',')}</strong> · Muatan: <strong>${faraday.toFixed(4).replace('.', ',')} F</strong></div>
          <div>Massa endapan di katoda (W = e·i·t / 96500): <strong>${w.toFixed(3).replace('.', ',')} gram ${metalSel.value}</strong></div>
        `;
      };
      [metalSel, ampIn, secIn].forEach(el => el.addEventListener('input', update));
      update();
    });

    // 7. Kalkulator Laju Reaksi & Orde (v = k[A]^x[B]^y)
    root.querySelectorAll('[data-tool="rate"]').forEach(box => {
      const kIn = box.querySelector('[data-in="k"]');
      const aIn = box.querySelector('[data-in="ca"]');
      const xIn = box.querySelector('[data-in="ox"]');
      const bIn = box.querySelector('[data-in="cb"]');
      const yIn = box.querySelector('[data-in="oy"]');
      const out = box.querySelector('[data-out="rate"]');
      if (!kIn || !aIn || !xIn || !bIn || !yIn || !out) return;
      const update = () => {
        const k = parseFloat(kIn.value) || 0;
        const a = parseFloat(aIn.value) || 0;
        const x = parseInt(xIn.value, 10) || 0;
        const b = parseFloat(bIn.value) || 0;
        const y = parseInt(yIn.value, 10) || 0;
        if (k < 0 || a < 0 || b < 0) {
          out.textContent = 'Nilai konstanta dan konsentrasi harus ≥ 0.';
          return;
        }
        const v = k * Math.pow(a, x) * Math.pow(b, y);
        out.innerHTML = `
          <div>Orde total reaksi (x + y): <strong>${x + y}</strong></div>
          <div>Laju reaksi (v = k·[A]<sup>${x}</sup>·[B]<sup>${y}</sup>): <strong>${v.toFixed(4).replace('.', ',')} M/s</strong></div>
        `;
      };
      [kIn, aIn, xIn, bIn, yIn].forEach(el => el.addEventListener('input', update));
      update();
    });

    // 8. Kuis Mini di dalam Materi
    root.querySelectorAll('[data-quiz]').forEach(qBox => {
      const ans = qBox.dataset.quiz;
      const fb = qBox.querySelector('.materi-quiz-fb');
      qBox.querySelectorAll('button[data-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          qBox.querySelectorAll('button[data-opt]').forEach(b => b.classList.remove('is-right', 'is-wrong'));
          const ok = btn.dataset.opt === ans;
          btn.classList.add(ok ? 'is-right' : 'is-wrong');
          if (fb) {
            fb.hidden = false;
            fb.className = `materi-quiz-fb ${ok ? 'is-ok' : 'is-no'}`;
            fb.textContent = ok
              ? `✅ Benar! ${qBox.dataset.exp || ''}`
              : `❌ Kurang tepat. ${qBox.dataset.hint || 'Periksa kembali rumus dan konsep di atas.'}`;
          }
        });
      });
    });
  }

  // Filter Kasus pada Katalog Materi
  const filterBtns = document.querySelectorAll('[data-materi-filter]');
  const cards = document.querySelectorAll('.materi-card[data-case]');
  if (filterBtns.length && cards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.materiFilter;
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        cards.forEach(card => {
          card.hidden = target !== 'all' && card.dataset.case !== target;
        });
      });
    });
  }

  // Mode Presentasi Full-Page: tampilkan seluruh modul berurutan di satu halaman
  const btnAll = document.querySelector('#bMateriFullAll');
  const fullDeck = document.querySelector('#materiFullDeck');
  const catalogGrid = document.querySelector('#materiCatalogGrid');
  if (btnAll && fullDeck) {
    btnAll.addEventListener('click', () => {
      const showingAll = !fullDeck.hidden;
      if (showingAll) {
        fullDeck.hidden = true;
        if (catalogGrid) catalogGrid.hidden = false;
        btnAll.textContent = '📖 Tampilkan Semua Materi (Mode Presentasi)';
      } else {
        if (!fullDeck.dataset.populated) {
          const slugs = [
            'struktur-atom',
            'stoikiometri',
            'titrasi-asam-basa',
            'redoks',
            'sel-volta',
            'elektrolisis-korosi',
            'laju-reaksi',
            'kesetimbangan',
            'senyawa-karbon'
          ];
          slugs.forEach(slug => {
            const tpl = document.querySelector(`#materi-template-${slug}`);
            if (tpl instanceof HTMLTemplateElement) {
              const sectionWrap = document.createElement('div');
              sectionWrap.className = 'materi-full-module';
              sectionWrap.append(tpl.content.cloneNode(true));
              sectionWrap.querySelectorAll('.materi-slide').forEach(s => {
                s.classList.add('is-visible');
                s.classList.remove('is-reveal-pending');
              });
              fullDeck.append(sectionWrap);
            }
          });
          fullDeck.dataset.populated = '1';
          bindInteractiveTools(fullDeck);
        }
        fullDeck.hidden = false;
        if (catalogGrid) catalogGrid.hidden = true;
        btnAll.textContent = '🗂️ Kembali ke Tampilan Kartu Modul';
      }
    });
  }

  // Bind interactive tools inside single-topic detail page if landing.js populated #materiContent
  const detailContent = document.querySelector('#materiContent');
  if (detailContent && detailContent.children.length) {
    bindInteractiveTools(detailContent);
  }
})();
