/* ==========================================================
   CONFIG
   ========================================================== */
const SUPPORTED = ["kz", "ru", "en", "de"];
const DEFAULT_LANG = "en";
const STORAGE_KEY = "site-lang";

// Button code -> JSON file name and HTML lang attribute
const LANG_FILES = { kz: "kk", ru: "ru", en: "en", de: "de" };
const LANG_LOCALES = { kz: "kk", ru: "ru", en: "en", de: "de" };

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
    /* ignore: storage unavailable */
  }
}

/* ==========================================================
   TRANSLATIONS
   Load the JSON file for a language and cache it.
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
async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;

  let dict;
  try {
    dict = await loadTranslations(lang);
  } catch (err) {
    console.error(err);
    return; // keep the current language if loading fails
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.documentElement.lang = LANG_LOCALES[lang];

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.classList.toggle("bg-sky-500", active);
    btn.classList.toggle("text-slate-950", active);
    btn.classList.toggle("text-slate-300", !active);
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

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  mobileMenu.classList.toggle("hidden");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mobileMenu.classList.add("hidden");
  });
});

/* ==========================================================
   SCROLL REVEAL + PROGRESS BARS
   ========================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      entry.target.querySelectorAll(".progress-fill").forEach((bar) => {
        bar.style.width = bar.dataset.width;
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