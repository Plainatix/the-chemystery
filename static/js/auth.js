/* ===================== AUTH & USER MANAGEMENT (MONGODB BACKED) ===================== */
window.KELAS_OPTIONS = [
  '10A','10B','10C','10D','10E','10F','10G','10H','10I','10J','10K',
  '11A','11B','11C','11D','11E','11F','11G','11H','11I','11J','11K',
  '12A','12B','12C','12D','12E','12F','12G','12H','12I','12J'
];

(function() {
  let currentUser = null;
  let currentSaveData = null;
  let allUsersCache = [];
  let initPromise = null;

  function escHtml(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  async function apiRequest(url, options = {}) {
    if (window.location.protocol === 'file:') {
      return {
        httpOk: false,
        ok: false,
        error: 'Halaman dibuka sebagai file lokal. Jalankan server Flask lalu buka http://127.0.0.1:5000.'
      };
    }
    try {
      const res = await fetch(url, {
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        },
        ...options
      });
      const data = await res.json().catch(() => null);
      if (!data || typeof data !== 'object') {
        const msg = res.ok
          ? 'Respons server tidak valid.'
          : res.status === 405
            ? 'Halaman ini sedang dibuka lewat server statis / Live Server (HTTP 405), bukan server Flask. Fitur masuk, daftar akun, dan simpan progres membutuhkan Flask: jalankan app.py lalu buka http://127.0.0.1:5000.'
            : `Server mengembalikan galat HTTP ${res.status}. Pastikan server Flask dan koneksi database berjalan normal.`;
        return {
          httpOk: res.ok,
          status: res.status,
          ok: false,
          error: msg
        };
      }
      return {
        httpOk: res.ok,
        status: res.status,
        ...data
      };
    } catch (err) {
      console.error('API request failed:', url, err);
      return {
        httpOk: false,
        ok: false,
        error: 'Tidak dapat terhubung ke server Flask. Pastikan server app.py berjalan.'
      };
    }
  }

  function attachPasswordToggles(root) {
    const scope = root || document;
    const inputs = scope.querySelectorAll('input[type="password"]');
    const eyeOpen = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
    const eyeOff = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 3.5 3.5"/><path d="M9.9 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.4 4.4"/><path d="M6.6 6.6C4.1 8.3 2 12 2 12s3.5 7 10 7c1.6 0 3-.4 4.3-1"/></svg>';
    inputs.forEach((input) => {
      if (input.closest('.pw-field-wrap')) return;
      const wrap = document.createElement('div');
      wrap.className = 'pw-field-wrap';
      if (input.style.flex) {
        wrap.style.flex = input.style.flex;
        input.style.flex = '';
      }
      input.parentNode.insertBefore(wrap, input);
      wrap.appendChild(input);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pw-toggle';
      btn.setAttribute('aria-label', 'Tampilkan kata sandi');
      btn.setAttribute('aria-pressed', 'false');
      btn.title = 'Tampilkan kata sandi';
      btn.innerHTML = eyeOpen;
      btn.addEventListener('click', () => {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = show ? eyeOff : eyeOpen;
        btn.setAttribute('aria-pressed', String(show));
        const label = show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi';
        btn.setAttribute('aria-label', label);
        btn.title = label;
      });
      wrap.appendChild(btn);
    });
  }

  window.Auth = {
    attachPasswordToggles: attachPasswordToggles,
    init: async function() {
      if (initPromise) return initPromise;
      initPromise = (async () => {
        const res = await apiRequest('/api/auth/me', { method: 'GET' });
        if (res.httpOk && res.ok) {
          currentUser = res.user || null;
          currentSaveData = res.saveData || null;
        } else {
          currentUser = null;
          currentSaveData = null;
        }
        return currentUser;
      })();
      try {
        return await initPromise;
      } finally {
        initPromise = null;
      }
    },

    getCurrentUser: function() {
      return currentUser;
    },

    getCurrentSaveData: function() {
      return currentSaveData;
    },

    setCurrentSaveData: function(saveData) {
      currentSaveData = saveData;
    },

    login: async function(username, password, expectedRole) {
      if (!username || !password) {
        return { ok: false, error: 'Username dan kata sandi wajib diisi.' };
      }
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          username: username,
          password: password,
          expectedRole: expectedRole || null
        })
      });
      if (!res.ok) {
        return { ok: false, error: res.error || 'Gagal masuk ke akun.' };
      }
      currentUser = res.user || null;
      currentSaveData = res.saveData || null;
      return { ok: true, user: currentUser };
    },

    validateRegistration: function({ username, name, password, confirmPassword, kelas }) {
      const rawU = String(username || '');
      const u = rawU.trim().toLowerCase();
      const n = String(name || '').trim();
      const rawP = String(password || '');
      const p = rawP.trim();
      const cp = String(confirmPassword ?? '');
      const k = String(kelas || '').trim().toUpperCase();

      if (!n) {
        return 'Gagal mendaftar: Nama lengkap wajib diisi.';
      }
      if (n.length < 2) {
        return 'Gagal mendaftar: Nama lengkap minimal 2 karakter.';
      }
      if (!u) {
        return 'Gagal mendaftar: Username wajib diisi.';
      }
      if (/\s/.test(rawU.trim())) {
        return 'Gagal mendaftar: Username tidak boleh mengandung spasi.';
      }
      if (u.length < 3) {
        return `Gagal mendaftar: Username terlalu pendek (${u.length} karakter, minimal 3 karakter).`;
      }
      if (u.length > 30) {
        return 'Gagal mendaftar: Username terlalu panjang (maksimal 30 karakter).';
      }
      if (!/^[a-zA-Z0-9_.-]+$/.test(u)) {
        return 'Gagal mendaftar: Username hanya boleh berisi huruf, angka, titik (.), tanda hubung (-), atau garis bawah (_).';
      }
      if (!k) {
        return 'Gagal mendaftar: Silakan pilih kelas terlebih dahulu.';
      }
      if (!window.KELAS_OPTIONS.includes(k)) {
        return 'Gagal mendaftar: Kelas yang dipilih tidak valid.';
      }
      if (!rawP) {
        return 'Gagal mendaftar: Kata sandi wajib diisi.';
      }
      if (rawP !== p) {
        return 'Gagal mendaftar: Kata sandi tidak boleh diawali atau diakhiri spasi.';
      }
      if (p.length < 4) {
        return `Gagal mendaftar: Kata sandi terlalu pendek (${p.length} karakter, minimal 4 karakter).`;
      }
      if (cp !== rawP) {
        return 'Gagal mendaftar: Konfirmasi kata sandi tidak cocok dengan kata sandi.';
      }
      return '';
    },

    register: async function(username, name, password, role = 'user', kelas = '') {
      const res = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          username: username,
          name: name,
          password: password,
          role: role,
          kelas: kelas
        })
      });
      if (!res.ok) {
        return { ok: false, error: res.error || 'Gagal mendaftarkan akun karena kesalahan tak terduga.' };
      }
      currentUser = res.user || null;
      currentSaveData = res.saveData || null;
      return { ok: true, user: currentUser };
    },

    createUserByAdmin: async function(username, name, password, role = 'user', kelas = '') {
      const res = await apiRequest('/api/admin/users', {
        method: 'POST',
        body: JSON.stringify({
          username: username,
          name: name,
          password: password,
          role: role,
          kelas: kelas
        })
      });
      if (!res.ok) {
        return { ok: false, error: res.error || 'Gagal membuat akun baru.' };
      }
      if (res.user) {
        allUsersCache.push({ ...res.user, saveData: res.saveData || null });
      }
      return { ok: true, user: res.user };
    },

    logout: async function() {
      await apiRequest('/api/auth/logout', { method: 'POST' });
      currentUser = null;
      currentSaveData = null;
      allUsersCache = [];
      if (window.G) window.G = null;
      if (window.updateMenuUserChip) window.updateMenuUserChip();
      if (window.showMenu) window.showMenu();
      if (window.toast) window.toast('Anda telah keluar dari akun.');
    },

    saveProgress: async function(saveData) {
      currentSaveData = saveData;
      if (!currentUser || currentUser.role === 'admin') {
        return false;
      }
      const res = await apiRequest('/api/save', {
        method: 'PUT',
        keepalive: true,
        body: JSON.stringify({ saveData: saveData })
      });
      return !!res.ok;
    },

    fetchAllUsers: async function() {
      const res = await apiRequest('/api/admin/users', { method: 'GET' });
      if (res.ok && Array.isArray(res.users)) {
        allUsersCache = res.users;
      }
      return allUsersCache;
    },

    getAllUsers: function() {
      return allUsersCache;
    },

    getUserSaveKey: function(username) {
      return 'chemystery_save_' + (username || 'guest').toLowerCase();
    },

    getUserSaveData: function(username) {
      const target = (username || '').toLowerCase();
      if (currentUser && currentUser.username.toLowerCase() === target) {
        return currentSaveData;
      }
      const found = allUsersCache.find(u => u.username.toLowerCase() === target);
      return found ? (found.saveData || null) : null;
    },

    extractCaseSave: function(rawRoot, caseId) {
      if (!rawRoot || typeof rawRoot !== 'object') return null;
      const cid = (caseId === 2 || caseId === 3) ? caseId : 1;
      if ('case1' in rawRoot || 'case2' in rawRoot || 'case3' in rawRoot) {
        return rawRoot['case' + cid] || null;
      }
      return cid === 1 ? rawRoot : null;
    },

    computeCaseStats: function(save, defaultSceneName = 'Ruang Baca') {
      if (!save) {
        return {
          started: false,
          score: 0,
          rank: 'Trainee',
          scene: 'Belum Mulai',
          invCount: 0,
          samplesCount: 0,
          testsCount: 0,
          linksCount: 0,
          achCount: 0,
          hintsUsed: 0,
          tries: 0,
          done: false,
          ending: null,
          endingText: 'Belum Selesai',
          status: 'Belum Memulai Kasus',
          rawSave: null
        };
      }

      let r = 'Trainee';
      if (window.RANKS) {
        for (const [s, n] of window.RANKS) {
          if ((save.score || 0) >= s) r = n;
        }
      }

      let labTests = 0;
      if (save.lab && typeof save.lab === 'object') {
        Object.values(save.lab).forEach(tests => {
          if (tests && typeof tests === 'object') {
            labTests += Object.keys(tests).length;
          } else if (tests) {
            labTests += 1;
          }
        });
      }

      let status = 'Sedang Menyelidiki';
      let endingText = 'Belum Selesai';
      if (save.done) {
        if (save.ending === 'sempurna') {
          status = 'Kasus Tuntas Sempurna';
          endingText = 'Sempurna (100%)';
        } else if (save.ending === 'tuntas') {
          status = 'Kasus Tuntas';
          endingText = 'Tuntas';
        } else if (save.ending === 'sebagian') {
          status = 'Tuntas Sebagian';
          endingText = 'Sebagian';
        } else if (save.ending === 'salah') {
          status = 'Salah Tuduh';
          endingText = 'Gagal / Salah';
        } else {
          status = 'Selesai';
          endingText = save.ending || 'Selesai';
        }
      }

      return {
        started: true,
        score: save.score || 0,
        rank: r,
        scene: save.scene || defaultSceneName,
        invCount: (save.inv || []).length,
        samplesCount: (save.samples || []).length,
        testsCount: labTests,
        linksCount: (save.links || []).length,
        achCount: (save.ach || []).length,
        hintsUsed: save.hints || 0,
        tries: save.tries || 0,
        done: !!save.done,
        ending: save.ending || null,
        endingText: endingText,
        status: status,
        rawSave: save
      };
    },

    getUserStats: function(username) {
      const target = (username || '').toLowerCase();
      const foundUser =
        (currentUser && currentUser.username.toLowerCase() === target ? currentUser : null) ||
        allUsersCache.find(a => a.username.toLowerCase() === target);

      if (foundUser && foundUser.role === 'admin') {
        return {
          started: false,
          score: 0,
          rank: 'Guru / Pengawas',
          scene: 'Panel Pengawas',
          invCount: 0,
          samplesCount: 0,
          testsCount: 0,
          linksCount: 0,
          achCount: 0,
          hintsUsed: 0,
          tries: 0,
          done: false,
          ending: null,
          endingText: 'Khusus Pengawas',
          status: 'Memantau Siswa (Pengawas)'
        };
      }

      const rawRoot = this.getUserSaveData(username);
      const s1 = this.extractCaseSave(rawRoot, 1);
      const s2 = this.extractCaseSave(rawRoot, 2);
      const s3 = this.extractCaseSave(rawRoot, 3);
      const c1 = this.computeCaseStats(s1, 'Ruang Baca');
      const c2 = this.computeCaseStats(s2, 'Galeri Vermilion');
      const c3 = this.computeCaseStats(s3, 'Atelier Pigmen');

      // Use activeCase if set, otherwise prefer whichever case has progress
      const activeId =
        rawRoot && (rawRoot.activeCase === 2 || rawRoot.activeCase === 3)
          ? rawRoot.activeCase
          : (c3.started && !c2.started && !c1.started ? 3 : (c2.started && !c1.started ? 2 : 1));
      const primary = activeId === 3 ? c3 : (activeId === 2 ? c2 : c1);
      const anyStarted = c1.started || c2.started || c3.started;
      const anyDone = c1.done || c2.done || c3.done;
      const bestScore = Math.max(c1.score, c2.score, c3.score);
      const avgRank = (() => {
        let r = 'Trainee';
        if (window.RANKS) {
          for (const [s, n] of window.RANKS) {
            if (bestScore >= s) r = n;
          }
        }
        return r;
      })();

      return {
        ...primary,
        started: anyStarted,
        done: anyDone,
        score: bestScore,
        totalScore: c1.score + c2.score + c3.score,
        rank: avgRank,
        case1: c1,
        case2: c2,
        case3: c3,
        activeCase: activeId,
        rawSave: primary.rawSave
      };
    },

    resetUserProgress: async function(username) {
      const target = (username || '').toLowerCase();
      const res = await apiRequest(`/api/admin/users/${encodeURIComponent(target)}/reset`, {
        method: 'POST'
      });
      if (res.ok) {
        const cached = allUsersCache.find(u => u.username.toLowerCase() === target);
        if (cached) cached.saveData = null;
        if (currentUser && currentUser.username.toLowerCase() === target) {
          currentSaveData = null;
        }
        return true;
      }
      return false;
    },

    deleteUser: async function(username) {
      const target = (username || '').toLowerCase();
      const res = await apiRequest(`/api/admin/users/${encodeURIComponent(target)}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        allUsersCache = allUsersCache.filter(u => u.username.toLowerCase() !== target);
        return { ok: true };
      }
      return { ok: false, error: res.error || 'Gagal menghapus akun.' };
    },

    exportAllData: async function() {
      const accs = await this.fetchAllUsers();
      const exportPayload = {
        app: 'THE CHEMYSTERY',
        exportedAt: new Date().toISOString(),
        totalUsers: accs.length,
        accounts: accs.map(acc => ({
          ...acc,
          stats: this.getUserStats(acc.username),
          saveData: acc.saveData || null
        }))
      };

      const str = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportPayload, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', str);
      downloadAnchor.setAttribute('download', `the_chemystery_audit_${Date.now()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    },

    /* =========================================================
       MODAL LOGIN / REGISTER MODERN (TIDAK KOTAK / KUNO)
       ========================================================= */
    showModernAuthModal: function(callback, preselectRole = 'user', preselectTab = 'login') {
      let activeRole = preselectRole;
      let activeTab = preselectRole === 'admin' ? 'login' : preselectTab;

      const KELAS_OPTIONS = window.KELAS_OPTIONS;

      const renderAuthCard = () => {
        const isRegister = activeTab === 'register';
        const isAdmin = activeRole === 'admin';

        const bodyHTML = `
          <div class="modern-auth-wrap">
            <div class="m-auth-brand">
              <span class="m-auth-eyebrow">AGENSI INVESTIGASI FORENSIK</span>
              <h2 class="m-auth-title"><small>THE</small> <em>CHEM</em>YSTERY</h2>
              <p class="m-auth-desc">Akses kredensial penyelidikan. Pilih peran Anda untuk memulai.</p>
            </div>

            <!-- Role Selector Pill -->
            <div class="m-role-pill-bar">
              <button type="button" class="m-role-btn ${activeRole === 'user' ? 'active' : ''}" id="mBtnRoleUser">
                <span class="m-btn-icon">🔍</span>
                <span class="m-btn-text">Siswa Investigator<small>Pecahkan Kasus</small></span>
              </button>
              <button type="button" class="m-role-btn ${activeRole === 'admin' ? 'active' : ''}" id="mBtnRoleAdmin">
                <span class="m-btn-icon">🛠</span>
                <span class="m-btn-text">Guru / Admin<small>Pantau Siswa</small></span>
              </button>
            </div>

            <!-- Mode Switcher (Login / Register) -->
            ${!isAdmin ? `
              <div class="m-mode-switch">
                <button type="button" class="m-mode-btn ${!isRegister ? 'active' : ''}" id="mBtnModeLogin">Masuk (Login)</button>
                <button type="button" class="m-mode-btn ${isRegister ? 'active' : ''}" id="mBtnModeReg">Daftar Akun Baru</button>
              </div>
            ` : ''}

            <!-- Form -->
            <form id="mAuthForm" class="m-form" novalidate onsubmit="event.preventDefault(); Auth._doSubmit();">
              <div class="m-input-group">
                <label for="mUsername">Username:</label>
                <div class="m-input-wrapper">
                  <span class="m-field-icon">👤</span>
                  <input type="text" id="mUsername" placeholder="${isAdmin ? 'Username guru/admin' : 'cth: siswa123 (min. 3 karakter, tanpa spasi)'}" autocomplete="username">
                </div>
              </div>

              ${isRegister && !isAdmin ? `
                <div class="m-input-group">
                  <label for="mFullName">Nama Lengkap:</label>
                  <div class="m-input-wrapper">
                    <span class="m-field-icon">🪪</span>
                    <input type="text" id="mFullName" placeholder="cth: Rayyan Pratama">
                  </div>
                </div>
                <div class="m-input-group">
                  <label for="mKelas">Kelas:</label>
                  <div class="m-input-wrapper">
                    <span class="m-field-icon">🏫</span>
                    <select id="mKelas" style="flex:1;background:transparent;border:none;color:var(--cream);padding:10px 0;font-family:var(--f-body);font-size:.88rem;outline:none;-webkit-appearance:none;cursor:pointer">
                      <option value="" style="background:#111a2e">— Pilih Kelas —</option>
                      ${KELAS_OPTIONS.map(k => `<option value="${k}" style="background:#111a2e">${k}</option>`).join('')}
                    </select>
                  </div>
                </div>
              ` : ''}

              <div class="m-input-group">
                <label for="mPassword">Kata Sandi:</label>
                <div class="m-input-wrapper">
                  <span class="m-field-icon">🔒</span>
                  <input type="password" id="mPassword" placeholder="${isRegister ? 'Minimal 4 karakter' : 'Masukkan kata sandi'}" autocomplete="${isRegister ? 'new-password' : 'current-password'}">
                </div>
              </div>

              ${isRegister && !isAdmin ? `
                <div class="m-input-group">
                  <label for="mConfirmPassword">Konfirmasi Kata Sandi:</label>
                  <div class="m-input-wrapper">
                    <span class="m-field-icon">🔒</span>
                    <input type="password" id="mConfirmPassword" placeholder="Ulangi kata sandi" autocomplete="new-password">
                  </div>
                </div>
              ` : ''}

              <div id="mAuthFeedback" aria-live="polite"></div>

              <button type="submit" class="btn primary m-submit-btn" id="mSubmitBtn">
                ${isRegister ? 'Daftar & Mulai Menyelidiki ▶' : (isAdmin ? 'Buka Panel Pemantauan Siswa ▶' : 'Mulai Menyelidiki Kasus ▶')}
              </button>

            </form>
          </div>
        `;

        modal('Autentikasi Investigator', bodyHTML, '', 'modern-auth-modal');

        // Bind role selectors
        const btnUser = document.querySelector('#mBtnRoleUser');
        const btnAdmin = document.querySelector('#mBtnRoleAdmin');
        if (btnUser) btnUser.onclick = () => { activeRole = 'user'; renderAuthCard(); };
        if (btnAdmin) btnAdmin.onclick = () => { activeRole = 'admin'; activeTab = 'login'; renderAuthCard(); };

        // Bind mode switches
        const btnL = document.querySelector('#mBtnModeLogin');
        const btnR = document.querySelector('#mBtnModeReg');
        if (btnL) btnL.onclick = () => { activeTab = 'login'; renderAuthCard(); };
        if (btnR) btnR.onclick = () => { activeTab = 'register'; renderAuthCard(); };
        attachPasswordToggles(document.querySelector('#mAuthForm'));
      };

      Auth._doSubmit = async function() {
        const u = document.querySelector('#mUsername').value;
        const p = document.querySelector('#mPassword').value;
        const fnInput = document.querySelector('#mFullName');
        const n = fnInput ? fnInput.value : '';
        const klInput = document.querySelector('#mKelas');
        const k = klInput ? klInput.value : '';
        const confirmPassword = document.querySelector('#mConfirmPassword');
        const fb = document.querySelector('#mAuthFeedback');
        const submitBtn = document.querySelector('#mSubmitBtn');

        if (activeTab === 'register') {
          const validationError = Auth.validateRegistration({
            username: u,
            name: n,
            password: p,
            confirmPassword: confirmPassword ? confirmPassword.value : '',
            kelas: k
          });
          if (validationError) {
            if (fb) fb.innerHTML = `<div class="fb no">${escHtml(validationError)}</div>`;
            return;
          }
        } else if (!u.trim() || !p) {
          if (fb) fb.innerHTML = '<div class="fb no">Gagal masuk: Username dan kata sandi wajib diisi.</div>';
          return;
        }

        const origLabel = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Memproses...';
        }
        if (fb) fb.innerHTML = '';

        let res;
        try {
          if (activeTab === 'register') {
            res = await Auth.register(u, n, p, 'user', k);
          } else {
            res = await Auth.login(u, p, activeRole === 'admin' ? 'admin' : 'user');
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origLabel;
          }
        }

        if (!res.ok) {
          if (fb) fb.innerHTML = `<div class="fb no">${escHtml(res.error || 'Terjadi kesalahan saat memproses akun.')}</div>`;
          return;
        }

        if (window.toast) window.toast(`Selamat datang, ${res.user.name}!`);
        if (window.closeModal) window.closeModal();
        if (window.updateMenuUserChip) window.updateMenuUserChip();

        if (res.user.role === 'admin') {
          window.location.href = '/admin.html';
        } else {
          if (callback) {
            callback(res.user);
          } else {
            window.location.href = '/index.html';
          }
        }
      };

      renderAuthCard();
    }
  };
})();
