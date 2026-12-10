# Portfolio Engineering Improvement Plan

Audit date: 2026-12-09  
Audited repository: `Siddesh-3664/portfolio`  
Audited commit: `231c38af63055c754c5583f9bb9cf8639162616c` (`main`)  
Scope: Phase 1 repository audit and Phase 2 improvement proposal only. No application implementation is included in this document.

## 1. Current architecture and project inventory

### Application shape

- Vite 5 + React 18 single-page application.
- Entry chain: `index.html` -> `src/main.jsx` -> `src/App.jsx`.
- No router library; navigation is hash-anchor based.
- Main sections are composed in `src/App.jsx`:
  - `Hero`
  - `MarqueeTicker`
  - `Milestones`
  - `About`
  - `Experience`
  - `Simulator`
  - `ArchitectureGraph`
  - `Systems`
  - `Skills`
  - `Terminal`
  - `Education`
  - `Contact`
  - `Footer`
  - overlays/utilities: `Navbar`, `CommandPalette`, `RecruiterModal`, `Chatbot`, `BackgroundCanvas`
- State is local React state. There is no global state manager.
- Styling is split across `src/index.css`, many inline `style` objects, and component-local `<style>` tags.
- Animation is provided by `framer-motion`, CSS animation, and a continuously animated canvas background.
- Icons and fonts are loaded externally from cdnjs and Google Fonts in `index.html`.

### Repository contents observed

- Application source: `src/`
- Static public asset: `public/vite.svg`
- Deployment workflow: `.github/workflows/deploy.yml`
- Build configuration: `vite.config.js`, `package.json`, `package-lock.json`, `eslint.config.js`
- Documentation: `README.md`
- No automated test files were found under `src/`.
- No `robots.txt`, `sitemap.xml`, favicon asset, resume PDF, or project case-study pages/files were found.

### Positive existing behavior worth preserving

- Production build succeeds.
- The main visual identity is cohesive and distinctive: dark theme, glass cards, mono/technical accents, animated systems aesthetic.
- The single-page structure is appropriate for a portfolio.
- Most section anchors exist and internal hash references target valid section IDs.
- The simulator, terminal, command palette, recruiter brief, theme selector, sound toggle, and chatbot are potentially useful differentiators if made reliable, honest, and accessible.
- No credentials, tokens, private keys, or obvious secrets were found by a static scan.

## 2. Verification evidence collected during the audit

These checks were actually executed in the local disposable clone or against the live deployment:

| Check | Result |
|---|---|
| `npm ci` | Passed; installed the locked dependency tree in the disposable clone. |
| `npm run build` | Passed. Output: `index.html` 2.03 kB, CSS 13.36 kB, JS 421.54 kB uncompressed / 123.42 kB gzip. |
| `npm run lint` | Failed: 27 errors and 1 warning. |
| `npm audit --package-lock-only` | Failed audit policy: 5 vulnerabilities — 1 critical, 3 high, 1 moderate. |
| Live browser console check | `/favicon.ico` returned 404. |
| Ctrl+K interaction on live deployment | Failed to open the command palette. The navbar `CMD` button did open it. |
| Terminal HTML-injection probe using benign `<b data-xss-test>` input | Confirmed unescaped HTML is rendered. |
| Chatbot HTML-injection probe using benign `<i data-chat-xss>` input | Confirmed unescaped HTML is rendered. |
| Recruiter modal Escape-key test | Modal remained open after Escape. |
| Fresh local load of `/#experience` | Page remained at `scrollY = 0`; deep-link scrolling did not occur after React rendered. |
| Simulator smoke test | The default FOTA simulation reached `FOTA DEPLOYED & VERIFIED (OK)`. |
| Mobile viewport inspection at 375 px | Hero domain cards are compressed into three narrow columns; mobile menu overlay has no visible close control. |
| Desktop control-size sampling | 20 of 78 visible controls measured below 24 px in at least one dimension. |
| Static secret scan | No obvious credentials or tokens found. |

## 3. Principal audit findings

### Critical credibility problems

The portfolio currently presents quantitative or operational claims as facts without evidence in the repository. Examples include:

