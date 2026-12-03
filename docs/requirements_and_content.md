# Personal Website: Aldari Akerke Asylbekkyzy

*Software Engineering lab documentation · KBTU, Information Systems*

---

## 1. Content Inventory (KZ / RU / EN)

**Legend:** ✅ Public · 🔒 Private (owner only, never published) · 🚫 Omitted (excluded per assignment rules)

| # | Item | KZ | RU | EN | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Full name | Әкерке Асылбекқызы | Акерке Асылбековна | Aldari Akerke Asylbekkyzy | ✅ |
| 2 | City | Атырау | Атырау | Atyrau | ✅ |
| 3 | University | КБТУ | КБТУ | KBTU | ✅ |
| 4 | Major | Ақпараттық жүйелер | Информационные системы | Information Systems | ✅ |
| 5 | Languages | Қазақша, орысша, ағылшынша, неміс тілі | Казахский, русский, английский, немецкий | Kazakh, Russian, English, German | ✅ |
| 6 | Chess | Шахмат: 3-разряд | Шахматы: 3 разряд | Chess: 3rd category | ✅ |
| 7 | Mathematics | Математикалық дайындығым күшті | Сильная математическая подготовка | Strong mathematical background | ✅ (no numbers) |
| 8 | Hero slogan / About me | See 1.2 | See 1.2 | See 1.2 | ✅ |
| 9 | Contact form | Байланыс формасы | Форма обратной связи | Contact form | ✅ |
| 10 | GitHub / LinkedIn links | — | — | — | ✅ (optional) |
| 11 | Study projects | — | — | — | ✅ (add later) |
| 12 | GPA (exact value) | — | — | — | 🚫 Omitted |
| 13 | ENT score | — | — | — | 🚫 Omitted |
| 14 | Date of birth | — | — | — | 🚫 Omitted |
| 15 | Phone number | — | — | — | 🚫 Omitted |
| 16 | Home address | — | — | — | 🔒 Private |
| 17 | ID / IIN number | — | — | — | 🔒 Private |
| 18 | Plain-text email in HTML | — | — | — | 🔒 Private (contact form only) |

> **On mathematics:** instead of scores, the site uses "strong analytical and mathematical skills." Chess and math together make a good "strategic thinking" theme.

### 1.2 Publishable Text

**Hero slogan**

| Lang | Text |
| --- | --- |
| 🇬🇧 EN | I'm Akerke. I study Information Systems, think in chess strategies, and blend logic with creativity in code. |
| 🇷🇺 RU | Я Акерке. Изучаю информационные системы, выстраиваю стратегии в шахматах и соединяю логику с креативом в коде. |
| 🇰🇿 KZ | Мен Әкерке. Ақпараттық жүйелерді оқимын, шахматта стратегия құрамын, ал кодта логика мен шығармашылықты біріктіремін. |

**About me (EN)**

> I'm from Atyrau and study Information Systems at KBTU. I speak four languages: Kazakh, Russian, English, and German. I play chess at the 3rd category level, and my strong mathematical background helps me break complex problems into clear, structured solutions.

**Skills block:** Multilingual communication · Chess strategy · Analytical thinking · Web development (HTML, Tailwind CSS, JS)

---

## 2. Requirements

### 2.1 Functional Requirements (FR)

| ID | Requirement | Priority |
| --- | --- | --- |
| **FR-1** | The site has a Hero section with name, slogan, and navigation buttons to other sections. | Must |
| **FR-2** | An "About me" section shows education (KBTU, Information Systems) and city. | Must |
| **FR-3** | Users can switch the interface between KZ, RU, and EN. The choice persists across visits via `localStorage`. | Must |
| **FR-4** | A "Languages & Skills" section visually presents the four languages and key skills. | Must |
| **FR-5** | An "Interests" section describes chess and mathematics. | Should |
| **FR-6** | A contact form (name, email, message) with client-side field validation. | Must |
| **FR-7** | A "Projects" section lists study projects with GitHub links. | Should |
| **FR-8** | Light/dark theme toggle that respects `prefers-color-scheme`. | Could |

