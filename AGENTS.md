# AGENTS.md

Instructions for AI coding assistants working on this repository.

## Project scope

Personal website of Aldari Akerke Asylbekkyzy (KBTU, Information Systems), built for Software Engineering TSIS #01.
It is a static single-page site: HTML, Tailwind CSS (CDN) and vanilla JavaScript. No backend, no database, no login.
Interface languages: Kazakh (kz), Russian (ru), English (en), German (de).
Live site: https://24b031618.freedev.app/

## Repository map

```
index.html          page structure (semantic landmarks, data-i18n keys)
css/style.css       custom styles (no inline styles in HTML)
js/main.js          language switching, menu, scroll reveal, progress bars
locales/            en.json, ru.json, kk.json, de.json (kz button loads kk.json)
images/             face.jpg, cat.jpg
docs/               requirements, architecture, test plan, code review, diagrams (.mmd)
```

## Commands

There is no build step.

- Run locally: `python -m http.server 8000`, then open http://localhost:8000
  (opening index.html as a file does not work, because translations are loaded with fetch).
- Deploy: upload the files to the `htdocs` folder of InfinityFree through File Manager or FTP.
- Test: follow `docs/test-plan.md` (functional F, responsive R, accessibility A, performance P, security S, deployment D).

## Conventions

- Every visible text uses a `data-i18n` key; no hard-coded text in HTML or JavaScript.
- All four locale files must contain exactly the same keys. Add a key to every file or to none.
- `<html lang>` must change with the language (kz button maps to `kk`).
- Insert translations as plain text, never as HTML.
- Styles go in `css/style.css` or Tailwind classes, not in `style` attributes.
- Keep code commented and functions small. Do not add packages or libraries without a reason and a license check.
- Commit messages are meaningful (`feat:`, `fix:`, `docs:`, `refactor:`, `style:`).

## Privacy and safety rules

Never add to the site or repository: exact GPA, ENT score, date of birth, phone number, home address, identity number, passwords, tokens or FTP details.
Do not invent achievements, grades or claims. Every fact must come from the owner.
The only contact method is the public email as a mailto link.

## Acceptance criteria (summary)

- AC-01 Language switches without reload and `html lang` updates.
- AC-02 Chosen language persists after reload (localStorage).
- AC-12 A missing locale file shows an aria-live error and keeps the previous language.
- AC-03 Hero shows name, major, university; buttons scroll to sections.
- AC-04 No horizontal scroll from 320 to 1920 px; the mobile menu opens and closes.
- AC-05 Tap targets are at least 44x44 px.
- AC-06 Skip link comes first; focus is always visible.
- AC-07 Language buttons expose `aria-pressed`.
- AC-08 Lighthouse accessibility is at least 90.
- AC-09 The email button opens the mail client.
- AC-10 and AC-11 Achievements, Favorites and My cat sections follow the chosen language.

## Definition of done

HTTPS site opens with no broken links or missing assets, all four languages are complete on desktop and mobile, the test plan is executed, and the release is tagged.