- `100k+ TPS`, `Zero-Loss Stream Scaling`, `< 1.0 ms`, and `99.6% Cache Hit Ratio` in `src/components/Milestones.jsx`.
- `50,000+ Packets/sec`, `100,000+ msgs/sec`, `15,000 TPS / Instance`, `150,000 Ops/sec`, `0.8ms Read / Write Latency`, and related claims in `src/components/ArchitectureGraph.jsx`.
- `14,840 msgs/sec`, `P99 Latency: 11.2ms`, `99.6%` cache hit, and zero consumer lag in the terminal `bench` command in `src/components/Terminal.jsx`.
- A randomly generated navbar latency value of 10–15 ms is labeled as a live region/system status indicator in `src/components/Navbar.jsx`.
- “PRODUCTION VERIFIED” labels in `src/components/Systems.jsx` have no supporting evidence or definition.
- “zero message loss”, “zero-loss state persistence”, “zero downtime”, “thousands of connected vehicle ECUs”, and “massive concurrent telecom orders” are repeated in several files without evidence.
- The architecture snippets are labeled `production-architecture-snippet.java`, but they are simplified illustrative fragments rather than verifiable production source.
- Simulator output includes realistic-looking transaction IDs, targets, meter counts, cache hit ratios, write latencies, and deployment outcomes without an explicit “illustrative simulation” disclaimer.
- The chatbot is presented as an AI assistant even though it is a keyword-matching local response system.

These claims may be true in the author's real work history, but the repository provides no evidence for them. They should either be removed, softened, marked clearly as illustrative, or replaced with user-supplied verifiable facts.

### Correctness and consistency problems

- Experience duration is duplicated and inconsistent:
  - `index.html` and `src/components/Skills.jsx` hardcode `5.1+` years, while the dynamic calculator currently produces `5.5+ Yrs`.
  - Tata Elxsi is described as both `3.2 Years (38 Mos)` and `3 Years, 3 Months`; the calculator returns `3y 2m 30d` because end-date handling is effectively exclusive.
  - `getRoleDurations().sixdTech.fullString` omits the year component and can display incorrect text such as `9 Months, 8 Days` for a duration greater than one year.
- `package.json` uses the generic name `sid` and version `0.0.0`.
- `README.md` is still the default Vite template and does not describe this project.
- `.github/workflows/deploy.yml` deploys to GitHub Pages, while the repository About section points to a Vercel deployment. The intended production deployment path is not documented.
- The deployment workflow builds but does not enforce lint, tests, or dependency audit checks.

### Security problems

- `src/components/Terminal.jsx` interpolates raw user input into HTML passed to `dangerouslySetInnerHTML`.
- `src/components/Chatbot.jsx` renders user and bot text through `dangerouslySetInnerHTML` after incomplete markdown replacement. User-entered HTML is not escaped.
- There is no Content Security Policy or documented security-header configuration. This matters more because DOM HTML injection currently exists.
- External services are used for fonts, icons, avatar, and avatar fallback. This is not inherently unsafe, but it increases third-party dependency and privacy surface area.
- No credentials or tokens were found.

### Broken or unreliable interactions

- Ctrl+K/Cmd+K does not open the command palette because `CommandPalette.jsx` dispatches an `open-palette` custom event that no parent listens for.
- The mobile navigation overlay covers the header and provides no visible close button; a user must choose a link to dismiss it.
- The recruiter modal does not close on Escape and has no focus trap or focus restoration.
- The command palette has keyboard navigation but lacks dialog/listbox semantics and focus containment.
- Fresh loads of hash deep links such as `/#experience` do not scroll to the target because the browser attempts anchor navigation before React renders the section.
- Theme switching only updates some CSS variables. Primary buttons and many hardcoded emerald colors remain unchanged, so the selected theme is visually incomplete. The choice is not persisted.
- The sound control is opt-out rather than opt-in and relies on synthesized audio for many interactions; this may be unexpected for some users.

### Accessibility problems

- No active `prefers-reduced-motion` support exists in the used stylesheet. The only occurrence is in unused `src/App.css`.
- The animated canvas, marquee, pulsing dots, layout animations, and rotating hero text do not respect reduced-motion preferences.
- Measured contrast is below WCAG AA for normal text in common muted colors:
  - `#64748b` on `#0e1422`: approximately 3.86:1.
  - `#475569` on `#0e1422`: approximately 2.43:1.
  - `#64748b` on `#05070d`: approximately 4.23:1.
- 20 of 78 sampled visible controls were below 24 px in at least one dimension, including theme buttons at 14×14 px and terminal suggestion buttons at about 19 px high.
- Several inputs use placeholders as their only labels.
- Simulator select labeling is visual only and not programmatically associated.
- Filters and tab-like controls do not expose `aria-pressed`, `aria-selected`, or equivalent state.
- Overlay components lack complete dialog semantics, focus containment, and focus restoration.
- Live logs, simulator status, chatbot messages, and terminal output are not consistently exposed through appropriate live regions.
- Decorative canvas and icon-only visual elements are not consistently hidden from assistive technology.
- Focus indicators are removed from several inputs/selects without a visible replacement, and there is no global `:focus-visible` treatment.

