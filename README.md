# Siddesh Veerappa Chavadi — Software Specialist Portfolio

A single-page React portfolio for Siddesh Veerappa Chavadi, a Bengaluru-based Software Specialist working across Connected Vehicle IoT, Telecom OSS/BSS Service Order Management (SOM), and Smart Grid cloud platforms.

Live site: <https://portfolio-seven-alpha-swzri0ij0f.vercel.app/>

## What this project is

This is not the default Vite template. It is an interactive engineering portfolio designed to present real work experience, domain knowledge, and architecture interests in a compact recruiter- and interviewer-friendly format.

The portfolio includes:

- Responsive hero and professional experience timeline
- Interactive architecture topology with illustrative Java/Spring code blueprints
- Multi-domain distributed-systems simulator for:
  - Automotive Connected Vehicle FOTA/MQTT flows
  - Telecom SOM/Kafka order orchestration
  - Smart Grid cron aggregation and database migration flows
- Interactive command-line interface with portfolio commands
- Local FAQ chatbot implemented with controlled, safe rendering
- Command palette navigation (`Ctrl+K` / `Cmd+K`)
- Recruiter quick brief dialog with copyable plain-text summary
- Theme accent switcher, optional sound effects, mobile navigation, and back-to-top control
- SEO metadata, SVG favicon, `robots.txt`, and sitemap

Simulator output is generated locally in the browser. Transaction IDs, timings, payload values, and benchmark examples are illustrative demonstrations, not production measurements.

## Technology stack

- React 18
- Vite 7
- framer-motion
- Plain CSS design system in `src/index.css` plus component-scoped styles
- Vitest for focused unit/rendering tests
- ESLint for static checks

No backend service is required. The FAQ assistant is a local rule-based responder; it does not send visitor input to a server.

## Project structure

```text
.
├── public/                    # Static metadata assets (favicon, robots, sitemap)
├── src/
│   ├── components/            # Portfolio sections and interactive UI
│   ├── hooks/                 # Scroll-spy and intersection-observer hooks
│   ├── test/                  # Vitest unit/render tests
│   ├── utils/                 # Experience calculations and sound effects
│   ├── App.jsx                # Application composition and overlay state
│   ├── main.jsx               # React entry point
│   └── index.css              # Design tokens, layout, accessibility, responsive CSS
├── docs/
│   └── IMPROVEMENT_PLAN.md    # Audit findings and implementation plan
├── .github/workflows/         # Optional GitHub Pages deployment workflow
├── index.html                 # SEO/social metadata and external font/icon assets
└── vite.config.js             # Vite configuration
```

## Architecture notes

### Rendering model

The application is a Vite-powered React single-page application. There is no client-side router; section navigation uses hash links such as `#experience` and `#simulators`. A post-render deep-link correction in `App.jsx` ensures fresh hash navigation lands below the fixed header.

### Content and date calculations

Career dates and duration formatting are centralized in `src/utils/experienceCalculator.js`. Components use the shared calculations instead of independently hardcoding total experience or role durations.

### Safe user-generated content rendering

Terminal commands escape user-entered text before placing it in controlled terminal output. Chatbot messages use `SafeMarkdown`, a small renderer supporting only line breaks, bold text, and safe `http`, `https`, `mailto`, and `tel` links. Raw visitor HTML is rendered as text rather than interpreted as markup.

### Accessibility and motion

The stylesheet includes visible focus styling, touch-friendly control sizing, responsive layout rules, and `prefers-reduced-motion` handling. The animated background canvas renders a static frame when reduced motion is requested.

### AI assistant backend

The chatbot first calls `POST /api/chat`, a Vercel serverless function in `api/chat.js` that proxies visitor questions to the Gemini API with a system prompt grounded in the portfolio's actual resume facts. The API key is read from the `GEMINI_API_KEY` environment variable server-side and is never exposed to browsers. If the backend is unreachable, unconfigured, rate-limited, or fails, the chatbot transparently falls back to the built-in keyword knowledge base.

The function enforces a 500-character input limit, a soft per-IP rate limit (10 requests/minute, best-effort across ephemeral serverless instances), and a short output cap. The system prompt instructs the model to only use the provided facts and to decline unrelated questions.

**Setup (required for the AI answers to work in production):**

1. Create a free API key at [Google AI Studio](https://aistudio.google.com/apikey).
2. In the Vercel project dashboard, add an environment variable named `GEMINI_API_KEY` with that key.
3. Redeploy. The `api/chat.js` function deploys automatically with the site.
4. The function automatically tries current free-tier models in order (`gemini-3.8-flash`, `gemini-3.5-flash-lite`, `gemini-2.5-flash-lite`) so a retired model name does not break the assistant; optionally pin a model with a `GEMINI_MODEL` variable.

Never commit the API key to the repository. The free tier is sufficient for portfolio traffic; if the quota is exhausted, visitors still receive keyword-based answers.

## Getting started

Prerequisites:

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 7)
- npm

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Verification commands

Run the automated tests:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Check dependency vulnerabilities:

```bash
npm audit
```

## Build and deployment

`npm run build` outputs static assets to `dist/`.

The live site is currently hosted on Vercel at the URL above. The repository also contains a GitHub Actions workflow for GitHub Pages deployment; that workflow installs dependencies, runs verification, builds `dist/`, and can deploy it to GitHub Pages if Pages is enabled for the repository.

## Screenshots

| Desktop hero | Simulation lab | Mobile hero |
| --- | --- | --- |
| ![Desktop hero and telemetry dashboard](docs/screenshots/desktop-hero.png) | ![Interactive multi-domain simulation lab](docs/screenshots/desktop-simulator.png) | ![Mobile responsive hero layout](docs/screenshots/mobile-hero.png) |

## Maintenance notes

- Do not add quantitative performance, scale, or production claims unless they are supported by evidence approved for public use.
- Keep simulator numbers clearly framed as illustrative local demonstrations.
- Keep role dates in `src/utils/experienceCalculator.js` rather than duplicating durations across components.
- Run `npm test`, `npm run lint`, and `npm run build` before publishing changes.
