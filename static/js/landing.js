const accountMenu = document.querySelector(".account-menu");
const themeToggle = document.querySelector(".theme-toggle");

if (accountMenu) {
  document.addEventListener("pointerdown", (event) => {
    if (!accountMenu.contains(event.target)) {
      accountMenu.open = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && accountMenu.open) {
      accountMenu.open = false;
      accountMenu.querySelector("summary").focus();
    }
  });

  accountMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      accountMenu.open = false;
    });
  });
}

if (themeToggle) {
  const themeStorageKey = "chemystery-background-theme";
  let themeTransitionTimer;

  const setBackgroundTheme = (isDark, animate = false) => {
    const theme = isDark ? "dark" : "light";
    const actionLabel = isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap";

    if (animate) {
      window.clearTimeout(themeTransitionTimer);
      document.documentElement.classList.add("theme-transition");
    }

    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", actionLabel);
    themeToggle.title = actionLabel;

    if (animate) {
      themeTransitionTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("theme-transition");
      }, 550);
    }
  };

  setBackgroundTheme(window.localStorage.getItem(themeStorageKey) === "dark");
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "dark";
    window.localStorage.setItem(themeStorageKey, isDark ? "dark" : "light");
    setBackgroundTheme(isDark, true);
  });
}

const materiPath = window.location.pathname.match(/^\/materi\/([a-z0-9-]+)\/?$/);
const materiQueryTopik = new URLSearchParams(window.location.search).get("topik");
const materiAliases = { molaritas: "stoikiometri" };
const rawMateriTopic = materiPath ? materiPath[1] : (materiQueryTopik ? materiQueryTopik.trim().toLowerCase() : "");
const materiTopic = materiAliases[rawMateriTopic] || rawMateriTopic;
const materiCatalog = document.querySelector("#materiCatalog");
const materiDetail = document.querySelector("#materiDetail");
const materiContent = document.querySelector("#materiContent");

if (materiTopic && materiCatalog && materiDetail && materiContent) {
  const template = document.querySelector(`#materi-template-${materiTopic}`);

  materiCatalog.hidden = true;
  materiDetail.hidden = false;

  if (template instanceof HTMLTemplateElement) {
    materiContent.append(template.content.cloneNode(true));
    const title = materiContent.querySelector(".materi-slide__title");
    if (title) {
      document.title = `${title.textContent.trim()} — THE CHEMYSTERY`;
    }
  } else {
    const slide = document.createElement("section");
    const panel = document.createElement("article");
    const title = document.createElement("h1");
    const backLink = document.createElement("a");

    slide.className = "materi-slide";
    panel.className = "materi-slide__panel";
    title.className = "materi-slide__heading";
    title.textContent = "Materi tidak ditemukan";
    backLink.className = "materi-back";
    backLink.href = "/materi.html";
    backLink.textContent = "← Daftar materi";

    panel.append(title, backLink);
    slide.append(panel);
    materiContent.append(slide);
  }
}

const materiSections = document.querySelectorAll(".materi-card, .materi-slide");

if ("IntersectionObserver" in window && materiSections.length) {
  const materiObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        entry.target.classList.remove("is-reveal-pending");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.01,
    rootMargin: "60px 0px 60px 0px",
  });

  materiSections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.15) {
      section.classList.add("is-visible");
    } else {
      section.classList.add("is-reveal-pending");
      materiObserver.observe(section);
    }
  });
}