### Responsive design problems

- At 375 px width, the hero keeps three domain cards in three columns, causing dense wrapping and reduced readability.
- The rotating hero title wraps awkwardly and can be clipped by its fixed-height container on narrow screens.
- System-card metric rows use fixed three-column layouts that may compress text on small screens.
- The mobile menu lacks an independent close affordance.
- The marquee uses a very wide animated track. Its parent hides overflow, so this is not necessarily a user-facing horizontal scrollbar bug, but it complicates overflow auditing and motion behavior.

### Performance and asset problems

- Built JavaScript is 421.54 kB uncompressed / 123.42 kB gzip.
- Live resource sampling showed approximately 455 kB total transfer, with FontAwesome CSS/webfonts accounting for roughly 319 kB of that total.
- The site loads the full FontAwesome stylesheet and multiple font files even though it uses a limited icon set.
- Google Fonts requests many families and weights.
- `BackgroundCanvas.jsx` performs continuous requestAnimationFrame rendering with pairwise particle-connection checks and shadow effects. It does not use device-pixel-ratio scaling and does not respect reduced motion.
- `Hero.jsx` re-renders every second for the clock and every 10 seconds for experience recalculation. Career duration does not need that frequency.
- The avatar is loaded from GitHub with a third-party fallback rather than a local optimized image.
- All heavy interactive sections are included in the initial bundle; there is no lazy loading or route-level/section-level code splitting.

### SEO and metadata problems

- Title and description exist, but the description hardcodes stale `5.1+ years`.
- `/favicon.ico` returns 404 on the live deployment.
- No canonical URL, `og:url`, Twitter card metadata, `robots` meta, `theme-color`, favicon link, `robots.txt`, or sitemap was found.
- The Open Graph image points to the external GitHub avatar rather than a controlled local asset.
- Because this is a client-rendered SPA, meaningful section content is absent from the initial HTML for crawlers and social preview systems that do not execute JavaScript.
- Hash deep links do not scroll correctly on a fresh page load.

### Maintainability problems

- Content is duplicated across `Hero`, `About`, `Experience`, `Milestones`, `Terminal`, `Chatbot`, `RecruiterModal`, `Skills`, and metadata.
- There is no single source of truth for roles, dates, skills, claims, contact details, or project evidence.
- Large components mix data, business logic, presentation, and styling. Examples: `Chatbot.jsx` (531 lines), `Hero.jsx` (505 lines), `Simulator.jsx` (460 lines).
- Inline styles and hardcoded color values are widespread, making the theme switcher incomplete and future visual maintenance difficult.
- `src/App.css`, `src/assets/react.svg`, and `public/vite.svg` are unused Vite template remnants.
- `@types/react` and `@types/react-dom` are present in a JavaScript-only project but are not used for TypeScript checking.
- Several variables/imports are unused, and `useInView` has a hook dependency warning.

## 4. Proposed independently reviewable tasks

Severity scale: Critical, High, Medium, Low.

---

### Task 1 — Eliminate DOM HTML-injection risk in Terminal and Chatbot

**Severity:** High

**Affected files:**

- `src/components/Terminal.jsx`
- `src/components/Chatbot.jsx`

**Issue:**

User-controlled input is rendered as HTML through `dangerouslySetInnerHTML`. Benign probes confirmed that entered HTML elements are actually rendered.

**Recommended solution:**

- Stop inserting raw user input into HTML strings.
- Render user-entered commands/messages as plain text.
- Convert trusted static terminal/help/chatbot content into structured React nodes rather than HTML strings.
- If markdown-like formatting is retained, implement a small safe renderer for a limited subset rather than regex-to-HTML conversion.
- Do not introduce a heavy sanitizer dependency unless structured rendering cannot cover the requirement.

**Dependencies or risks:**

- This will require refactoring terminal command output and chatbot message rendering.
- Visual formatting must remain equivalent or better.

**Acceptance criteria:**

- Entering `<b>test</b>` in terminal or chatbot displays as literal text, not a rendered bold element.
- No user-controlled string reaches `dangerouslySetInnerHTML`.
- Static trusted content keeps intentional formatting.
- Lint and build pass.
- A regression test or documented manual test covers the injection case.

---

### Task 2 — Remove or clearly label unsupported metrics and operational claims

**Severity:** Critical

**Affected files:**

