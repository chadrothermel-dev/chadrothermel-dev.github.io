# Chad Rothermel — Interactive Enterprise Systems Architect Portfolio

> **Live Site:** [https://chadrothermel-dev.github.io/](https://chadrothermel-dev.github.io/)

A modern, interactive portfolio and technical resume for **Chad Rothermel** — Enterprise Systems Architect & Senior Cloud, Infrastructure, and AI-Enabled Automation Engineer. Designed for hiring managers, engineering leaders, and technical interviewers to quickly inspect architecture depth, verified production metrics, and open-source work.

---

## Key Features

- **Interactive Enterprise Architecture Blueprint** — Clickable SVG hybrid-cloud topology spanning Hybrid Cloud & Identity (Azure Arc, AWS, Entra ID, M365, Intune), IaC & AI Automation (Terraform, PowerShell, Ansible, Azure DevOps, Copilot Studio, Azure AI Foundry), Observability & SIEM (Cribl, Sentinel, Elastic, SolarWinds), Data Security & DR (Purview, CyberArk, Rubrik, Veeam), and Virtualization & HCI (Dell Apex, VMware vSphere, VxRail).
- **Executive Impact Strip & Recruiter Lens** — Clickable KPI cards and domain filter pills (`Cloud & Identity`, `AI & IaC Automation`, `Security, SIEM & DR`, `Virtualization & HCI`) that dynamically spotlight relevant accomplishments across experience and skills.
- **Command Palette (`Ctrl+K` / `⌘K`) & Interactive Architect CLI** — Keyboard-driven quick navigation plus a built-in `chad@arch:~$` terminal supporting `whoami`, `metrics`, `stack`, `experience`, `projects`, `contact`, and `help`.
- **Open-Source Proof of Engineering** — Showcases public GitHub automation, compliance auditing, and cloud documentation repositories with live GitHub API enrichment and graceful static fallback.
- **Dark / Light Theme & ATS-Friendly Print Mode** — Defaults to a high-contrast dark blueprint aesthetic with a one-click Light Mode toggle and `@media print` styling for clean PDF resume exports.

---

## Tech Stack

- **Framework:** React 19 + TypeScript 5.8
- **Build Tool:** Vite 8 (Rolldown)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Icons:** Motion (`motion/react`) + Lucide React
- **CI/CD & Hosting:** GitHub Actions → GitHub Pages (`https://chadrothermel-dev.github.io/`)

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

All resume content, metrics, architecture topology nodes, experience entries, skills, and featured repositories live in a single typed file:

- [`src/data/resumeData.ts`](src/data/resumeData.ts)

Push any changes to the `main` branch and [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) will automatically rebuild and publish the updated site to [https://chadrothermel-dev.github.io/](https://chadrothermel-dev.github.io/).

---

## Contact

- **Website:** [https://chadrothermel-dev.github.io/](https://chadrothermel-dev.github.io/)
- **GitHub:** [https://github.com/chadrothermel-dev](https://github.com/chadrothermel-dev)
- **Email:** crothermel@gmail.com
