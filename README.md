# Personal Website · Aldari Akerke Asylbekkyzy

A bilingual-to-quadrilingual personal portfolio website built as a Software Engineering lab project at KBTU (Information Systems). The site presents my background, achievements, language skills, and contact details, and it lets visitors switch the interface between Kazakh, Russian, English, and German without reloading the page.

**Live site:** https://24b031618.freedev.app/ & https://www.24b031618.freedev.app/

---

## Project Overview

The goal of this project is a fast, accessible, and responsive personal website with a clean black and burgundy design. The site is a static front end with no custom backend. Translations are stored as JSON files and loaded in the browser, and the chosen language is saved in `localStorage`.

Key features:

- Language switcher (KZ, RU, EN, DE) with instant text updates and no page reload
- Responsive layout designed mobile-first, with a collapsible navigation menu
- Scroll-reveal animations and animated progress bars, disabled automatically when the user prefers reduced motion
- Accessibility features: skip link, semantic landmarks, ARIA labels on controls, visible focus styles, and sufficient color contrast
- No personal sensitive data published (GPA, ENT score, date of birth, and phone number are intentionally excluded)

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Markup | HTML5 | Semantic structure, landmarks, ARIA attributes |
| Styling | Tailwind CSS (CDN) | Utility classes for layout and spacing |
| Custom styles | CSS3 | Design tokens, animations, component classes |
| Logic | Vanilla JavaScript (ES2017+) | Language switching, menu, scroll reveal |
| Data | JSON | Translation dictionaries |
| Storage | `localStorage` | Remembers the selected language |
| Version control | Git and GitHub | Source history and deployment source |
| Hosting | InfinityFree | Free static hosting with HTTPS |

No build step, no package manager, and no framework are required.

---

## Project Structure

```
project/
├── index.html          # Page structure and content hooks (data-i18n)
├── css/
│   └── style.css       # Design tokens, animations, component styles
├── js/
│   └── main.js
|   └── contact.js
├── images/
│   ├── cat.jpg       
│   ├── face.jpg
├── locales/
│   ├── contact.php       
│   ├── test.php        
├── locales/
│   ├── en.json         # English translations
│   ├── ru.json         # Russian translations
│   ├── kk.json         # Kazakh translations (button code "kz")
│   └── de.json         # German translations
├── .gitignore
└── README.md
```

### How the pieces connect

- `index.html` contains no inline logic. It loads `css/style.css` and `js/main.js`.
- Every translatable element has a `data-i18n` attribute whose value is a key.
- `js/main.js` fetches `locales/<code>.json` and replaces the text of each `data-i18n` element.
- The Kazakh button uses the code `kz` for consistency with the UI, but the file is named `kk.json` to follow the ISO 639-1 standard.

---

## Running Locally

Opening `index.html` by double-clicking will not load the translation files, because browsers block `fetch` on the `file://` protocol. Use a local server instead:

```bash
# Option 1: Python (built into macOS and most Linux systems)
cd project
python -m http.server 8000
# Then open http://localhost:8000

# Option 2: VS Code
# Install the "Live Server" extension, then right-click index.html → "Open with Live Server"
```

---

## AI Workflow

This project was built with an AI-assisted workflow, and the process is documented here for transparency, as required by the course.

| Stage | Tool | How it was used |
|-------|------|-----------------|
| Requirements | Claude | Drafted the content inventory, functional and non-functional requirements, user stories with Given/When/Then acceptance criteria, and a two-sprint backlog |
| Design | Claude | Produced the Use Case, Sequence, and Component diagrams in Mermaid.js and wrote the architecture justification |
| Implementation | Claude | Generated the initial HTML, Tailwind layout, CSS design tokens, and JavaScript translation logic |
| Refactoring | Claude | Separated the single-file version into `css/`, `js/`, and `locales/` |
| Visual redesign | Claude | Applied the black and burgundy palette and checked contrast ratios |
| Testing and review | Claude | Wrote the test plan and performed a code review. Findings were verified manually before changes were applied. |
| Documentation | Claude | Drafted this README |

**My role:** I defined the requirements and the content, decided the architecture and palette, tested every feature in the browser, applied and verified each change, and made the final decisions on what to publish. AI output was treated as a draft and reviewed before committing.

---

## Deployment: InfinityFree

1. **Create an account and a hosting account.** Sign up at infinityfree.com and create a free hosting account. Choose a subdomain such as `yourname.infinityfreeapp.com`.
2. **Open the File Manager.** In the control panel, open the Online File Manager. Files for the site go in the `htdocs` folder.
3. **Upload the files.** Upload the contents of the project so the structure on the server matches the local one:
   - `htdocs/index.html`
   - `htdocs/css/style.css`
   - `htdocs/js/main.js`
   - `htdocs/locales/en.json`, `ru.json`, `kk.json`, `de.json`

   Alternatively, connect with an FTP client such as FileZilla using the FTP details from the control panel, then upload the same files.
4. **Check folder names.** Folder and file names are case-sensitive on the server. Confirm that `css`, `js`, and `locales` are lowercase and match the paths in the HTML and JavaScript.
5. **Enable HTTPS.** In the control panel, enable the free SSL certificate for your subdomain and force HTTPS redirects if the option is available.
6. **Verify.** Open the live URL in a private browser window. Test language switching, check the browser console for 404 errors, and confirm the padlock icon shows a valid certificate.

### Updating the site

Edit the files locally, test with the local server, then re-upload only the changed files through the File Manager or FTP. If you connect the GitHub repository to a deployment tool, you can automate this later, but manual upload is sufficient for this project.

---

## Repository Hygiene

- Do not commit personal data that the assignment excludes (GPA, ENT score, date of birth, phone number, or identity numbers).
- `.gitignore` excludes local editor files and OS metadata. Do not commit credentials or FTP passwords.
- Use meaningful commit messages, for example: `feat: add language switcher`, `style: apply burgundy palette`, `fix: guard against stale language requests`.

---

## License

This project is for educational purposes as part of a Software Engineering course at KBTU. All personal content belongs to the author.