- `src/components/Milestones.jsx`
- `src/components/ArchitectureGraph.jsx`
- `src/components/Terminal.jsx`
- `src/components/Systems.jsx`
- `src/components/Simulator.jsx`
- `src/components/About.jsx`
- `src/components/Experience.jsx`
- `src/components/Chatbot.jsx`
- `src/components/MarqueeTicker.jsx`
- `src/components/RecruiterModal.jsx`
- `src/components/Skills.jsx`

**Issue:**

Quantitative claims and production labels are presented without evidence. This directly reduces credibility with recruiters and engineering managers.

**Recommended solution:**

- Create a claims/evidence inventory before editing.
- Remove metrics that cannot be evidenced.
- Where a number is only part of a simulator or example, label it as illustrative in the UI.
- Replace “PRODUCTION VERIFIED” with factual neutral wording unless evidence is supplied.
- Replace absolute claims such as “zero loss” and “zero downtime” with precise, defensible wording approved by the project owner.
- Keep real experience and technologies, but avoid unsupported scale/latency/impact numbers.

**Dependencies or risks:**

- Requires human confirmation of which claims are factually supportable.
- Do not invent replacement achievements or metrics.

**Acceptance criteria:**

- No unsupported numeric performance claim appears as a real-world achievement.
- Simulator-only numbers are visibly labeled illustrative/simulated.
- “Production verified” is removed or backed by explicit evidence wording approved by the owner.
- Content remains specific and technically meaningful even without inflated numbers.

---

### Task 3 — Remove fake live operational signals and correct AI/simulation framing

**Severity:** Critical

**Affected files:**

- `src/components/Navbar.jsx`
- `src/components/Terminal.jsx`
- `src/components/Chatbot.jsx`
- `src/components/Simulator.jsx`
- `src/components/ArchitectureGraph.jsx`

**Issue:**

- Navbar latency is randomly generated but presented as live infrastructure telemetry.
- Terminal `bench` prints fixed benchmark results as though a real benchmark ran.
- Chatbot is described as AI even though it is keyword matching.
- Architecture snippets are labeled production snippets.

**Recommended solution:**

- Remove the random ping indicator or rename it as a decorative/illustrative status without latency.
- Remove `bench` or rename it to something clearly demonstrative, with output labeled as example data.
- Describe the assistant accurately as a local portfolio FAQ assistant.
- Rename architecture snippet files/labels to `illustrative-architecture-snippet.java` or similar.
- Add concise UI disclaimers where simulations are fictional.

**Dependencies or risks:**

- Some visual “live system” character will be reduced; preserve the visual identity without deceptive data.

**Acceptance criteria:**

- No random value is presented as real latency or system health.
- No fixed benchmark is presented as a live benchmark.
- Chatbot capabilities are described accurately.
- Production-sounding labels are replaced unless backed by evidence.

---

### Task 4 — Repair command palette, overlays, and mobile navigation interactions

**Severity:** High

**Affected files:**

- `src/App.jsx`
- `src/components/CommandPalette.jsx`
- `src/components/Navbar.jsx`
- `src/components/RecruiterModal.jsx`
- optionally a new shared modal/focus utility

**Issues:**

- Ctrl+K/Cmd+K does not open the palette.
- Mobile overlay has no visible close control.
- Recruiter modal does not close with Escape.
- Dialogs lack focus containment and restoration.
- Overlay state is not represented accessibly.

**Recommended solution:**

- Move global Ctrl+K handling to `App.jsx` or pass an explicit open callback to the global listener.
- Add a visible close button to the mobile menu and support Escape.
- Add Escape handling, focus trapping, initial focus, and focus restoration for modal/palette patterns.
- Add `role="dialog"`, `aria-modal="true"`, and accessible titles where appropriate.
- Add `aria-expanded` and `aria-controls` to navigation/menu triggers.

**Dependencies or risks:**

- Focus-trap behavior should be implemented carefully; avoid adding a dependency unless necessary.
- Must not break existing mouse interactions.

**Acceptance criteria:**

- Ctrl+K opens and closes the palette from a fresh page.
- Mobile menu can be closed without selecting a link.
- Escape closes recruiter modal, palette, and mobile menu.
- Keyboard focus enters the overlay on open and returns to the invoking control on close.
- Navbar CMD button continues to work.

---

### Task 5 — Fix hash navigation and deep-link behavior

**Severity:** High

**Affected files:**

- `src/App.jsx`
- `src/index.css`
- possibly `src/components/Navbar.jsx`

**Issue:**

