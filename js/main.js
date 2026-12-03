/* ==========================================================
   CONFIG
   ========================================================== */
const SUPPORTED = ["kz", "ru", "en", "de"];
const DEFAULT_LANG = "en";
const STORAGE_KEY = "site-lang";

// Button code -> JSON file name
const LANG_FILES = { kz: "kk", ru: "ru", en: "en", de: "de" };

/* ==========================================================
   STORAGE HELPERS (guarded: storage may be blocked)
   ========================================================== */
function getSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(saved) ? saved : null;
  } catch (e) {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    /* storage unavailable: ignore */
  }
}

/* ==========================================================
   TRANSLATIONS
   ========================================================== */
const cache = {};

async function loadTranslations(lang) {
  if (cache[lang]) return cache[lang];
  const response = await fetch(`locales/${LANG_FILES[lang]}.json`);
  if (!response.ok) {
    throw new Error(`Failed to load locales/${LANG_FILES[lang]}.json (${response.status})`);
  }
  cache[lang] = await response.json();
  return cache[lang];
}

/* ==========================================================
   APPLY LANGUAGE TO THE PAGE
   ========================================================== */
const statusEl = document.getElementById("lang-error");
let currentRequest = 0; // ignore stale responses when clicking fast

async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;

  const requestId = ++currentRequest;

  let dict;
  try {
    dict = await loadTranslations(lang);
  } catch (err) {
    console.error(err);
    if (statusEl) statusEl.textContent = "Could not load the selected language. Please try again.";
    return;
  }

  if (requestId !== currentRequest) return; // a newer click won

  if (statusEl) statusEl.textContent = "";

  // Text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  // Attributes such as alt text
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
  });

  document.documentElement.lang = LANG_FILES[lang];

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  saveLang(lang);
}

/* ==========================================================
   LANGUAGE BUTTONS
   ========================================================== */
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

/* ==========================================================
   MOBILE MENU
   ========================================================== */
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobileMenu.classList.toggle("hidden", !open);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

// Close after choosing a link
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Close with the Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

/* ==========================================================
   PROGRESS BARS
   Single source of truth: data-value on .progress-fill
   ========================================================== */
document.querySelectorAll(".progress-fill").forEach((bar) => {
  const value = parseInt(bar.dataset.value, 10);
  bar.parentElement.setAttribute("aria-valuenow", String(value));
});

/* ==========================================================
   SCROLL REVEAL
   ========================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");

      entry.target.querySelectorAll(".progress-fill").forEach((bar) => {
        bar.style.width = `${parseInt(bar.dataset.value, 10)}%`;
      });

      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ==========================================================
   INIT
   ========================================================== */
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage(getSavedLang() || DEFAULT_LANG);