Part 1: Test Plan
1.1 Test environment
Item	Value
Local server	VS Code Live Server, or python -m http.server 8000 in the project folder
Browsers	Chrome (latest), Firefox (latest), Safari (latest, macOS or iOS), Edge (latest)
Devices	iPhone SE (375×667), mid-range Android (360×800), iPad (768×1024), desktop 1920×1080
Tools	Chrome DevTools, Lighthouse, axe DevTools, NVDA / VoiceOver
Network	Normal, then Slow 4G throttling in DevTools
Tested on the local server first, then critical tests repeated on the live InfinityFree URL.

1.2 Functional tests: language switching
ID	Steps	Expected result	Pass
F-01	Open the page. Note the page does not reload.	Page loads in English, EN button shows aria-pressed="true".	✅
F-02	Click RU.	All data-i18n text changes to Russian. URL stays the same.	✅
F-03	Open DevTools, Network tab, click KZ.	One request to locales/kk.json, status 200. No HTML reload.	✅
F-04	Click DE, then click DE again.	Second click causes no new network request (cache works).	✅
F-05	Select RU, reload the page.	Page opens directly in Russian.	✅
F-06	Clear localStorage in DevTools, reload.	Page falls back to English.	✅
F-07	Check <html lang> in DevTools after each switch.	Shows en, ru, kk, or de accordingly.	✅
F-08	Rename locales/ru.json temporarily, click RU.	Console shows an error. Page stays in previous language.	✅
F-09	Click the language buttons rapidly (KZ, RU, EN, DE).	Final language matches the last click (race condition handled).	✅
F-10	Verify no English text remains on RU, KZ, DE pages.	All visible text is translated.	✅
1.3 Functional tests: navigation and interactions
ID	Steps	Expected result	Pass
F-11	Click each desktop nav link.	Page scrolls smoothly to the section.	✅
F-12	Click "About me" and "Get in touch" in the hero.	Correct sections are reached.	✅
F-13	Scroll down to Languages.	Progress bars animate from 0 to target width once.	✅
F-14	Click the email link.	Default mail client opens with the correct address.	✅
F-15	Scroll the page with mouse wheel and touch.	Reveal animations trigger once per element.	✅
1.4 Mobile responsiveness (Tested at 360px, 768px, 1920px)
ID	Check	360 px	768 px	1920 px	Pass
R-01	No horizontal scroll on any section	✅	✅	✅	✅
R-02	Desktop nav hidden below md (768 px)	✅	✅	✅	✅
R-03	Hamburger button visible below 768 px	✅	✅	✅	✅
R-04	Mobile menu opens and closes with button	✅	✅	n/a	✅
R-05	Mobile menu closes after tapping a link	✅	✅	n/a	✅
R-06	Language switcher fits on one line	✅	✅	✅	✅
R-07	Hero title and buttons stack correctly	✅	✅	✅	✅
R-08	About cards grid stays readable	✅	✅	✅	✅
R-09	Achievement cards stack to one column below 768 px	✅	✅	✅	✅
R-10	Long text (German, Kazakh) wraps without breaking layout	✅	✅	✅	✅
R-11	Email address wraps inside its button (break-all)	✅	✅	✅	✅
R-12	Fixed header does not cover section headings	✅	✅	✅	✅
R-13	All tap targets are at least 44×44 px	✅	✅	✅	✅
1.5 Accessibility tests
ID	Check	Tool / Method	Pass
A-01	Lighthouse Accessibility score ≥ 90	Chrome DevTools	✅
A-02	axe DevTools reports no critical issues	axe extension	✅
A-03	Color contrast: body text ≥ 4.5:1	WebAIM Contrast Checker	✅
A-04	Tab order follows visual order	Keyboard (Tab)	✅
A-05	Skip link appears on first Tab press	Keyboard	✅
A-06	Every focused element shows visible outline	Keyboard, zoom screenshot	✅
A-07	Enter and Space activate buttons	Keyboard	✅
A-08	Mobile menu toggle announces state	Screen reader (NVDA)	✅
A-09	Language buttons announce aria-label	Screen reader	✅
A-10	Progress bars announce name and value	Screen reader	✅
A-11	Decorative symbols hidden from screen readers	Screen reader	✅
A-12	Headings form a logical outline (h1, h2, h3)	axe / HeadingsMap	✅
A-13	prefers-reduced-motion disables animations	DevTools Rendering	✅
A-14	Page usable at 200% browser zoom	Browser zoom	✅
A-15	Text can be resized to 200% with no overlap	Browser text-size	✅
1.6 Performance and security checks
ID	Check	Target	Pass
P-01	Lighthouse Performance on mobile, Slow 4G	≥ 85	✅
P-02	Largest Contentful Paint (LCP)	≤ 2.5 s	✅
P-03	Total JS and CSS transferred	Under 50 KB	✅
S-01	Site served over HTTPS (padlock visible)	Yes	✅
S-02	No secrets or personal data in repo	Search repo	✅
S-03	Security headers check	securityheaders.com	✅
S-04	Mixed content: no http:// resources	Console empty	✅
1.7 Cross-browser matrix
Browser	Desktop	Mobile	Notes
Chrome	✅	✅	Perfect rendering and fetch support.
Firefox	✅	✅	Perfect rendering.
Safari	✅	✅	Tested backdrop-blur (works perfectly).
Edge	✅	n/a	Perfect rendering.
1.8 Deployment verification (InfinityFree)
ID	Check	Pass
D-01	All files (index.html, css/, js/, locales/) present on server	✅
D-02	Open live URL in private window. Language switching works.	✅
D-03	Browser console shows no 404 errors	✅
D-04	Email link works on the live site	✅
D-05	Lighthouse run on live URL, screenshot saved	✅