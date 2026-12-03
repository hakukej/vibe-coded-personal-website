Part 2: Code Review Report

Reviewer: Tech Lead (agentic review)
Author: Aldari Akerke Asylbekkyzy
Scope: index.html, js/main.js, css/style.css (refactored static site)
Verdict: Approved with minor changes. The structure is clean and the separation of concerns is correct. The following four items should be fixed before submission.

Finding 1: Race condition when switching languages quickly (Medium, correctness)

Location: js/main.js, setLanguage()

setLanguage is async. If the user clicks KZ and then RU quickly, the KZ fetch may finish after the RU fetch. The DOM then shows Kazakh while the button marks Russian as active, and localStorage stores the wrong value. This is test F-09.

Fix: Track the latest request and ignore stale responses.

javascript
let currentRequest = 0;

async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;

  const requestId = ++currentRequest;

  let dict;
  try {
    dict = await loadTranslations(lang);
  } catch (err) {
    console.error(err);
    return;
  }

  // A newer click happened while this file was loading: discard this result
  if (requestId !== currentRequest) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.documentElement.lang = LANG_LOCALES[lang];
  // ...button state and saveLang as before
  saveLang(lang);
}
Finding 2: Stale button state and no feedback when a language fails to load (Medium, correctness and UX)

Location: js/main.js, setLanguage() error branch

When loadTranslations fails (test F-08), the function logs to the console and returns. The user sees no error, and the button state does not change, which is correct, but the failure is silent for visitors. Also, the failed fetch is not cached, so every click retries the request.

Fix: Show a short accessible message and keep the previous language.

html
<!-- index.html, just before </body> -->
<div id="lang-error" role="status" aria-live="polite" class="sr-only"></div>
javascript
} catch (err) {
  console.error(err);
  const status = document.getElementById("lang-error");
  if (status) status.textContent = "Could not load the selected language. Please try again.";
  return;
}

For a student project the console.error alone may be acceptable, but the live region shows that accessibility was considered, which is worth noting in the report.

Finding 3: Hard-coded aria-valuenow duplicates the data-width value (Low, code cleanliness)

Location: index.html, language progress bars; js/main.js, progress animation

Each progress bar stores its percentage twice: once in aria-valuenow="95" and once in data-width="95%". If one value changes and the other does not, the screen reader and the visual bar disagree. Also, aria-valuenow is static, so it never reflects the animation.

Fix: Keep one source of truth and set both from JavaScript.

javascript
document.querySelectorAll(".progress-fill").forEach((bar) => {
  const value = parseInt(bar.dataset.value, 10); // e.g. data-value="95"
  bar.style.width = `${value}%`;
  bar.parentElement.setAttribute("aria-valuenow", String(value));
});

In the HTML, change data-width="95%" to data-value="95" on each .progress-fill, and remove the aria-valuenow attribute from the track, because JavaScript now sets it. Also consider moving the animation trigger into the same loop so it runs once per element.

Finding 4: Inline style attribute and redundant Tailwind classes in the markup (Low, cleanliness and maintainability)

Location: index.html, hero blob; css/style.css

Three issues:

style="animation-delay: -5s" is inline styling that belongs in the stylesheet.
The .card class in style.css already sets the border and background, but the HTML also uses border utilities in places. This makes it unclear which layer wins.
The .btn-primary class sets color: var(--text), while the markup also sets text-[#f2efea]. Both do the same thing.

Fix: Move the delay into a modifier class and remove the duplicates.

css
.blob--delayed {
  animation-delay: -5s;
}
html
<div class="blob blob--delayed absolute bottom-10 right-8 w-96 h-96 bg-[#6e0d25]/20 rounded-full blur-3xl"></div>

Also decide on one place for colors. Either use the CSS custom properties everywhere (text-[var(--text)]) or keep the hex values in Tailwind, but not both.

Summary of required changes
#	Severity	Area	Action
1	Medium	Correctness	Add request ID guard in setLanguage
2	Medium	UX, accessibility	Add aria-live status region for load errors
3	Low	Cleanliness	Single source of truth for progress values
4	Low	Maintainability	Move inline styles and remove duplicate color declarations