Fresh loads of URLs such as `/#experience` remain at the top because sections do not exist when the browser first processes the hash.

**Recommended solution:**

- After initial render, inspect `window.location.hash` and scroll the matching section into view.
- Add `scroll-margin-top` or equivalent offset so fixed-header navigation does not obscure section starts.
- Ensure repeated in-page navigation remains smooth and does not double-scroll.
- Add `aria-current` or equivalent active-link state.

**Dependencies or risks:**

- Must account for `prefers-reduced-motion` when using smooth scrolling.
- Hash scrolling should not fight user scrolling after initial load.

**Acceptance criteria:**

- A fresh load of `/#experience` lands at the Experience section.
- Fresh loads of all valid section hashes land at their respective sections.
- Invalid hashes do not cause errors.
- Header does not cover section headings.
- In-page navbar navigation continues to work.

---

### Task 6 — Correct and centralize experience/date calculations

**Severity:** High

**Affected files:**

- `src/utils/experienceCalculator.js`
- `src/components/Hero.jsx`
- `src/components/Navbar.jsx`
- `src/components/Footer.jsx`
- `src/components/About.jsx`
- `src/components/Experience.jsx`
- `src/components/Terminal.jsx`
- `src/components/Chatbot.jsx`
- `src/components/RecruiterModal.jsx`
- `src/components/Skills.jsx`
- `index.html`

**Issue:**

Experience values are hardcoded in some places and dynamically calculated in others. Tata Elxsi duration and month counts are inconsistent. Current-role helper output can omit whole years.

**Recommended solution:**

- Define exact role start/end dates and display conventions in one data module.
- Decide whether end dates are inclusive or exclusive and implement that consistently.
- Use calendar-aware duration logic rather than only millisecond approximations.
- Recalculate static SEO text during content updates or use non-expiring wording such as “enterprise software engineering experience across...” where dynamic accuracy cannot be guaranteed.
- Remove unused or incorrect helper output.

**Dependencies or risks:**

- The project owner must confirm exact employment dates and preferred rounding.
- Search-result metadata cannot update dynamically after deployment unless statically regenerated.

**Acceptance criteria:**

- One source of truth produces all role-duration text.
- Tata Elxsi duration is internally consistent.
- Current role duration includes years when applicable.
- No stale `5.1+` text remains if the displayed dynamic value is different.
- Unit tests cover boundary dates and rounding behavior.

---

### Task 7 — Accessibility foundation: motion, contrast, labels, target size, and focus

**Severity:** High

**Affected files:**

- `src/index.css`
- `src/components/BackgroundCanvas.jsx`
- `src/components/MarqueeTicker.jsx`
- `src/components/Hero.jsx`
- `src/components/ThemeSwitcher.jsx`
- `src/components/Skills.jsx`
- `src/components/Terminal.jsx`
- `src/components/Simulator.jsx`
- `src/components/Chatbot.jsx`
- `src/components/Contact.jsx`
- `src/components/Navbar.jsx`

**Issues:**

- No active reduced-motion support.
- Muted text contrast is below WCAG AA in common combinations.
- Many controls are smaller than 24 px in at least one dimension.
- Several inputs rely on placeholders only.
- State is not exposed for filters/tabs.
- Focus indicators are missing or removed.

**Recommended solution:**

- Add a global `prefers-reduced-motion` CSS fallback and disable/reduce canvas, marquee, pulsing, rotating, and entrance animations accordingly.
- Raise muted/dim foreground colors or adjust background contrast to at least 4.5:1 for normal text.
- Ensure interactive controls meet at least 24×24 px minimum target size, preferably 44×44 px on touch layouts.
- Add explicit labels or `aria-label` to search, terminal, chatbot, and simulator inputs/selects.
- Add `aria-pressed` or tab semantics to filters/selectors.
- Add consistent `:focus-visible` styling.
- Mark decorative canvas/icons as aria-hidden where appropriate.

**Dependencies or risks:**

- Color adjustments should preserve the existing visual identity.
- Reduced motion must not remove content or functionality.

**Acceptance criteria:**

- Reduced-motion emulation stops or substantially reduces continuous animation.
- Normal text contrast is at least 4.5:1.
- Sampled visible controls meet the chosen target-size criterion.
- All form controls have programmatic labels.
- Keyboard focus is clearly visible on all interactive elements.
- No content becomes inaccessible when animations are disabled.

---

### Task 8 — Improve mobile layout for hero, cards, and navigation

**Severity:** High

**Affected files:**

- `src/components/Hero.jsx`
- `src/components/Systems.jsx`
- `src/components/Navbar.jsx`
- `src/index.css`

