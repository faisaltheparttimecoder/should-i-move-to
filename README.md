<div align="center">

# 🇮🇪 Should I Move To…?

### _Compare · Discover · Decide_

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Visit_Site-6ee7b7?style=for-the-badge)](https://faisaltheparttimecoder.github.io/should-i-move-to/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![Made with Love](https://img.shields.io/badge/Made_with-❤️-red?style=for-the-badge)](https://github.com/faisaltheparttimecoder)

---

_"Which Irish county actually suits my life best?"_

A static, client-side comparison tool for Ireland's **32 counties** across **17 categories** — cost of living, safety, healthcare, jobs, lifestyle, community, and more — adjusted to your life stage, work pattern, and priorities. No backend, no accounts, no tracking.

</div>

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for GitHub Pages

```bash
npm run build
```

Output goes to `docs/`. Configure GitHub Pages to serve from the `docs/` folder on your main branch.

## Stack

- **Vite + React + TypeScript** (strict mode)
- **TailwindCSS** for styling
- **React Router** with hash routing for GitHub Pages compatibility

## Data

County data lives in `data/counties.ts` — a single TypeScript file exporting all 32 counties grouped by province (Leinster, Munster, Connacht, Ulster). The schema is defined in `data/schema.ts` with 17 metric interfaces covering cost of living, safety, economy, healthcare, transport, environment, education, child-friendliness, housing, community, work-life balance, lifestyle, social scene, job market, networking, emotional wellbeing, and future stability.

## Features

- Compare up to 4 counties side by side
- Province-grouped county selector
- 17 metric categories with visual bars and score indicators
- Profile-aware comparisons (life stage, kids, work pattern, car, pets)
- Shareable comparison URLs

## Licence

TBD
