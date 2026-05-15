# CLAUDE.md

Context for AI assistants working in this repo.

## What this is

A static web app, hosted on **GitHub Pages**, that answers: **"Which Irish county suits your life best?"**

Ireland-specific, county-level comparison tool. Users compare up to 4 of Ireland's 32 counties across 17 metric categories, adjusted to their life stage and priorities. The audience: tech workers, returning emigrants, foreign hires, young families weighing where to live.

## Hosting constraints

**Static site on GitHub Pages.** No server, no database, no API routes.

- Client-side routing only — hash routing (`/#/compare/dublin/cork`)
- Build output goes to `/docs`
- Base path must be relative for `username.github.io/repo-name`
- No secrets in the build — all data is public

## Stack

- **Vite + React + TypeScript** (strict mode)
- **TailwindCSS** for styling
- **React Router** with hash routing

## Data model

All county data lives in `data/counties.ts` as a single TypeScript export. The schema is in `data/schema.ts`.

### 32 counties grouped by province

- **Leinster** (12): Dublin, Wicklow, Wexford, Kilkenny, Carlow, Laois, Offaly, Westmeath, Longford, Meath, Louth, Kildare
- **Munster** (6): Cork, Kerry, Limerick, Tipperary, Clare, Waterford
- **Connacht** (5): Galway, Mayo, Sligo, Leitrim, Roscommon
- **Ulster** (9): Donegal, Cavan, Monaghan + NI counties: Antrim, Armagh, Down, Fermanagh, Derry, Tyrone

### 17 metric categories

1. Cost of Living — house prices, rents, utilities, groceries, childcare, transport, pint/coffee
2. Safety — crime rates, night safety, women's safety
3. Economy — salary, household income, expenses, disposable income, unemployment
4. Healthcare — hospitals, GPs, wait times, emergency response, pharmacies
5. Transport — commute, congestion, bus/train, airport, walkability, cycling
6. Environment — air quality, green space, beaches, rainfall, sunshine, noise
7. Education — schools, third-level, student-teacher ratio, special needs
8. Child-Friendliness — playgrounds, libraries, sports, swimming, family events
9. Housing — home size, gardens, new builds, vacancy
10. Community — diversity, volunteering, integration, social cohesion, religion
11. Work-Life Balance — working hours, remote work, commute stress
12. Lifestyle — restaurants, cafes, pubs, nightclubs, gyms, cultural events
13. Social Scene — meetup groups, median age, young population, dating
14. Job Market — openings, tech jobs, employers, industries, startups, coworking
15. Networking — conference venues, tech meetups, industry events
16. Emotional Wellbeing — pace of life, loneliness, mental health, belonging, stress
17. Future Stability — economic outlook, climate risk, housing stability, infrastructure

### User profile

Stored in `localStorage`. Fields: lifeStage (single/couple/family/retiree), hasKids, kidsCount, workPattern (office/hybrid/remote), hasCar, hasPets, priorities.

The comparison engine shows/hides categories based on profile (e.g. child-friendliness only for families, social scene only for singles/couples).

## Repo structure

```
/
├── src/
│   ├── components/         # ProfilePanel, Layout
│   ├── routes/             # HomePage, ComparePage
│   ├── lib/                # compare.ts, locations.ts, profile.ts
│   └── styles/             # Tailwind base styles
├── data/
│   ├── counties.ts         # All 32 counties with full metric data
│   └── schema.ts           # TypeScript interfaces for county data
├── public/
│   └── 404.html            # SPA fallback for GitHub Pages
├── docs/                   # Build output
└── README.md
```

## Sharing and URLs

- Hash routing: `/#/compare/dublin/cork/galway?profile=couple-0kids-hybrid-car-nopets`
- Profile encodes into URL as a short token
- "Share" button on comparison view copies the link

## Coding conventions

- TypeScript strict mode everywhere
- County data in `data/counties.ts`, not hardcoded in components
- Currency in euros (numbers, not cents)
- Distances in km, times in minutes
- Irish English in copy (crèche, Garda, etc.)
- Functional components, hooks-based
- Tailwind utility classes inline

## What this app is NOT

- Not a listings site
- Not a generic global cost-of-living tool — Ireland only
- Not a backend-driven app
- Not opinionated — we surface data, users decide
