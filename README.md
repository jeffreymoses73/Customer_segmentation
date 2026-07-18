<p align="center">
  <img src="https://img.shields.io/badge/vite-8.1.1-%23646CFF?logo=vite&logoColor=white&style=for-the-badge" alt="Vite" />
  <img src="https://img.shields.io/badge/react-19.2.7-%2320232a?logo=react&logoColor=white&style=for-the-badge" alt="React" />
  <img src="https://img.shields.io/badge/recharts-3.9.2-%2322b5bf?logo=chartdotjs&logoColor=white&style=for-the-badge" alt="Recharts" />
  <img src="https://img.shields.io/badge/Oxlint-1.71-%234a4a4a?logo=eslint&logoColor=white&style=for-the-badge" alt="Oxlint" />
</p>

<h1 align="center">📊 Customer Segmentation Dashboard</h1>

<p align="center">
  <b>Interactive analytics dashboard</b> — explore customer segments through dynamic filters, charts, and a data table.<br />
  Built with React 19 + Vite 8 + Recharts.
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-try-it-now">Try It Now</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-build--preview">Build</a> •
  <a href="#-deploy">Deploy</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-project-structure">Structure</a>
</p>

---

## 🚀 Try It Now

<p align="center">
  <a href="https://stackblitz.com/github/your-username/your-repo/tree/main/frontend">
    <img src="https://img.shields.io/badge/Open%20in-StackBlitz-%231269D3?logo=stackblitz&style=for-the-badge" />
  </a>
  <a href="https://codesandbox.io/p/sandbox/github/your-username/your-repo">
    <img src="https://img.shields.io/badge/Open%20in-CodeSandbox-%23151215?logo=codesandbox&style=for-the-badge" />
  </a>
</p>

---

## ✨ Features

| Area | Details |
|------|---------|
| 🔍 **Live Filters** | Segment, gender, age group, purchase range — all reactive |
| 📈 **5 Chart Types** | Pie, bar, grouped bar, scatter, and distribution charts |
| 📋 **Data Table** | Sortable customer records with hover highlights |
| 📊 **Stat Cards** | Live summary metrics that update with every filter |
| ⚡ **Instant Feedback** | All charts and stats re-render in real time via `useMemo` |

### Dashboard Sections

1. **Sidebar Filters** — narrow down by segment, gender, age group, or purchase amount
2. **Summary Stats** — total customers, avg purchase, avg income, high-value count
3. **Charts Grid** — segment distribution, purchase by segment, gender breakdown, age groups, income vs purchase scatter
4. **Customer Table** — scrollable, sortable data with all attributes

---

## ⚡ Quick Start

```bash
# one-command setup
npx degit your-username/your-repo/frontend my-dashboard && cd my-dashboard && npm install && npm run dev
```

Or step by step:

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
```

```bash
npm run lint     # run Oxlint
```

---

## 🔨 Build & Preview

```bash
npm run build    # outputs production files to dist/
npm run preview  # serve the production build locally
```

> **Note:** `dist/` is the default publish directory for both Vercel and Netlify.

---

## 🚢 Deploy

<p align="center">
  <a href="https://app.netlify.com/start/deploy?repository=https://github.com/your-username/your-repo">
    <img src="https://www.netlify.com/img/deploy/button.svg" alt="Deploy to Netlify" />
  </a>
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/your-username/your-repo">
    <img src="https://vercel.com/button" alt="Deploy with Vercel" />
  </a>
</p>

Zero-config deployment — both platforms auto-detect Vite:

| Platform | Config | Build | Publish Dir | Notes |
|----------|--------|-------|-------------|-------|
| **Vercel** | `vercel.json` | `npm run build` | `dist` | Auto-detects Vite framework |
| **Netlify** | `netlify.toml` | `npm run build` | `dist` | Node 20 via `[build.environment]` |

<details>
<summary><b>📄 vercel.json</b></summary>

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install"
}
```

</details>

<details>
<summary><b>📄 netlify.toml</b></summary>

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"
```

</details>

---

## 🧰 Tech Stack

| Tool | Badge | Purpose |
|------|-------|---------|
| [Vite](https://vite.dev) | [![Vite](https://img.shields.io/badge/Vite-8.1.1-%23646CFF?logo=vite)](https://vite.dev) | Bundler & dev server |
| [React](https://react.dev) | [![React](https://img.shields.io/badge/React-19.2.7-%2320232a?logo=react)](https://react.dev) | UI library |
| [Recharts](https://recharts.org) | [![Recharts](https://img.shields.io/badge/Recharts-3.9.2-%2322b5bf?logo=chartdotjs)](https://recharts.org) | Charting library |
| [Oxlint](https://oxc.rs) | [![Oxlint](https://img.shields.io/badge/Oxlint-1.71.0-%234a4a4a?logo=eslint)](https://oxc.rs) | Linter |

---

## 📁 Project Structure

<details>
<summary><b>Click to expand</b></summary>

```
frontend/
├── public/                  # Static assets
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/          # React components
│   │   ├── StatCard.jsx              # Summary stat card
│   │   ├── Filters.jsx               # Sidebar filter controls
│   │   ├── SegmentPieChart.jsx       # Segment distribution pie
│   │   ├── PurchaseBySegmentChart.jsx# Avg purchase by segment
│   │   ├── GenderChart.jsx           # Gender breakdown
│   │   ├── IncomeVsPurchaseChart.jsx # Scatter plot
│   │   ├── AgeGroupChart.jsx         # Age group distribution
│   │   └── DataTable.jsx             # Sortable customer table
│   ├── data/
│   │   └── customers.js    # 50 synthetic customer records
│   ├── App.jsx              # Root component
│   ├── App.css              # App styles
│   ├── index.css            # Global styles
│   └── main.jsx             # Entry point
├── dist/                    # Build output (gitignored)
├── index.html               # HTML entry
├── vercel.json              # Vercel deployment config
├── netlify.toml             # Netlify deployment config
├── vite.config.js           # Vite configuration
├── package.json
└── README.md
```

</details>

---

## 🗃️ Dataset

50 synthetic customer records with the following attributes:

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Unique customer ID |
| `name` | string | Customer name |
| `age` | number | Age in years |
| `gender` | string | `Male` / `Female` |
| `income` | number | Annual income (USD) |
| `amount` | number | Total purchase amount (USD) |
| `segment` | string | Segment label: `High Value`, `Loyal`, `At Risk`, `New` |
| `ageGroup` | string | `Young`, `Middle`, `Senior` |

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feat/amazing`)
3. Commit your changes (`git commit -m 'feat: add amazing thing'`)
4. Push (`git push origin feat/amazing`)
5. Open a Pull Request

---

## 📄 License

MIT — feel free to use, modify, and share.
