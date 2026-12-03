Part 1: Test Plan
1.1 Test environment
Item	Value
Local server	VS Code Live Server, or python -m http.server 8000 in the project folder
Browsers	Chrome (latest), Firefox (latest), Safari (latest, macOS or iOS), Edge (latest)
Devices	iPhone SE (375×667), a mid-range Android phone (360×800), iPad (768×1024), desktop 1920×1080
Tools	Chrome DevTools (Device Toolbar, Lighthouse), axe DevTools extension, NVDA or VoiceOver for screen reader checks
Network	Normal, then Slow 4G throttling in DevTools

Test on the local server first, then repeat the critical tests on the live InfinityFree URL.

1.2 Functional tests: language switching
ID	Steps	Expected result	Pass
F-01	Open the page. Note the page does not reload during the next steps.	Page loads in English, EN button shows aria-pressed="true".	☐
F-02	Click RU.	All data-i18n text changes to Russian. URL stays the same. Browser tab does not flash or reload.	☐
F-03	Open DevTools, Network tab, click KZ.	One request to locales/kk.json, status 200. No request for the whole HTML document.	☐
F-04	Click DE, then click DE again.	Second click causes no new network request (cache works). Text stays German.	☐
F-05	Select RU, reload the page.	Page opens directly in Russian.	☐
F-06	Clear localStorage in DevTools, reload.	Page falls back to English.	☐
F-07	Check <html lang> in DevTools after each switch.	Shows en, ru, kk, or de accordingly.	☐
F-08	Rename locales/ru.json temporarily, click RU.	Console shows an error. Page stays in the previous language. No broken text.	☐
F-09	Click the language buttons rapidly (KZ, RU, EN, DE in quick succession).	The final language matches the last click. Watch for a race: if an earlier fetch resolves after a later one, the wrong language could display. See Code Review item 1.	☐
F-10	Verify no English text remains on the RU, KZ, and DE pages (check the hero, cards, progress labels, footer).	All visible text is translated.	☐
1.3 Functional tests: navigation and interactions
ID	Steps	Expected result	Pass
F-11	Click each desktop nav link.	Page scrolls smoothly to the section.	☐
F-12	Click "About me" and "Get in touch" in the hero.	Correct sections are reached.	☐
F-13	Scroll down to Languages.	Progress bars animate from 0 to their target width once.	☐
F-14	Click the email link.	Default mail client opens with the correct address.	☐
F-15	Scroll the page with the mouse wheel and touch.	Reveal animations trigger once per element.	☐
1.4 Mobile responsiveness

Test each width in DevTools Device Toolbar and on at least one real phone.

ID	Check	360 px	768 px	1920 px	Pass
R-01	No horizontal scroll on any section	☐	☐	☐	☐
R-02	Desktop nav hidden below md (768 px)	☐	☐	☐	☐
R-03	Hamburger button visible below 768 px, hidden above	☐	☐	☐	☐
R-04	Mobile menu opens and closes with the button	☐	☐	n/a	☐
R-05	Mobile menu closes after tapping a link	☐	☐	n/a	☐
R-06	Language switcher fits on one line, no overlap with hamburger	☐	☐	☐	☐
R-07	Hero title and buttons stack correctly	☐	☐	☐	☐
R-08	About cards grid stays readable (2 columns, last card spans full width)	☐	☐	☐	☐
R-09	Achievement cards stack to one column below 768 px	☐	☐	☐	☐
R-10	Long text (German, Kazakh) wraps without breaking layout	☐	☐	☐	☐
R-11	Email address wraps inside its button (break-all)	☐	☐	☐	☐
R-12	Fixed header does not cover section headings when jumping via anchor links	☐	☐	☐	☐
R-13	All tap targets are at least 44×44 px	☐	☐	☐	☐

Note for R-12: the header is 64 px tall and sections start with py-24, so anchor jumps are usually clear. If a heading hides behind the header, add scroll-padding-top: 5rem; to html in style.css.

1.5 Accessibility tests
ID	Check	Tool or method	Pass
A-01	Lighthouse Accessibility score ≥ 90 on desktop and mobile	Chrome DevTools, Lighthouse	☐
A-02	axe DevTools reports no critical or serious issues	axe extension	☐
A-03	Color contrast: body text ≥ 4.5:1, large text ≥ 3:1	axe, or WebAIM Contrast Checker on #b8b2aa over #0a0a0a and #c2344f over #0a0a0a	☐
A-04	Tab order follows visual order: skip link, nav, switcher, content, footer	Keyboard only (Tab, Shift+Tab)	☐
A-05	Skip link appears on first Tab press and jumps to #main	Keyboard	☐
A-06	Every focused element shows a visible outline	Keyboard, zoom screenshot	☐
A-07	Enter and Space activate buttons, including all language buttons	Keyboard	☐
A-08	Mobile menu toggle announces "Open menu" / "Close menu" and aria-expanded changes	Screen reader (NVDA or VoiceOver)	☐
A-09	Language buttons announce their aria-label (e.g. "Русский") and pressed state	Screen reader	☐
A-10	Progress bars announce name and value (e.g. "Russian proficiency, 95")	Screen reader	☐
A-11	Decorative symbols (♞, ∑) are hidden from screen readers	Screen reader	☐
A-12	Headings form a logical outline: one h1, then h2 per section, h3 for cards	axe or HeadingsMap extension	☐
A-13	prefers-reduced-motion disables animations	DevTools, Rendering panel, emulate reduced motion	☐
A-14	Page is usable at 200% browser zoom without content loss	Browser zoom	☐
A-15	Text can be resized to 200% with no overlap	Browser text-size setting	☐
1.6 Performance and security checks
ID	Check	Target	Pass
P-01	Lighthouse Performance on mobile, Slow 4G	≥ 85	☐
P-02	Largest Contentful Paint	≤ 2.5 s	☐
P-03	Total JS and CSS transferred (excluding Tailwind CDN)	Under 50 KB	☐
S-01	Site served over HTTPS (padlock visible)	Yes	☐
S-02	No secrets, API keys, or personal data beyond the public email in the repo	Search repo for "key", "token", "password", "GPA", "ENT", phone	☐
S-03	Security headers check	securityheaders.com, note the result	☐
S-04	Mixed content: no http:// resources loaded	Console has no mixed-content warnings	☐
1.7 Cross-browser matrix

Run F-01 to F-07, R-01, and A-01 in each browser. Record pass or fail and version number.

Browser	Desktop	Mobile	Notes
Chrome	☐	☐	
Firefox	☐	☐	
Safari	☐	☐	Check backdrop-blur and fetch support
Edge	☐	n/a	
1.8 Deployment verification (after upload to InfinityFree)
ID	Check	Pass
D-01	index.html, css/style.css, js/main.js, and all four locales/*.json files are present on the server with exact folder names	☐
D-02	Open the live URL in a private window. Language switching works.	☐
D-03	Browser console shows no 404 errors	☐
D-04	Email link works on the live site	☐
D-05	Lighthouse run on the live URL, screenshot saved for the report	☐
1.9 Exit criteria

The site is ready for submission when all F-, R-, A-, and D- tests pass, Lighthouse Accessibility is at least 90 on both desktop and mobile, and no open bugs are rated high.