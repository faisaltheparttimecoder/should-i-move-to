# Should I Move To…?

**What actually changes if you move from one place to another in Ireland?**

A static web app that compares costs, commute, schools, healthcare and quality of life between Irish locations — adjusted to your household, work pattern, and whether you have a car.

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
- **Framer Motion** for restrained animations
- **MapLibre GL JS** for the Ireland map (no API key needed)
- **React Router** with hash routing for GitHub Pages compatibility

## Data

All location data lives in `data/locations/` as individual JSON files. The schema is defined in `data/schema.ts`. Every metric is sourced from public Irish data (CSO, Daft.ie reports, HSE, Met Éireann, etc.) with source and last-refreshed date attached.

Currently covers 9 locations: Dublin D6, Dublin D15, Cork, Galway, Limerick, Waterford, Bray, Maynooth, and Drogheda. Target is 25–30 locations.

## Adding a location

1. Create a JSON file in `data/locations/<slug>.json` following the schema
2. Import it in `src/lib/locations.ts`
3. Rebuild

## Licence

TBD
