# Chad Rothermel — Interactive Enterprise Systems Architect Portfolio

> **Live Site:** [https://chadrothermel-dev.github.io/](https://chadrothermel-dev.github.io/)

A modern, interactive portfolio and technical resume for **Chad Rothermel** — Enterprise Systems Architect & Senior Cloud, Infrastructure, and AI-Enabled Automation Engineer. Designed for hiring managers, engineering leaders, and technical interviewers to quickly inspect architecture depth, verified production metrics, open-source tooling, and print/export an exact 1-page executive resume.

---

## Key Features

- **Interactive Enterprise Architecture Blueprint** — Clickable SVG hybrid-cloud topology spanning Hybrid Cloud & Identity (Azure Arc, AWS, Entra ID, M365, Intune), IaC & AI Automation (Terraform, PowerShell, Ansible, Azure DevOps, Copilot Studio, Azure AI Foundry), Observability & SIEM (Cribl, Sentinel, Elastic, SolarWinds), Data Security & DR (Purview, CyberArk, Rubrik, Veeam), and Virtualization & HCI (Dell Apex, VMware vSphere, VxRail).
- **Executive Impact Strip & Recruiter Lens** — Clickable single-line KPI cards (`20+ yrs`, `2,000+ servers`, `~$85K/yr saved`, `-30% / -40% SIEM`, `15+ hrs/wk`, `99.95% uptime & 6 clean audits`) and domain filter pills (`Cloud & Identity`, `AI & IaC Automation`, `Security, SIEM & DR`, `Virtualization & HCI`) that dynamically spotlight relevant accomplishments across experience and skills.
- **Command Palette (`Ctrl+K` / `⌘K`) & Interactive Architect CLI** — Accessible (`role="dialog"`, `aria-modal="true"`) keyboard-driven quick navigation plus a built-in `chad@arch:~$` terminal supporting `whoami`, `metrics`, `stack`, `experience`, `projects`, `contact`, `clear`, and `help`.
- **Open-Source Proof of Engineering** — Showcases 9 public GitHub automation, KPI tracking, security, compliance auditing, and cloud documentation repositories (`vmware-server-builder`, `syseng-kpi-tracker`, `cipherforge`, `tfsmith`, `azure-health-report`, `aws-health-report`, `vmware-cis-compliance-report`, `sql-cis-compliance-report`, `my_skills`) with live GitHub API enrichment and graceful static fallback.
- **Exact 1-Page Executive Print / PDF Mode** — Dedicated print-only resume layout (`PrintableResume.tsx`) styled via `@media print` for US Letter portrait output. Clicking **Print / Save PDF Resume** (or pressing `Ctrl+P` / `⌘P`) hides the interactive web UI and outputs a clean, single-page ATS-ready resume with navy `#1B365D` headers, section rules, right-aligned italic dates, and bolded key metrics.
- **Adaptive Dark / Light Theme** — Defaults to a high-contrast dark blueprint aesthetic with a one-click Light Mode toggle and `prefers-reduced-motion` support.
- **Privacy-First & Edge Analytics** — Integrated with **Cloudflare Web Analytics** (cookie-free beacon) plus an optional **Cloudflare Worker + D1** logger (`analytics-worker/`) for detailed IP, ISP/company (`asOrganization`), city/region, browser/OS, UTM source, and interaction telemetry.

---

## Tech Stack

- **Framework:** React 19 + TypeScript 5.8
- **Build Tool:** Vite 8 (Rolldown)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Icons:** Motion (`motion/react`), Lucide React, custom inline SVG brand icons
- **CI/CD & Hosting:** GitHub Actions → GitHub Pages (`https://chadrothermel-dev.github.io/`)
- **Analytics:** Cloudflare Web Analytics + optional Cloudflare Worker & D1 SQLite visitor logger

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Actions build & Pages deploy
├── analytics-worker/              # Optional Cloudflare Worker + D1 IP/browser/company logger
│   ├── worker.js                  # Edge logger (/hit) & protected /stats dashboard
│   ├── schema.sql                 # D1 SQLite schema for visits table
│   ├── wrangler.toml              # Wrangler deployment configuration
│   └── DEPLOY.md                  # Step-by-step Cloudflare Worker setup guide
├── public/favicon.svg             # Custom CR geometric monogram favicon
├── index.html                     # SEO / OpenGraph metadata & Google Fonts
└── src/
    ├── App.tsx                    # Root shell pairing interactive UI + PrintableResume
    ├── index.css                  # Tailwind v4 theme, blueprint grid & @media print rules
    ├── utils/
    │   └── analytics.ts           # Non-blocking event beacon for Cloudflare Worker
    ├── data/
    │   └── resumeData.ts          # Structured resume, metrics, topology & GitHub portfolio data
    └── components/
        ├── Navbar.tsx             # Floating glass nav, ⌘K trigger, CLI, print & theme toggle
        ├── Hero.tsx               # Executive intro, quick-copy contact & 6-card KPI strip
        ├── ArchitectureBlueprint.tsx # Interactive SVG hybrid-cloud topology + live inspector
        ├── ExperienceTimeline.tsx # Recruiter Lens filterable career timeline
        ├── SkillsMatrix.tsx       # 4-pillar capability matrix & education strip
        ├── OpenSourceShowcase.tsx # Public GitHub repos with live star/fork stats
        ├── CommandPalette.tsx     # ⌘K command palette + interactive CLI terminal
        ├── PrintableResume.tsx    # Dedicated 1-page print-only executive resume layout
        ├── Footer.tsx             # Contact CTA card & quick actions
        └── GitHubIcon.tsx         # Custom inline GitHub SVG icon
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Updating Content

- **Interactive site data** (metrics, architecture nodes, experience, skills, featured repos): edit [`src/data/resumeData.ts`](src/data/resumeData.ts).
- **Exact 1-page printed resume layout** (custom inline bolding and print-specific formatting): edit [`src/components/PrintableResume.tsx`](src/components/PrintableResume.tsx) and the `@media print` section in [`src/index.css`](src/index.css).
- Push changes to `main` and [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) will automatically rebuild and publish to [https://chadrothermel-dev.github.io/](https://chadrothermel-dev.github.io/).

---

## Changelog

### 2026-12-18
- **Visitor Logger CORS Fix:** Updated `src/utils/analytics.ts` to send preflight-free `fetch` (`credentials: 'omit'`, `text/plain`) and added `Access-Control-Allow-Credentials: true` in `analytics-worker/worker.js` so browsers never silently drop `sendBeacon` requests.
- **Open-Source Showcase Refresh:** Added `vmware-server-builder`, `syseng-kpi-tracker`, and `cipherforge` to `OPEN_SOURCE_PROJECTS` in `src/data/resumeData.ts`, updated `my_skills` to 67 audited skills, and added TypeScript/JavaScript language indicators in `src/components/OpenSourceShowcase.tsx`.

### 2026-12-16
- **Cloudflare Worker + D1 Visitor Telemetry:** Added `analytics-worker/` (`worker.js`, `schema.sql`, `wrangler.toml`, `DEPLOY.md`) and `src/utils/analytics.ts` (wired via `VITE_TRACKER_URL`) to capture visitor IP, ISP/company (`asOrganization`), city/region/country, browser/OS, UTM source, and interactive events into a private `/stats` dashboard.
- **Availability Banner Update:** Added **Senior Systems Administrator** to the hero availability badge in `src/data/resumeData.ts`.
- **Cloudflare Web Analytics:** Added privacy-first, cookie-free Cloudflare Web Analytics beacon to `index.html` for tracking site views, referrers, and Core Web Vitals.
- **Exact 1-Page Print / PDF Resume:** Added dedicated `PrintableResume` component (`src/components/PrintableResume.tsx`) and US Letter `@media print` stylesheet in `src/index.css` so printing produces a clean single-page executive resume matching the official PDF layout (centered navy header, section bottom borders, right-aligned italic dates, and bolded metrics).
- **Documentation:** Created and updated `README.md` with live site links, feature breakdown, project structure, update workflow, and changelog.
- **UI Polish & Accessibility:** Tightened Hero KPI card typography (`whitespace-nowrap`) so all 6 metric cards stay single-line aligned above the fold on desktop, and added `role="dialog"` / `aria-modal="true"` to the Command Palette & CLI modal.
- **Initial Release & GitHub Pages CI/CD:** Built and deployed the interactive portfolio with React 19, TypeScript 5.8, Vite 8, Tailwind CSS v4, Motion, Interactive Architecture Blueprint, Recruiter Lens filters, Command Palette / Engineer CLI, and automated GitHub Pages deployment.

---

## Contact

- **Website:** [https://chadrothermel-dev.github.io/](https://chadrothermel-dev.github.io/)
- **GitHub:** [https://github.com/chadrothermel-dev](https://github.com/chadrothermel-dev)
- **Email:** crothermel@gmail.com