### 2.2 Non-Functional Requirements (NFR)

| ID | Category | Requirement | Verification |
| --- | --- | --- | --- |
| **NFR-1** | 📱 Mobile / Responsive | Renders correctly from 320 px to 1920 px (mobile-first, Tailwind `sm/md/lg` breakpoints). No horizontal scroll. Tap targets at least 44×44 px. | Chrome DevTools, real phone |
| **NFR-2** | ♿ Accessibility | Meets WCAG 2.1 AA: text contrast ≥ 4.5:1, `alt` on images, full keyboard navigation, visible focus styles, semantic tags (`header`, `nav`, `main`, `footer`), and `lang` attribute updated on language change. | Lighthouse Accessibility ≥ 90, keyboard testing |
| **NFR-3** | 🔐 Security | Served over HTTPS. No secrets or API keys in the repo. External links use `rel="noopener noreferrer"`. Form input is escaped against XSS, and a honeypot field guards against spam. | Manual code audit, repo review |
| **NFR-4** | 🔐 Privacy | No GPA, ENT score, date of birth, or phone number in the repo or on the site. Email is not exposed in plain HTML. | Pre-deploy checklist, repo search |
| **NFR-5** | ⚡ Performance | Largest Contentful Paint ≤ 2.5 s on 4G. Images in WebP with `loading="lazy"`. Main page weight under 500 KB excluding CDN libraries. | Lighthouse Performance ≥ 85 |
| **NFR-6** | 🛠 Maintainability / Compatibility | Translations live in separate JSON files, code is structured and commented, and the site works in the latest Chrome, Firefox, Safari, and Edge. Commit history is meaningful. | Code review, cross-browser test |

> **Security note:** InfinityFree's free plan provides HTTPS via SSL, but it must be enabled manually in the control panel. If the form posts to a PHP handler, add server-side validation. Alternatively, use a service like Formspree or Web3Forms.

---

## 3. User Stories

**Personas:** 👩‍💼 Recruiter/HR · 🎓 Professor/classmate · 🌍 International visitor · ♿ User with accessibility needs

### US-1. Language switching

> **As a** visitor, **I want to** switch the site between KZ, RU, and EN, **so that** I can read content in my preferred language.

**Acceptance criteria:**

- **Given** I open the site for the first time, **When** I click "EN", **Then** all visible text shows in English and `<html lang>` becomes `en`.
- **Given** I chose "KZ" and closed the tab, **When** I reopen the site, **Then** it loads in Kazakh.
- **Given** any language is selected, **When** I browse the page, **Then** no untranslated headings or buttons appear.

### US-2. Quick introduction

> **As a** recruiter, **I want to** see within 10 seconds who this person is, where she studies, and what she does, **so that** I can decide whether to keep reading.

**Acceptance criteria:**

- **Given** I open the homepage, **When** it finishes loading, **Then** the first screen shows the name, major, university, and slogan.
- **Given** I'm on the homepage, **When** I click "About me", **Then** the page smoothly scrolls to that section.
- **Given** I browse the site, **When** I look for GPA, ENT score, date of birth, or phone number, **Then** none of them appear.

### US-3. Mobile viewing

> **As a** visitor on a smartphone, **I want to** read the site comfortably on a small screen, **so that** I don't have to zoom.

**Acceptance criteria:**

- **Given** a 360 px wide screen, **When** I open any page, **Then** there is no horizontal scroll and text is readable without zooming.
- **Given** I'm on mobile, **When** I tap the hamburger icon, **Then** a navigation menu opens with buttons at least 44×44 px.
- **Given** I select a menu item, **When** the navigation completes, **Then** the menu closes automatically.

### US-4. Accessibility

> **As a** screen reader or keyboard user, **I want to** use the site fully without a mouse, **so that** I get the same content as everyone else.

**Acceptance criteria:**