**Issue:**

At 375 px width, hero domain cards remain in three narrow columns and wrap heavily. Rotating titles can clip. Metric grids also compress into dense columns.

**Recommended solution:**

- Use one-column or horizontally scrollable card layouts below an appropriate breakpoint.
- Allow rotating hero text more vertical space or reduce text length/size on mobile.
- Change fixed metric grids to responsive auto-fit layouts.
- Keep touch targets comfortable and avoid horizontal page overflow.

**Dependencies or risks:**

- Requires visual regression review at 320, 375, 768, 1024, and desktop widths.
- Should preserve desktop visual design.

**Acceptance criteria:**

- At 375 px, hero cards are readable without dense three-column compression.
- No text clipping in rotating titles.
- No unintended horizontal page scrolling.
- Mobile menu is dismissible and usable.
- Layout remains acceptable at 320 px width.

---

### Task 9 — Repair metadata, favicon, and search/social discoverability

**Severity:** High

**Affected files:**

- `index.html`
- `public/`
- optionally `public/robots.txt`, `public/sitemap.xml`, local image assets
- deployment configuration/documentation

**Issue:**

The live site lacks a favicon and important SEO/social metadata. Existing description is stale and the OG image is not controlled locally.

**Recommended solution:**

- Add a local favicon/app icon and explicit links.
- Add canonical URL, `og:url`, Twitter card metadata, `theme-color`, and robots metadata where appropriate.
- Use controlled local Open Graph imagery if available; do not fabricate a visual identity asset.
- Add `robots.txt` and, if the final deployment URL is stable, a sitemap.
- Align static description with verified content after Task 6.
- Consider structured data (`Person`) only if factual and maintainable.

**Dependencies or risks:**

- Need the canonical production URL decision from Task 11.
- Social preview behavior should be tested after deployment.

**Acceptance criteria:**

- Browser console no longer shows a favicon 404.
- HTML contains accurate title/description/canonical/OG/Twitter metadata.
- No stale experience number appears in metadata.
- `robots.txt` is served correctly.
- Social preview metadata uses controlled, non-secret assets.

---

### Task 10 — Dependency vulnerability and maintenance remediation

**Severity:** High

**Affected files:**

- `package.json`
- `package-lock.json`

**Issue:**

`npm audit --package-lock-only` reports:

- `cross-spawn`: critical command/argument injection advisories.
- `brace-expansion`: high-severity denial-of-service advisories.
- `source-map-js`: high-severity denial-of-service advisory.
- `vite`: high-severity advisories in the currently locked major line.
- `esbuild`: moderate development-server advisory.

Several packages are also behind current major versions. `eslint@9.39.5` emitted a deprecation warning during install.

**Recommended solution:**

- First apply non-breaking audit fixes and re-run audit.
- Evaluate a controlled Vite major upgrade separately; do not use `npm audit fix --force` blindly.
- Remove unused `@types/*` packages if the project remains JavaScript-only, or replace them with a deliberate TypeScript migration plan.
- Decide whether to remain on React 18 for now or plan React 19 separately; do not combine framework upgrades with security remediation.
- Document the support status of chosen versions.

**Dependencies or risks:**

- Vite 8 and ESLint 10 are major upgrades and may require configuration changes.
- React 19 migration should not be assumed; test framer-motion compatibility before considering it.

**Acceptance criteria:**

- `npm audit --package-lock-only` reports zero vulnerabilities, or every remaining advisory is documented with a justified mitigation.
- `npm ci`, `npm run build`, and `npm run lint` pass.
- No unnecessary dependency remains.
- Major upgrades are isolated in reviewable commits/tasks.

---

### Task 11 — Align deployment configuration and release documentation

**Severity:** Medium

**Affected files:**

- `.github/workflows/deploy.yml`
- `README.md`
- optionally Vercel configuration/documentation
- `vite.config.js`

**Issue:**

The workflow targets GitHub Pages while the repository About section references a Vercel deployment. The production deployment path is ambiguous. The workflow does not enforce lint/test/audit quality gates.

**Recommended solution:**

- Decide whether Vercel, GitHub Pages, or both are intentional.
- Document the production deployment path and preview behavior.
- Either remove/disable unused deployment automation or make it accurate.
- Add appropriate CI quality gates after lint/test/audit are fixed.
- Keep `base: './'` only if needed by the selected hosting target; document why.

**Dependencies or risks:**

- Requires human confirmation of the intended hosting platform.
- Do not delete the GitHub Pages workflow until deployment ownership is decided.