/* ---------- ANIMASI REVEAL PERLAHAN DI LANDING PAGE (MIRIP PAGE MATERI) ---------- */
const landingHero = document.querySelector(".landing-hero");
if (landingHero) {
  const staggerGroups = [
    document.querySelectorAll(".landing-hero .landing-copy > *, .landing-hero .play-button"),
    document.querySelectorAll(".landing-cases-grid .landing-case-card"),
    document.querySelectorAll(".landing-pillars-grid .landing-pillar"),
    document.querySelectorAll(".landing-faq-list .landing-faq"),
    document.querySelectorAll(".minilab-grid > *")
  ];

  staggerGroups.forEach((group) => {
    group.forEach((el, idx) => {
      el.style.setProperty("--reveal-delay", `${Math.min(idx, 5) * 85}ms`);
    });
  });

  const revealTargets = document.querySelectorAll(
    ".landing-hero, .landing-hero .landing-copy > *, .landing-hero .play-button, .landing-section-head, .landing-panel, .minilab-grid > *, .landing-case-card, .landing-pillar, .landing-faq, .landing-footer"
  );

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("landing-reveal", "is-visible"));
  } else {
    const landingObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.classList.remove("is-reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.03,
      rootMargin: "30px 0px -16px 0px"
    });

    revealTargets.forEach((el) => {
      el.classList.add("landing-reveal", "is-reveal-pending");
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            el.classList.add("is-visible");
            el.classList.remove("is-reveal-pending");
          });
        });
      } else {
        landingObserver.observe(el);
      }
    });
  }
}

/* ---------- LANDING MINI-LAB DEMO ---------- */
const mlLiquid = document.querySelector("#mlLiquid");
const mlPrecipitate = document.querySelector("#mlPrecipitate");
const mlReadout = document.querySelector("#mlReadout");
const mlVerdict = document.querySelector("#mlVerdict");
const mlReagentBtns = document.querySelectorAll(".minilab-btn[data-reagent]");
const mlGuessBtns = document.querySelectorAll(".minilab-guess[data-guess]");

if (mlLiquid && mlPrecipitate && mlReadout && mlReagentBtns.length) {
  const reagentEffects = {
    univ: {
      color: "#ef4444",
      opacity: "0.78",
      precip: "0",
      text: "<b>Hasil Indikator Universal:</b> Larutan langsung berubah <b>merah pekat (pH ≈ 1)</b>! Ini menandakan sampel adalah <b>asam kuat</b>."
    },
    bacl2: {
      color: "#cbd5e1",
      opacity: "0.52",
      precip: "0.95",
      text: "<b>Hasil Uji BaCl₂:</b> Terbentuk <b>endapan putih pekat BaSO₄</b> yang tak larut! Positif mengandung ion sulfat (<b>SO₄²⁻</b>)."
    },
    agno3: {
      color: "#38bdf8",
      opacity: "0.22",
      precip: "0",
      text: "<b>Hasil Uji AgNO₃:</b> Larutan tetap bening, <b>tidak ada endapan putih AgCl</b>. Artinya sampel bebas dari ion klorida (Cl⁻)."
    }
  };

  mlReagentBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const fx = reagentEffects[btn.dataset.reagent];
      if (!fx) return;
      mlReagentBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      mlLiquid.setAttribute("fill", fx.color);
      mlLiquid.setAttribute("fill-opacity", fx.opacity);
      mlPrecipitate.setAttribute("fill-opacity", fx.precip);
      mlReadout.innerHTML = fx.text;
    });
  });

  mlGuessBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!mlVerdict) return;
      mlGuessBtns.forEach((b) => b.classList.remove("is-correct", "is-wrong"));
      mlVerdict.hidden = false;
      if (btn.dataset.guess === "h2so4") {
        btn.classList.add("is-correct");
        mlVerdict.className = "minilab-verdict is-ok";
        mlVerdict.innerHTML = `✅ <b>Tepat!</b> pH ≈ 1 + endapan putih BaSO₄ membuktikan Sampel #04 adalah <b>H₂SO₄ (Asam Sulfat)</b>. <a href="/index.html">Pecahkan Kasus 1 Selengkapnya →</a>`;
      } else if (btn.dataset.guess === "hcl") {
        btn.classList.add("is-wrong");
        mlVerdict.className = "minilab-verdict is-no";
        mlVerdict.innerHTML = `❌ <b>Belum tepat.</b> HCl memang asam kuat, tapi HCl akan membentuk endapan putih dengan AgNO₃ dan tidak mengendap dengan BaCl₂.`;
      } else {
        btn.classList.add("is-wrong");
        mlVerdict.className = "minilab-verdict is-no";
        mlVerdict.innerHTML = `❌ <b>Belum tepat.</b> NaOH adalah basa kuat (indikator universal berwarna ungu/biru, bukan merah).`;
      }
    });
  });
}