- **Given** I press `Tab`, **When** focus moves to an element, **Then** a clear focus indicator is visible around it.
- **Given** I use a screen reader, **When** I reach an image, **Then** I hear a meaningful `alt` description.
- **Given** I run Lighthouse, **When** the audit finishes, **Then** the Accessibility score is 90 or higher.

### US-5. Contacting the owner

> **As a** potential employer, **I want to** send a message through a form, **so that** I can get in touch without the owner's personal contact details being exposed.

**Acceptance criteria:**

- **Given** I fill in name, a valid email, and a message, **When** I click "Send", **Then** I see a success message.
- **Given** I enter an email without `@`, **When** I try to submit, **Then** I see a clear error next to the field and the form is not sent.
- **Given** I enter `<script>alert(1)</script>` in the message, **When** the form is processed, **Then** the script does not execute because the input is escaped.

### US-6. Interests and character

> **As a** classmate or professor, **I want to** see the owner's interests (chess, mathematics, languages), **so that** I understand her better as a person and a specialist.

**Acceptance criteria:**

- **Given** I open the "Interests" section, **When** it loads, **Then** I see cards for "Chess (3rd category)," "Mathematics," and "Languages" with short descriptions.
- **Given** I read the "Mathematics" card, **When** I look at the text, **Then** skills are described in words, without numerical scores.
- **Given** I switch the language, **When** the card text updates, **Then** descriptions appear in the selected language.

---

## 4. Backlog: 2 Sprints

**Sprint length:** 1 week · **Estimation:** Story Points (SP, Fibonacci scale)

### 🏁 Sprint 1: Foundation and core content

*Goal: a working MVP on the domain.*

| ID | Task | Links to | SP | Priority |
| --- | --- | --- | --- | --- |
| T-1 | Set up project structure (`index.html`, `js/`, `assets/`), add Tailwind CDN | NFR-6 | 2 | Must |
| T-2 | Configure deployment: GitHub → InfinityFree (FTP/File Manager), enable HTTPS | NFR-3 | 3 | Must |
| T-3 | Build semantic page skeleton (`header/nav/main/footer`) | NFR-2 | 2 | Must |
| T-4 | Implement Hero and About me (text from Content Inventory) | FR-1, FR-2, US-2 | 3 | Must |
| T-5 | Implement mobile menu and responsive grid (mobile-first) | NFR-1, US-3 | 3 | Must |
| T-6 | Create KZ/RU/EN translation JSON files and language switcher with `localStorage` | FR-3, US-1 | 5 | Must |
| T-7 | Build the "Languages & Skills" section | FR-4 | 2 | Must |
| T-8 | Privacy checklist: scan repo and site for prohibited data | NFR-4, US-2 | 1 | Must |

**Total: 21 SP** **Definition of Done:** the site loads over HTTPS on the public domain, works on a phone, language switching works, and the code contains no prohibited data.

### 🚀 Sprint 2: Interactivity, accessibility, security, polish

*Goal: all Must requirements met and verified.*

| ID | Task | Links to | SP | Priority |
| --- | --- | --- | --- | --- |
| T-9 | Build "Interests" section (chess, mathematics) | FR-5, US-6 | 2 | Should |
| T-10 | Contact form with client validation and honeypot | FR-6, US-5, NFR-3 | 5 | Must |
| T-11 | "Projects" section with GitHub links | FR-7 | 3 | Should |
| T-12 | Accessibility audit: contrast, `alt`, focus, `aria-label`, Lighthouse ≥ 90 | NFR-2, US-4 | 3 | Must |
| T-13 | Performance optimization (WebP, lazy loading), Lighthouse Performance ≥ 85 | NFR-5 | 3 | Should |
| T-14 | Dark theme with `prefers-color-scheme` | FR-8 | 3 | Could |
| T-15 | Cross-browser testing and final README updates | NFR-6 | 2 | Must |
| T-16 | Lab report prep: Lighthouse screenshots, links to repo and site | — | 1 | Must |

**Total: 22 SP** **Definition of Done:** all Must requirements done, Lighthouse Accessibility ≥ 90 and Performance ≥ 85, site tested in 4 browsers, README updated.