**Acceptance criteria:**

- One documented production deployment path exists.
- CI/CD configuration matches that path.
- Deployment docs explain build output, environment expectations, and rollback/preview behavior.
- CI does not deploy code that fails required quality gates.

---

### Task 12 — Establish a clean lint and code-correctness baseline

**Severity:** High

**Affected files:**

- `eslint.config.js`
- `src/components/ArchitectureGraph.jsx`
- `src/components/BackgroundCanvas.jsx`
- `src/components/CommandPalette.jsx`
- `src/components/Contact.jsx`
- `src/components/Experience.jsx`
- `src/components/Hero.jsx`
- `src/components/Milestones.jsx`
- `src/components/Navbar.jsx`
- `src/components/RecruiterModal.jsx`
- `src/components/Simulator.jsx`
- `src/components/Skills.jsx`
- `src/hooks/useInView.js`
- `src/hooks/useScrollSpy.js`
- `src/utils/experienceCalculator.js`

**Issue:**

`npm run lint` currently fails with 27 errors and 1 warning, including unused variables/imports, missing prop validation, unescaped entities, invalid comment text in JSX, and hook dependency issues.

**Recommended solution:**

- Remove unused variables/imports or complete the intended use.
- Fix hook dependencies without hiding real warnings.
- Fix JSX text/comment escaping.
- Decide how props should be typed in a JavaScript codebase:
  - use `prop-types` intentionally, or
  - migrate selected components to TypeScript as a separate, deliberate task.
- Avoid disabling rules globally just to make lint pass.

**Dependencies or risks:**

- Prop-validation strategy should be decided before implementation.
- Some lint failures overlap with security/content refactors and should be sequenced after those tasks.

**Acceptance criteria:**

- `npm run lint` exits 0.
- No unused state or imports remain.
- Hook dependency warnings are fixed rather than suppressed.
- Rule disables, if any, are narrowly scoped and justified.

---

### Task 13 — Centralize portfolio content and reduce duplication

**Severity:** Medium

**Affected files:**

- New content/data module under `src/data/` or equivalent
- `src/components/Hero.jsx`
- `src/components/About.jsx`
- `src/components/Experience.jsx`
- `src/components/Milestones.jsx`
- `src/components/Terminal.jsx`
- `src/components/Chatbot.jsx`
- `src/components/RecruiterModal.jsx`
- `src/components/Skills.jsx`
- `src/components/Systems.jsx`

**Issue:**

Roles, skills, contact details, claims, and project descriptions are repeated in many components. This makes updates error-prone and has already produced inconsistent experience values.

**Recommended solution:**

- Create typed or well-documented data structures for roles, skills, contact channels, simulator scenarios, and verified claims.
- Keep presentational components separate from content.
- Reuse shared components for tags, section headers, cards, and metric rows.
- Migrate one section at a time to keep reviews small.

**Dependencies or risks:**

- Depends on Tasks 2, 3, and 6 for accurate content.
- Should not become a broad visual rewrite.

**Acceptance criteria:**

- Role/company/date/contact text is defined once and consumed everywhere needed.
- Updating one data field updates all dependent UI surfaces.
- No duplicate inconsistent tenure or contact strings remain.
- Each refactor task is limited to one or two sections.

---

### Task 14 — Optimize icons, fonts, canvas, and initial asset loading

**Severity:** Medium

**Affected files:**

- `index.html`
- `src/components/BackgroundCanvas.jsx`
- `src/components/Hero.jsx`
- `src/index.css`
- components using FontAwesome icons
- optionally new local icon/image assets

**Issue:**

FontAwesome accounts for most observed initial transfer weight. Google Fonts requests many weights. Continuous canvas animation is expensive and not motion-aware. Heavy sections load upfront.

**Recommended solution:**

- Replace full FontAwesome CSS with a small local icon system or a tree-shaken approach only if it does not add unnecessary complexity.
- Reduce font families/weights to those actually used.
- Add device-pixel-ratio-aware canvas sizing, pause work when not visible, skip animation under reduced motion, and reduce unnecessary shadow/connection work.
- Use a local optimized avatar asset if available and appropriate.
- Consider lazy loading below-the-fold heavy interactions after correctness fixes.

**Dependencies or risks:**

- Icon migration must preserve visual quality and accessibility labels.
- Do not add a new icon dependency unless it is demonstrably smaller or simpler than local SVG symbols.

**Acceptance criteria:**

