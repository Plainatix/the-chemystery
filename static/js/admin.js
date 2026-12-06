/* ===================== ADMIN DASHBOARD: PEMANTAUAN PROGRES SISWA ===================== */
window.Admin = {
  activeFilter: 'all',
  classFilter: 'all',
  searchQuery: '',

  render: async function() {
    const adminScreen = document.querySelector('#admin');
    if (!adminScreen) return;

    const currentUser = Auth.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
      toast('Akses khusus Guru / Administrator.');
      window.showMenu();
      return;
    }

    const allUsers = await Auth.fetchAllUsers();
    // Khusus memantau siswa (user), tetapi tetap mencatat admin jika ada
    const statsList = allUsers.map(u => ({
      user: u,
      stats: Auth.getUserStats(u.username)
    }));

    // Hitung ringkasan progres siswa
    const studentStats = statsList.filter(s => s.user.role === 'user');
    const totalStudents = studentStats.length;
    const completedStudents = studentStats.filter(s => s.stats.done).length;
    const activeStudents = studentStats.filter(s => s.stats.started && !s.stats.done).length;
    const notStartedStudents = studentStats.filter(s => !s.stats.started).length;
    const studentScores = studentStats.map(s => s.stats.score);
    const avgScore = totalStudents > 0 ? Math.round(studentScores.reduce((a, b) => a + b, 0) / totalStudents) : 0;
    const topScore = Math.max(0, ...studentScores);

    // Dapatkan daftar yang telah difilter dan diurutkan secara abjad/kelas alami
    const filtered = this.getFilteredAndSortedList(statsList);
    const scopeStudents = (this.classFilter && this.classFilter !== 'all')
      ? studentStats.filter(s => s.user.kelas === this.classFilter)
      : studentStats;
    const conceptReport = this.computeConceptAnalytics(scopeStudents);

    // Daftar kelas unik dari sistem untuk filter
    const kelasOptions = window.KELAS_OPTIONS || [
      '10A','10B','10C','10D','10E','10F','10G','10H','10I','10J','10K',
      '11A','11B','11C','11D','11E','11F','11G','11H','11I','11J','11K',
      '12A','12B','12C','12D','12E','12F','12G','12H','12I','12J'
    ];

    adminScreen.innerHTML = `
      <div class="admin-wrap">
        <header class="admin-header">
          <div class="admin-brand">
            <span class="eyebrow">Panel Pengawasan Guru &amp; Administrator</span>
            <h2><small>THE</small> <em>CHEM</em>YSTERY <span class="badge-role">PEMANTAUAN SISWA</span></h2>
            <p class="admin-brand-desc">Memantau capaian belajar, rekam jejak investigasi, dan pemahaman kimia forensik siswa secara real-time.</p>
          </div>
          <div class="admin-nav-actions">
            <button class="btn sm ghost" id="bAdminRefresh" title="Muat Ulang Data dari MongoDB">🔄 Segarkan</button>
            <button class="btn sm primary" id="bAdminAddUser">+ Tambah Akun</button>
            <button class="btn sm ghost" id="bAdminExport">📥 Unduh Laporan (JSON)</button>
            <button class="btn sm" id="bAdminLogout" style="border-color:var(--bad);color:var(--bad)">Keluar (Logout)</button>
          </div>
        </header>

        <!-- Kartu Metrik Ringkasan Progres Siswa -->
        <div class="admin-metrics-grid">
          <div class="metric-card">
            <div class="metric-label">Total Siswa Terdaftar</div>
            <div class="metric-value">${totalStudents} <span class="metric-unit">Siswa</span></div>
            <div class="metric-sub">${activeStudents} Siswa sedang aktif menyelidiki</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Kasus Diselesaikan</div>
            <div class="metric-value" style="color:var(--good)">${completedStudents}</div>
            <div class="metric-sub">${notStartedStudents} Siswa belum memulai</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Rata-rata Skor Siswa</div>
            <div class="metric-value" style="color:var(--gold)">${avgScore}</div>
            <div class="metric-sub">Skor tertinggi: ${topScore} poin</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Ketuntasan Kasus (Selesai)</div>
            <div class="metric-value" style="color:var(--teal)">${totalStudents > 0 ? Math.round((completedStudents / totalStudents) * 100) : 0}%</div>
            <div class="metric-sub">${completedStudents} dari ${totalStudents} siswa menyelesaikan Kasus 1</div>
          </div>
        </div>

        <!-- Analitik Miskonsepsi & Penguasaan Konsep Kimia -->
        <section class="admin-concept-panel" aria-label="Analitik Miskonsepsi Konsep Kimia">
          <div class="admin-concept-head">
            <div>
              <h3 style="margin:0;color:var(--gold);font-size:1.05rem">🔬 Analitik Penguasaan &amp; Miskonsepsi Konsep Kimia</h3>
              <p style="margin:2px 0 0;font-size:.8rem;color:var(--muted)">
                Cakupan: <b>${this.classFilter === 'all' ? 'Semua Kelas' : 'Kelas ' + this.classFilter}</b> (${scopeStudents.length} siswa)
              </p>
            </div>
            ${conceptReport.topWeak ? `
              <span class="pill" style="background:rgba(232,107,124,.16);border-color:var(--bad);color:#ffd5dc">
                ⚠️ Rawan Miskonsepsi: ${conceptReport.topWeak.label} (${conceptReport.topWeak.mistakes} salah)
              </span>
            ` : `<span class="pill on">✔ Belum ada miskonsepsi menonjol</span>`}
          </div>
          <div class="admin-concept-grid">
            ${conceptReport.topics.map(tp => {
              const barColor = tp.masteryPct >= 70 ? 'var(--good)' : tp.masteryPct >= 40 ? 'var(--gold)' : 'var(--bad)';
              return `
                <div class="admin-concept-card">
                  <div class="admin-concept-top">
                    <span class="admin-concept-case mono">${tp.caseTag}</span>
                    <span class="mono" style="font-size:.74rem;color:${tp.mistakes > 0 ? 'var(--bad)' : 'var(--muted)'}">${tp.mistakes} salah</span>
                  </div>
                  <div class="admin-concept-title">${tp.label}</div>
                  <div class="admin-concept-bar"><span style="width:${tp.masteryPct}%;background:${barColor}"></span></div>
                  <div class="admin-concept-foot mono">
                    <span>Tuntas: ${tp.mastered}/${scopeStudents.length} siswa</span>
                    <b style="color:${barColor}">${tp.masteryPct}%</b>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Toolbar Pencarian & Filter Siswa -->
        <div class="admin-toolbar">
          <div class="search-box">
            <input type="text" id="adminSearchInput" placeholder="Cari nama, username, atau kelas..." value="${this.searchQuery}">
            <button class="btn sm ghost" id="bClearSearch" style="${this.searchQuery ? '' : 'display:none'}">✕</button>
          </div>
          <div class="admin-class-filter-box">
            <label for="adminClassFilter" style="font-size:.82rem;color:var(--muted);white-space:nowrap">Filter Kelas:</label>
            <select id="adminClassFilter" class="admin-class-select">
              <option value="all" ${this.classFilter === 'all' ? 'selected' : ''}>Semua Kelas</option>
              ${kelasOptions.map(k => `<option value="${k}" ${this.classFilter === k ? 'selected' : ''}>Kelas ${k}</option>`).join('')}
            </select>
          </div>
          <div class="filter-tabs">
            <button class="filter-btn ${this.activeFilter === 'all' ? 'active' : ''}" data-filter="all">Semua Akun (${allUsers.length})</button>
            <button class="filter-btn ${this.activeFilter === 'students' ? 'active' : ''}" data-filter="students">Khusus Siswa (${totalStudents})</button>
            <button class="filter-btn ${this.activeFilter === 'done' ? 'active' : ''}" data-filter="done">Kasus Tuntas (${completedStudents})</button>
            <button class="filter-btn ${this.activeFilter === 'active' ? 'active' : ''}" data-filter="active">Sedang Investigasi (${activeStudents})</button>
            <button class="filter-btn ${this.activeFilter === 'not_started' ? 'active' : ''}" data-filter="not_started">Belum Mulai (${notStartedStudents})</button>
          </div>
        </div>

        <!-- Tabel Pemantauan Progres Siswa -->
        <div class="admin-table-container">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Nama Siswa / Pengguna</th>
                <th>Kelas</th>
                <th>Peran</th>
                <th>Status Investigasi</th>
                <th>Skor &amp; Peringkat</th>
                <th>Progres Penyelidikan (K1 &amp; K2)</th>
                <th>Aktivitas Terakhir</th>
                <th>Aksi Pengawasan</th>
              </tr>
            </thead>
            <tbody id="adminTableBody">
              ${filtered.length ? filtered.map(item => this.renderTableRow(item)).join('') : `
                <tr>
                  <td colspan="8" style="text-align:center;padding:36px;color:var(--muted)">
                    Tidak ada siswa atau akun yang sesuai dengan filter pencarian dan kelas saat ini.
                  </td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    `;

    this.bindEvents(adminScreen);
  },

  computeConceptAnalytics: function(studentItems) {
    const specs = [
      { key: 'struktur_atom', caseTag: 'K1', label: 'Struktur Atom & Elektron Valensi', check: (s1) => !!(s1 && s1.lock) },
      { key: 'pengendapan', caseTag: 'K1', label: 'Asam-Basa & Pengendapan Ion', check: (s1) => !!(s1 && s1.ion) },
      { key: 'titrasi_stoik', caseTag: 'K1', label: 'Titrasi & Stoikiometri Diprotik', check: (s1) => !!(s1 && s1.calc && s1.calc.s2) },
      { key: 'redoks_biloks', caseTag: 'K2', label: 'Biloks & Penyetaraan Redoks', check: (_1, s2) => !!(s2 && s2.ion) },
      { key: 'sel_volta', caseTag: 'K2', label: 'Sel Volta & Potensial Standar E°', check: (_1, s2) => !!(s2 && s2.calc && s2.calc.volta) },
      { key: 'kesetimbangan_kc', caseTag: 'K3', label: 'Tetapan Kesetimbangan (Kc, Kp, α)', check: (_1, _2, s3) => !!(s3 && s3.calc && s3.calc.eq) },
      { key: 'le_chatelier', caseTag: 'K3', label: 'Pergeseran Asas Le Chatelier', check: (_1, _2, s3) => !!(s3 && s3.c3_leChatelierDone) },
      { key: 'senyawa_karbon', caseTag: 'K3', label: 'Hidrokarbon & Gugus Fungsi Karbon', check: (_1, _2, s3) => !!(s3 && s3.c3_carbonSorted) }
    ];

    const total = studentItems.length;
    const topics = specs.map(sp => {
      let mastered = 0;
      let mistakes = 0;
      studentItems.forEach(({ user }) => {
        const raw = Auth.getUserSaveData(user.username);
        const s1 = Auth.extractCaseSave(raw, 1);
        const s2 = Auth.extractCaseSave(raw, 2);
        const s3 = Auth.extractCaseSave(raw, 3);
        const doneByFlag = sp.check(s1, s2, s3);
        const doneByMastery = [s1, s2, s3].some(cs => cs && cs.topicMastery && cs.topicMastery[sp.key]);
        if (doneByFlag || doneByMastery) mastered += 1;
        [s1, s2, s3].forEach(cs => {
          if (cs && cs.topicMistakes && typeof cs.topicMistakes[sp.key] === 'number') {
            mistakes += cs.topicMistakes[sp.key];
          }
        });
      });
      const masteryPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      return { ...sp, mastered, mistakes, masteryPct };
    });

    const withMistakes = topics.filter(t => t.mistakes > 0).sort((a, b) => b.mistakes - a.mistakes);
    return { topics, topWeak: withMistakes[0] || null };
  },

  getFilteredAndSortedList: function(statsList) {
    let filtered = statsList;
    if (this.activeFilter === 'students') {
      filtered = filtered.filter(s => s.user.role === 'user');
    } else if (this.activeFilter === 'done') {
      filtered = filtered.filter(s => s.stats.done);
    } else if (this.activeFilter === 'active') {
      filtered = filtered.filter(s => s.user.role === 'user' && s.stats.started && !s.stats.done);
    } else if (this.activeFilter === 'not_started') {
      filtered = filtered.filter(s => s.user.role === 'user' && !s.stats.started);
    }

    // Filter berdasarkan kelas
    if (this.classFilter && this.classFilter !== 'all') {
      filtered = filtered.filter(s => s.user.kelas === this.classFilter);
    }

    // Filter berdasarkan pencarian nama, username, atau kelas
    if (this.searchQuery) {
      const q = this.searchQuery.trim().toLowerCase();
      filtered = filtered.filter(s =>
        s.user.username.toLowerCase().includes(q) ||
        (s.user.name && s.user.name.toLowerCase().includes(q)) ||
        (s.user.kelas && s.user.kelas.toLowerCase().includes(q))
      );
    }

    // Urutkan siswa berdasarkan kelas secara abjad alami (10A..10K, 11A..11K, 12A..12J) lalu berdasarkan nama
    filtered.sort((a, b) => {
      const isAAdmin = a.user.role === 'admin';
      const isBAdmin = b.user.role === 'admin';
      if (isAAdmin && !isBAdmin) return -1;
      if (!isAAdmin && isBAdmin) return 1;

      const ka = (a.user.kelas || '').trim();
      const kb = (b.user.kelas || '').trim();

      if (ka !== kb) {
        if (!ka) return 1;
        if (!kb) return -1;
        return ka.localeCompare(kb, undefined, { numeric: true, sensitivity: 'base' });
      }

      const na = (a.user.name || '').trim();
      const nb = (b.user.name || '').trim();
      return na.localeCompare(nb, undefined, { sensitivity: 'base' });
    });

    return filtered;
  },

  updateTable: function() {
    const adminScreen = document.querySelector('#admin');
    if (!adminScreen) return;
    const tbody = adminScreen.querySelector('#adminTableBody');
    if (!tbody) return;

    const allUsers = Auth.getAllUsers();
    const statsList = allUsers.map(u => ({
      user: u,
      stats: Auth.getUserStats(u.username)
    }));

    const filtered = this.getFilteredAndSortedList(statsList);

    if (filtered.length) {
      tbody.innerHTML = filtered.map(item => this.renderTableRow(item)).join('');
    } else {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center;padding:36px;color:var(--muted)">
            Tidak ada siswa atau akun yang sesuai dengan filter pencarian dan kelas saat ini.
          </td>
        </tr>
      `;
    }

    const clearBtn = adminScreen.querySelector('#bClearSearch');
    if (clearBtn) {
      clearBtn.style.display = this.searchQuery ? 'inline-flex' : 'none';
    }
  },

  renderTableRow: function(item) {
    const { user, stats } = item;
    const isCurrentAdmin = Auth.getCurrentUser() && Auth.getCurrentUser().username === user.username;
    const isMasterAdmin = user.username.toLowerCase() === 'admin';
    const isAdmin = user.role === 'admin';

    let statusBadgeClass = 'badge-pending';
    if (isAdmin) {
      statusBadgeClass = 'badge-active';
    } else if (stats.done) {
      statusBadgeClass = stats.ending === 'sempurna' ? 'badge-perfect' : 'badge-done';
    } else if (stats.started) {
      statusBadgeClass = 'badge-active';
    }

    const regDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }) : '-';
    const lastActive = user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('id-ID', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' }) : 'Belum pernah';

    return `
      <tr>
        <td>
          <div class="user-cell">
            <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
            <div>
              <div class="user-fullname">${user.name}</div>
              <div class="user-username">@${user.username}</div>
            </div>
          </div>
        </td>
        <td>
          <span class="pill" style="font-family:var(--f-mono);font-size:.8rem;font-weight:600;color:var(--gold);border-color:rgba(216,178,104,.3)">
            ${user.kelas ? 'Kelas ' + user.kelas : (isAdmin ? 'Guru / Admin' : '—')}
          </span>
        </td>
        <td>
          <span class="role-pill ${isAdmin ? 'role-admin' : 'role-user'}">${isAdmin ? 'GURU / ADMIN' : 'SISWA'}</span>
        </td>
        <td>
          <span class="status-badge ${statusBadgeClass}" ${isAdmin ? 'style="border-color:var(--teal);color:var(--teal);background:rgba(82,184,172,.12)"' : ''}>
            ${isAdmin ? 'Memantau Siswa (Pengawas)' : stats.status}
          </span>
          ${!isAdmin && stats.ending ? `<div class="status-sub">Hasil Deduksi: <b>${stats.endingText}</b></div>` : ''}
        </td>
        <td>
          ${isAdmin ? `
            <div class="mono" style="font-weight:700;color:var(--teal);font-size:.9rem">Pengawas</div>
            <div class="mono" style="font-size:.72rem;color:var(--muted)">Mode Pemantauan</div>
          ` : `
            <div class="mono" style="font-weight:700;color:var(--gold);font-size:.95rem">${stats.score} Poin</div>
            <div class="mono" style="font-size:.72rem;color:var(--muted)">${stats.rank}</div>
          `}
        </td>
        <td>
          ${isAdmin ? `
            <div style="font-size:.82rem;color:var(--muted);font-style:italic">Tidak Bermain (Khusus Mengawasi Progres Siswa)</div>
          ` : `
            <div class="progress-bars-summary">
              <span><b>K1:</b> ${stats.case1 ? `${stats.case1.score}pt (${stats.case1.linksCount}/10)` : '—'}</span> ·
              <span><b>K2:</b> ${stats.case2 && stats.case2.started ? `${stats.case2.score}pt (${stats.case2.linksCount}/10)` : 'Belum'}</span> ·
              <span><b>K3:</b> ${stats.case3 && stats.case3.started ? `${stats.case3.score}pt (${stats.case3.linksCount}/10)` : 'Belum'}</span>
            </div>
            <div class="progress-mini-bar">
              <div class="progress-mini-fill" style="width:${Math.min(100, (stats.invCount / 7 * 30 + stats.linksCount / 6 * 40 + (stats.done ? 30 : 0)))}%"></div>
            </div>
          `}
        </td>
        <td>
          <div class="mono" style="font-size:.76rem">${lastActive}</div>
          <div class="mono" style="font-size:.68rem;color:var(--muted)">Terdaftar: ${regDate}</div>
        </td>
        <td>
          <div class="row-actions">
            ${isAdmin ? `
              <span class="pill" style="font-size:.72rem;border-color:var(--teal);color:var(--teal);padding:4px 8px">Mode Pengawas</span>
            ` : `
              <button class="btn sm" onclick="Admin.viewUserDetail('${user.username}')" title="Tinjau Rekam Jejak Siswa">🔍 Pantau</button>
              <button class="btn sm ghost" onclick="Admin.confirmReset('${user.username}')" title="Reset Kasus Siswa untuk Mengulang" ${!stats.started ? 'disabled' : ''}>🔄 Reset</button>
            `}
            ${!isMasterAdmin && !isCurrentAdmin ? `
              <button class="btn sm" onclick="Admin.confirmDelete('${user.username}')" style="border-color:var(--bad);color:var(--bad)" title="Hapus Akun">Hapus</button>
            ` : ''}
          </div>
        </td>
      </tr>
    `;
  },

  bindEvents: function(container) {
    const bRefresh = container.querySelector('#bAdminRefresh');
    if (bRefresh) bRefresh.onclick = async () => {
      bRefresh.disabled = true;
      await this.render();
      toast('Data disegarkan dari database MongoDB.');
    };

    const bAdd = container.querySelector('#bAdminAddUser');
    if (bAdd) bAdd.onclick = () => this.showAddUserModal();

    const bExport = container.querySelector('#bAdminExport');
    if (bExport) bExport.onclick = async () => await Auth.exportAllData();

    const bLogout = container.querySelector('#bAdminLogout');
    if (bLogout) bLogout.onclick = async () => await Auth.logout();

    const searchInput = container.querySelector('#adminSearchInput');
    if (searchInput) {
      searchInput.oninput = (e) => {
        this.searchQuery = e.target.value;
        this.updateTable();
      };
    }

    const classFilter = container.querySelector('#adminClassFilter');
    if (classFilter) {
      classFilter.onchange = (e) => {
        this.classFilter = e.target.value;
        this.updateTable();
      };
    }

    const bClear = container.querySelector('#bClearSearch');
    if (bClear) {
      bClear.onclick = () => {
        this.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        this.updateTable();
      };
    }

    container.querySelectorAll('.filter-btn').forEach(btn => {
      btn.onclick = () => {
        this.activeFilter = btn.dataset.filter;
        container.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.filter === this.activeFilter);
        });
        this.updateTable();
      };
    });
  },

  viewUserDetail: function(username) {
    const accs = Auth.getAllUsers();
    const user = accs.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user) return;

    if (user.role === 'admin') {
      modal('Akun Pengawas / Guru', `
        <div style="padding:18px;text-align:center">
          <p style="font-size:1.15rem;color:var(--cream);margin-bottom:8px"><b>${user.name}</b> (@${user.username})</p>
          <span class="role-pill role-admin" style="margin-bottom:14px;display:inline-block">GURU / PENGAWAS</span>
          <p style="color:var(--muted);line-height:1.6;font-size:.92rem;margin-top:10px">Akun ini memiliki hak akses sebagai Guru / Administrator yang bertugas memantau seluruh proses pembelajaran dan kemajuan investigasi forensik siswa. Akun ini tidak memainkan kasus investigasi permainan.</p>
        </div>
      `, '', 'modal-sm');
      return;
    }

    const stats = Auth.getUserStats(username);
    const renderCaseSection = (caseId, cStats, cfg) => {
      const save = cStats ? cStats.rawSave : null;
      const evFn = cfg && cfg.evInfo ? cfg.evInfo : (id => ({ title: id, sub: '' }));
      const labMap = cfg && cfg.LAB ? cfg.LAB : {};
      const linksArr = cfg && cfg.LINKS ? cfg.LINKS : [];
      const linkKeyFn = window.LINKKEY || ((a, b) => [a, b].sort().join('|'));

      let cluesHTML = '<p style="color:var(--muted)">Siswa belum menemukan barang bukti.</p>';
      if (save && save.inv && save.inv.length) {
        window.G = save;
        cluesHTML = `<div class="inv-mini-grid">` + save.inv.map(id => {
          const info = evFn(id);
          return `<div class="item mini"><small>${info.sub || 'Bukti'}</small><b>${info.title}</b></div>`;
        }).join('') + `</div>`;
      }

      let samplesHTML = '<p style="color:var(--muted)">Siswa belum mengumpulkan sampel kimia.</p>';
      if (save && save.samples && save.samples.length) {
        samplesHTML = `<div class="samples-pill-list">` + save.samples.map(s => {
          const labItem = labMap[s] ? labMap[s].name : s;
          return `<span class="pill on">${s.toUpperCase()}: ${labItem}</span>`;
        }).join(' ') + `</div>`;
      }

      let boardLinksHTML = '<p style="color:var(--muted)">Belum ada teori sebab-akibat yang berhasil dibuktikan di papan bukti.</p>';
      if (save && save.links && save.links.length) {
        boardLinksHTML = `<ul class="links-audit-list">` + save.links.map(k => {
          const l = linksArr.find(x => linkKeyFn(...x[0]) === k);
          return `<li><b>${k}</b>: ${l ? l[1] : 'Tautan terverifikasi'}</li>`;
        }).join('') + `</ul>`;
      }

      return `
        <div class="box" style="margin-top:14px;border-color:rgba(216,178,104,.28)">
          <h4 style="color:var(--gold);margin-bottom:8px">${cfg ? cfg.title : 'Kasus ' + caseId} — <b>${cStats.status}</b> (${cStats.score} Poin · ${cStats.rank})</h4>
          <div class="audit-grid-metrics">
            <div class="box">
              <h4>Bukti Ditemukan (${cStats.invCount}/7)</h4>
              ${cluesHTML}
            </div>
            <div class="box">
              <h4>Sampel Kimia (${cStats.samplesCount}/4)</h4>
              ${samplesHTML}
            </div>
          </div>
          <div class="box" style="margin-top:10px">
            <h4>Teori Papan Bukti (${cStats.linksCount}/10)</h4>
            ${boardLinksHTML}
          </div>
          <p class="mono" style="font-size:.8rem;color:var(--muted);margin-top:8px;margin-bottom:0">
            Ending: <b>${cStats.endingText}</b> · Petunjuk: <b>${cStats.hintsUsed}</b> · Percobaan Dakwaan: <b>${cStats.tries}</b>
          </p>
        </div>
      `;
    };

    const modalBody = `
      <div class="user-audit-detail">
        <div class="audit-profile-header">
          <div class="audit-avatar">${user.name.charAt(0).toUpperCase()}</div>
          <div class="audit-meta">
            <h3>${user.name} <small class="mono">(@${user.username})</small></h3>
            <p class="mono" style="font-size:.82rem;color:var(--muted)">
              Kelas: <b style="color:var(--gold)">${user.kelas ? 'Kelas ' + user.kelas : '—'}</b> · Peran: <b>${user.role === 'admin' ? 'Guru / Administrator' : 'Siswa Investigator'}</b> · Terdaftar: ${user.createdAt ? new Date(user.createdAt).toLocaleString('id-ID') : '-'}
            </p>
            <p class="mono" style="font-size:.82rem;color:var(--gold)">Skor Terbaik: <b>${stats.score} Poin</b> · Total Gabungan: <b>${stats.totalScore || stats.score} Poin</b> · Peringkat: <b>${stats.rank}</b></p>
          </div>
        </div>
        ${renderCaseSection(1, stats.case1, window.CASE1)}
        ${renderCaseSection(2, stats.case2, window.CASE2)}
        ${renderCaseSection(3, stats.case3, window.CASE3)}
      </div>
    `;

    modal(`Rekam Jejak Investigasi Siswa: ${user.name}`, modalBody, `
      ${user.role === 'user' ? `<button class="btn sm" onclick="Admin.confirmReset('${user.username}')">Reset Kasus Siswa Ini</button>` : ''}
      <button class="btn sm primary" data-x>Tutup</button>
    `, 'wide');
  },

  showAddUserModal: function() {
    const kelasOptions = window.KELAS_OPTIONS || [
      '10A','10B','10C','10D','10E','10F','10G','10H','10I','10J','10K',
      '11A','11B','11C','11D','11E','11F','11G','11H','11I','11J','11K',
      '12A','12B','12C','12D','12E','12F','12G','12H','12I','12J'
    ];

    const modalBody = `
      <form id="formAddUser" onsubmit="event.preventDefault(); Admin.submitNewUser();">
        <div class="row">
          <label style="flex:1 1 130px">Username:</label>
          <input type="text" id="addUsername" placeholder="cth: siswa_anita / guru_kimia" required style="flex:2 1 200px">
        </div>
        <div class="row">
          <label style="flex:1 1 130px">Nama Lengkap:</label>
          <input type="text" id="addFullName" placeholder="cth: Anita Rahmawati" required style="flex:2 1 200px">
        </div>
        <div class="row">
          <label style="flex:1 1 130px">Peran Akun:</label>
          <select id="addRole" style="flex:2 1 200px" onchange="const rk=document.querySelector('#rowAddKelas');if(rk)rk.style.display=this.value==='admin'?'none':'flex'">
            <option value="user">Siswa (Investigator)</option>
            <option value="admin">Guru / Administrator</option>
          </select>
        </div>
        <div class="row" id="rowAddKelas">
          <label style="flex:1 1 130px">Kelas:</label>
          <select id="addKelas" style="flex:2 1 200px">
            <option value="">— Pilih Kelas —</option>
            ${kelasOptions.map(k => `<option value="${k}">${k}</option>`).join('')}
          </select>
        </div>
        <div class="row">
          <label style="flex:1 1 130px">Kata Sandi:</label>
          <input type="password" id="addPassword" placeholder="Minimal 4 karakter" required style="flex:2 1 200px">
        </div>
        <div id="addUserFeedback" style="margin-top:8px"></div>
      </form>
    `;

    modal('Tambah Akun Baru', modalBody, `
      <button class="btn sm ghost" data-x>Batal</button>
      <button class="btn sm primary" onclick="Admin.submitNewUser()">Simpan Akun</button>
    `);
    if (window.Auth && Auth.attachPasswordToggles) {
      Auth.attachPasswordToggles(document.querySelector('#formAddUser'));
    }
  },

  submitNewUser: async function() {
    const u = document.querySelector('#addUsername').value;
    const n = document.querySelector('#addFullName').value;
    const p = document.querySelector('#addPassword').value;
    const r = document.querySelector('#addRole').value;
    const kEl = document.querySelector('#addKelas');
    const k = (r === 'user' && kEl) ? kEl.value : '';
    const fb = document.querySelector('#addUserFeedback');

    if (r === 'user' && !k) {
      if (fb) fb.innerHTML = '<div class="fb no">Silakan pilih kelas siswa terlebih dahulu.</div>';
      return;
    }

    const res = await Auth.createUserByAdmin(u, n, p, r, k);
    if (!res.ok) {
      if (fb) fb.innerHTML = `<div class="fb no">${res.error}</div>`;
      return;
    }

    toast(`Akun @${u} (${r === 'admin' ? 'Guru' : 'Kelas ' + k}) berhasil dibuat.`);
    closeModal();
    await this.render();
  },

  confirmReset: async function(username) {
    if (confirm(`RESET PROGRES SISWA: Apakah Anda ingin mereset progres penyelidikan siswa @${username}? Seluruh data kasus 1 akan dikembalikan ke awal agar siswa dapat mengulang tugas.`)) {
      await Auth.resetUserProgress(username);
      toast(`Progres siswa @${username} berhasil direset.`);
      closeModal();
      await this.render();
    }
  },

  confirmDelete: async function(username) {
    if (confirm(`HAPUS AKUN: Apakah Anda yakin ingin menghapus akun @${username} secara permanen? Data rekam jejak siswa akan terhapus.`)) {
      const res = await Auth.deleteUser(username);
      if (!res.ok) {
        toast(res.error);
      } else {
        toast(`Akun @${username} telah dihapus.`);
        await this.render();
      }
    }
  }
};
