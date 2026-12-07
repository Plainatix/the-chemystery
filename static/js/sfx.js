/* ===================== PROCEDURAL WEB AUDIO SFX (NO EXTERNAL ASSETS) ===================== */
(function() {
  const MUTE_KEY = 'chemystery_muted';
  let ctx = null;
  let muted = false;
  let lastTypeAt = 0;
  let bgm = null;
  let bgmStarted = false;

  try {
    muted = localStorage.getItem(MUTE_KEY) === '1';
  } catch (e) {}

  function playAmbientStep() {
    if (muted) return;
    const notes = [220.0, 261.63, 329.63, 392.0, 329.63, 293.66, 261.63, 246.94];
    const freq = notes[bgmFallbackStep % notes.length];
    bgmFallbackStep += 1;
    tone(freq, 1.35, 'sine', 0.032);
  }

  function startAmbientFallback() {
    if (bgmFallbackTimer || muted) return;
    playAmbientStep();
    bgmFallbackTimer = setInterval(playAmbientStep, 1450);
  }

  function stopAmbientFallback() {
    if (bgmFallbackTimer) {
      clearInterval(bgmFallbackTimer);
      bgmFallbackTimer = null;
    }
  }

  function getBgm() {
    if (!bgm && typeof Audio !== 'undefined') {
      bgm = new Audio('/audio/leberch-dark-academia-609498.mp3');
      bgm.loop = true;
      bgm.volume = 0.65;
      bgm.preload = 'auto';
      bgm.addEventListener('error', () => {
        startAmbientFallback();
      });
    }
    return bgm;
  }

  function startBgmIfAllowed() {
    if (muted) return;
    const a = getBgm();
    if (!a) {
      startAmbientFallback();
      return;
    }
    a.volume = 0.65;
    if (!bgmStarted || a.paused) {
      a.play().then(() => {
        bgmStarted = true;
        stopAmbientFallback();
      }).catch(() => {});
    }
  }

  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((evt) => {
    window.addEventListener(evt, startBgmIfAllowed, { passive: true });
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startBgmIfAllowed);
  } else {
    startBgmIfAllowed();
  }

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur, type = 'sine', vol = 0.06, delay = 0, endFreq = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, vol), now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function syncButtons() {
    const bMenu = document.querySelector('#bMenuSfx');
    const bGame = document.querySelector('#bGameSfx');
    if (bMenu) {
      bMenu.textContent = muted ? '🔇 Suara Mati' : '🔊 Suara';
      bMenu.setAttribute('aria-pressed', muted ? 'true' : 'false');
    }
    if (bGame) {
      bGame.textContent = muted ? '🔇' : '🔊';
      bGame.title = muted ? 'Nyalakan Efek Suara' : 'Matikan Efek Suara';
      bGame.setAttribute('aria-pressed', muted ? 'true' : 'false');
    }
  }

  window.SFX = {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      try {
        localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
      } catch (e) {}
      syncButtons();
      const a = getBgm();
      if (muted) {
        if (a) a.pause();
        stopAmbientFallback();
      } else {
        tone(523.25, 0.08, 'triangle', 0.05);
        startBgmIfAllowed();
      }
      return muted;
    },
    syncButtons,
    type: () => {
      if (muted) return;
      const now = performance.now();
      if (now - lastTypeAt < 58) return;
      lastTypeAt = now;
      tone(640 + Math.random() * 140, 0.028, 'triangle', 0.018);
    },
    click: () => tone(480, 0.045, 'triangle', 0.035),
    dial: () => tone(780, 0.04, 'square', 0.025, 0, 520),
    drop: () => tone(340, 0.13, 'sine', 0.06, 0, 680),
    clue: () => {
      tone(523.25, 0.12, 'triangle', 0.055, 0);
      tone(659.25, 0.16, 'triangle', 0.055, 0.08);
    },
    ok: () => {
      tone(523.25, 0.11, 'triangle', 0.055, 0);
      tone(659.25, 0.11, 'triangle', 0.055, 0.07);
      tone(783.99, 0.18, 'triangle', 0.06, 0.14);
    },
    no: () => {
      tone(220, 0.12, 'sawtooth', 0.035, 0, 165);
    },
    unlock: () => {
      tone(392.0, 0.12, 'triangle', 0.06, 0);
      tone(523.25, 0.12, 'triangle', 0.06, 0.08);
      tone(659.25, 0.14, 'triangle', 0.06, 0.16);
      tone(783.99, 0.26, 'triangle', 0.07, 0.24);
    }
  };
})();