- Initial transfer weight is measurably reduced compared with the audit baseline.
- Canvas animation does not run in reduced-motion mode.
- No visual regression in desktop/mobile hero and section icons.
- Build output sizes are reported before/after.

---

### Task 15 — Add focused automated tests and interaction smoke checks

**Severity:** Medium

**Affected files:**

- `package.json`
- new test files under `src/` or `tests/`
- CI workflow
- utilities/components under test

**Issue:**

No automated tests exist. Current defects include regressions that tests could catch: broken keyboard shortcut, incorrect date math, HTML injection, and navigation problems.

**Recommended solution:**

- Introduce a minimal Vite-native test setup rather than broad test infrastructure.
- Prioritize utility tests for `experienceCalculator`.
- Add component tests for safe terminal/chatbot rendering and command palette behavior.
- Add a small browser smoke checklist or automated browser test for critical interactions if justified.
- Wire tests into CI only after they are stable locally.

**Dependencies or risks:**

- Test dependencies should be limited and justified.
- Do not use tests as a substitute for manual accessibility/responsive review.

**Acceptance criteria:**

- `npm test` exists and passes.
- Tests cover date edge cases, HTML escaping, and at least one critical interaction.
- CI runs tests before build/deploy.
- No test is marked passing unless actually executed.

---

### Task 16 — Replace template README with accurate project documentation

**Severity:** Medium

**Affected files:**

- `README.md`
- `docs/IMPROVEMENT_PLAN.md`
- optionally additional architecture/deployment docs

**Issue:**

README is the default Vite template and does not explain the portfolio.

**Recommended solution:**

Document:

- Project purpose and feature overview.
- Tech stack.
- Local setup and available scripts.
- Architecture overview.
- Deployment path and production URL.
- Verification commands.
- Accessibility/performance notes.
- Content ownership and rules for updating claims.
- Screenshots only after UI stabilization.

**Dependencies or risks:**

- Depends on deployment decision and completed implementation work.
- Screenshots should not be added until responsive fixes are complete.

**Acceptance criteria:**

- README describes this actual project, not the Vite template.
- A new contributor can install, run, build, lint, test, and deploy using documented commands.
- Documentation matches the real implementation.

---

### Task 17 — Remove dead template remnants and clarify package identity

**Severity:** Low

**Affected files:**

- `src/App.css`
- `src/assets/react.svg`
- `public/vite.svg`
- `package.json`

**Issue:**

Default Vite assets/styles remain unused. Package metadata is generic.

**Recommended solution:**

- Remove unused template files only after confirming no hidden references.
- Set accurate package name/private metadata.
- Use a real favicon/app icon rather than the default Vite asset.

**Dependencies or risks:**

- Low risk, but file removal should be a separate reviewable change.
- Do not remove `public/vite.svg` until the replacement favicon exists or references are updated.

**Acceptance criteria:**

- No unused Vite template asset remains.
- Package metadata identifies the portfolio project.
- Build passes.

## 5. Recommended execution order

1. Task 1 — security fix for HTML injection.
2. Tasks 2–3 — credibility and truthful-signal cleanup.
3. Task 4 — broken overlay/navigation interactions.
4. Task 5 — deep-link navigation.
5. Task 6 — date/content correctness.
6. Tasks 7–8 — accessibility and responsive correctness.
7. Tasks 9–11 — metadata, dependency security, deployment alignment.
8. Task 12 — lint baseline.
9. Tasks 13–14 — maintainability and performance refinement.
10. Task 15 — automated regression coverage.
11. Tasks 16–17 — final documentation and cleanup.

This order prioritizes correctness, security, and credibility before visual or architectural refinement.

## 6. Explicit non-goals for the implementation phase unless separately approved

- No complete visual redesign.
- No invented projects, achievements, metrics, testimonials, or architecture statistics.
- No production-company confidential details, proprietary payloads, endpoints, or internal architecture evidence.
- No blind major framework upgrades.
- No removal of the existing cyber/glassmorphism visual identity unless a usability defect requires it.
- No commit, push, deployment, or public release without explicit approval.

## 7. Open questions requiring owner input before implementation

1. Which performance/scale claims, if any, are supported by evidence that may safely be shown publicly?
2. Should the canonical production host be Vercel or GitHub Pages?
3. Is there an approved resume PDF or project artifact that can be linked?
4. Are Instagram and Facebook intended to remain in a recruiter-focused professional portfolio?
5. Should the assistant remain a local FAQ assistant, or should it be simplified/removed?
6. Should props be validated with `prop-types`, or is a deliberate TypeScript migration preferred later?
7. Should sound effects remain enabled by default, or become opt-in?
