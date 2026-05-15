# CLAUDE.md

This file gives Claude Code (and any other AI assistant working in this repo) the context it needs to be useful here. Read it before suggesting changes.

## What this is

A static web app, hosted on **GitHub Pages**, that answers one question: **"What actually changes if I move from X to Y in Ireland?"**

Not a generic cost-of-living site. Ireland-specific, depth over breadth, focused on the _delta_ between two locations rather than abstract per-city stats. The killer view is a side-by-side "move from X to Y" comparison adjusted to the user's situation (family size, WFH %, car/no car, kids' ages).

The audience is real: tech workers leaving Dublin for Cork/Galway, returning emigrants picking a city, foreign hires for pharma/tech roles, young families weighing the commuter belt. They ask this question on r/ireland weekly and get fragmented answers. We give them one screenshot they can send to their partner on WhatsApp.

## Hosting constraints (read this first)

This is a **static site on GitHub Pages**. That shapes every technical decision:

- **No server, no database, no API routes.** All data ships as static JSON in the repo.
- **No server-side rendering, no Next.js API routes, no edge functions.** If a feature needs a backend, it doesn't ship.
- **Client-side routing only.** Use hash routing (`/#/compare/dublin-d6/cork`) or HTML5 history with a `404.html` fallback trick — GitHub Pages doesn't rewrite unknown paths to `index.html` by default.
- **Build output goes to `/docs` or `gh-pages` branch.** Pick one in the repo settings and stick with it.
- **Base path matters.** If the site lives at `username.github.io/repo-name`, every asset path must be relative or use the configured base. Don't hardcode `/`.
- **Free tier limits:** 1GB repo, 100GB bandwidth/month soft cap. Keep the bundle small.
- **No secrets in the build.** Anything in the repo is public — including data files. That's fine for this project; all our data is public anyway.
- **Custom domain optional.** The repo isn't tied to a domain; we can add one later via a `CNAME` file without changing the codebase.

## Recommended stack

Pick one of these and don't drift:

**Option A — Vite + React + TypeScript** (default recommendation)

- Vite for fast builds and clean static output
- React for the UI, TypeScript strict mode
- TailwindCSS for styling (keeps the bundle small, plays nicely with the design system below)
- React Router with hash routing OR the `404.html` SPA fallback trick
- Framer Motion for the few motion moments that matter (the verdict bar, the column reveals)
- MapLibre GL JS (not Mapbox — Mapbox needs an API token; MapLibre is free and works with OSM tiles)

**Option B — Astro** (if you want islands and faster initial load)

- Astro with React islands for the interactive comparison view
- Same Tailwind / MapLibre / Framer choices
- Better Lighthouse scores out of the box; more setup friction for the dynamic comparison logic

Default to Option A unless there's a specific reason to switch.

## UI direction — modern, creative, elegant

This is a tool people use to make real-money decisions. The design has to feel **trustworthy first, beautiful second, clever third**. Not a fintech dashboard, not a brutalist portfolio site, not a SaaS landing page. Closer to a really well-designed magazine feature than an app.

### Visual language

- **Editorial, not appy.** Generous whitespace. Serif for headlines (Fraunces, Source Serif, or GT Sectra if licensing allows), clean sans for body (Inter, Geist, or Söhne-style). One serif + one sans, never more.
- **A two-mode palette: warm cream by day, deep slate by night.** Default to a warm off-white background (`#FAF7F2`-ish) with charcoal text. Dark mode is a deep blue-slate (`#0F141A`) with warm cream type. No pure white, no pure black.
- **One accent colour for the verdict.** A confident green for "better off" deltas, a muted clay/terracotta for "worse off." Never traffic-light red — that's panic, not information.
- **Irish-rooted, not Irish-clichéd.** No shamrocks, no Guinness colours, no Celtic knots. The Irishness shows up in the data and the copy, not the visuals.
- **Maps are the centrepiece.** A custom MapLibre style with muted land, restrained labels, and locations as small marks — not pins. Dublin postcodes get a zoomed inset that feels intentional, not bolted on.

### Layout and interaction

- **The home screen is a map and a sentence.** "Compare **\_\_\_** with **\_\_\_** for a **\_\_\_**." Three taps and you're in the comparison. Don't bury the action in a hero section.
- **The comparison view is two columns with a spine running down the middle.** Each metric is a single row across both columns with a small delta marker in the centre spine. Scrolling feels like reading a parallel-text edition of a book.
- **The verdict bar is sticky at the top of the comparison view.** "+€1,100/month · commute +45min · hospital access worse." That bar is the screenshot. Design it to look good cropped.
- **Numbers animate in, not the layout.** When the user tweaks their profile, the numbers count up/down smoothly while the layout stays still. No reflow.
- **Hover/tap reveals the source.** Every metric has a small dot or footnote marker; tapping shows "CSO 2024 Q4, last refreshed 12 Mar 2026." Sources are a design feature, not fine print.
- **The dealbreaker filter lives in a slide-up sheet on mobile, a left rail on desktop.** Hide locations where 3-bed rent > €X, hospital waitlist > N months, etc. The map dims excluded locations rather than removing them — keeps spatial memory intact.

### Motion

Restrained. Three places motion is allowed:

1. The verdict bar settling in when a comparison loads (200–300ms ease-out)
2. Numbers counting when the profile changes (300ms, easing tied to digit change magnitude)
3. The map transition when switching from country view to postcode view (a real zoom, not a fade)

Everything else is instant. No page transitions. No scroll-triggered reveals. No parallax.

### Mobile

Mobile is the primary form factor — half the audience reads this on a commuter train. The two-column comparison stacks into one column with the delta marker becoming a full-width band between rows. The verdict bar stays sticky. The map gets a dedicated tab rather than fighting the comparison view for screen space.

### Things to avoid

- Glassmorphism, neumorphism, gradients-on-everything
- Stock illustrations of people pointing at charts
- Emoji in the UI (the audience is making a real decision; this isn't a quiz app)
- "Powered by AI" anything — the site has no AI, it has data
- Modal popups for anything other than the source footnote
- Cookie banners we don't legally need (no tracking = no banner)

## Scope (locations)

Roughly 25–30 locations. Don't expand this without a reason.

- **Cities** — Dublin (broken out by postcode, D1–D24; this matters more than people new to the project expect), Cork, Galway, Limerick, Waterford
- **Commuter belt** — Maynooth, Naas, Drogheda, Bray, Greystones, Swords, Malahide, Wicklow town, Navan
- **Regional centres** — Kilkenny, Sligo, Athlone, Letterkenny, Tralee, Ennis, Wexford, Dundalk, Mullingar

Dublin postcodes are a first-class concern, not a "nice to have." D6 vs D15 vs D24 is a bigger lifestyle gap than Cork vs Limerick.

## Dimensions per location

Per location we store data across these buckets. Treat this list as the spine of the data model.

**Cost of living** — rent (1/2/3/4-bed median + listings availability count), house prices by type, Local Property Tax band, childcare (full-time crèche, after-school, ECCE applicability), grocery index, eating-out / pint index, utilities (electricity/gas/oil — oil matters in rural), motor insurance estimate.

**Work** — major employers and clusters (pharma in Cork, tech in Dublin, med devices in Galway), average commute, WFH viability (proxy: fibre + commute time to nearest city).

**Healthcare** — nearest acute hospital, HSE waitlist data for that hospital, GP availability, private hospital access, VHI/Laya/Irish Life Health cost band by household profile.

**Education** — primary school count and types (Educate Together / Catholic / Gaelscoil / fee-paying), oversubscription rates where published, secondary feeder schools, nearest third-level institution.

**Quality of life** — crime rate by Garda division, traffic/congestion index, green space, coast/lake/mountain access, cultural venues, weather (Galway is genuinely wetter than Dublin — show this).

**Connectivity** — fibre vs DSL and top available speed, train/bus to Dublin, distance to nearest airport, mobile signal quality.

## The killer view: "move from X to Y"

This is the feature that makes the app shareable. When the user picks two locations:

- **Tax change** — usually zero since tax is national, but flag if their salary needs adjusting and show USC/PRSI/PAYE impact for their bracket
- **Net monthly spending delta** — "€900 cheaper rent, €200 more commute, €400 childcare saved → €1,100/month better off, or €18k less gross salary needed to match"
- **Lifestyle deltas** — hospital waitlist change, commute change, pint cost, school oversubscription change
- **Gains / losses as two clean columns**
- **Verdict bar** — "Financially +€1,100/month, but commute +45min and hospital access worse"

The verdict bar is the screenshot. Optimise for that.

## "Your situation" filter

Every number on the page should adjust to:

- Household: single / couple / family
- Kids: count and ages (drives childcare, school relevance)
- Working pattern: in-office / hybrid / fully remote (drives commute weight)
- Car: yes / no (changes insurance, fuel, public transport weight)
- Income band (drives tax impact)

Default to a sensible profile so the page is useful before the user fills anything in. Persist their profile in **localStorage** (no backend). Re-render numbers as they tweak.

## Data sources

All free, all legitimate. Document the source and last-refreshed date on every metric.

- **CSO.ie** — population, income, crime by Garda division, transport, household stats. Primary source.
- **Daft.ie quarterly rent and house price reports** — published as PDFs; manual extraction is fine, scraping listings is not.
- **HSE National Waiting List data** — published and downloadable.
- **Department of Education** — school census, enrolment.
- **Met Éireann** — historical weather by station.
- **OpenStreetMap** — base map and amenity locations (used via MapLibre).
- **National Broadband Plan map** — fibre coverage.
- **TII** — traffic counts.

If a data point can't be sourced cleanly, don't fabricate it — leave the field null and have the UI gracefully omit it. Made-up numbers will destroy trust faster than missing fields will.

## Repo structure

```
/
├── src/
│   ├── components/         # React components
│   ├── routes/             # Route-level components
│   ├── lib/                # Comparison logic, profile maths, formatters
│   └── styles/             # Tailwind config + any custom CSS
├── data/
│   ├── locations/          # One JSON file per location
│   ├── sources.json        # Source registry with last-refreshed dates
│   └── schema.ts           # TypeScript types for location data
├── public/
│   ├── maps/               # MapLibre style JSON, GeoJSON for boundaries
│   └── 404.html            # SPA fallback for GitHub Pages
├── docs/                   # Build output served by Pages (or use gh-pages branch)
├── CLAUDE.md
└── README.md
```

## Sharing and URLs

Share links are how this grows. Every comparison must produce a stable URL.

- Use hash routing on GitHub Pages: `/#/compare/dublin-d6/cork-city?profile=family-2kids-hybrid`
- The profile encodes into the URL as a short token so the link is self-contained — recipient sees the same numbers the sender saw
- Provide a "Copy share link" button on the comparison view, prominent but not pushy
- Generate Open Graph images at build time for the top ~50 most popular comparisons (Dublin↔Cork, Dublin↔Galway, D6↔D15, etc.) — preview cards in WhatsApp/iMessage drive a lot of clicks. Static OG images, generated by a build script, committed to the repo.

## What this app is NOT

- Not a listings site. We don't compete with Daft or MyHome.
- Not a generic global cost-of-living tool. Ireland only, on purpose.
- Not crowdsourced. Every number is sourced.
- Not opinionated about whether a user should move. We surface deltas; they decide.
- Not a backend-driven app. If a feature needs a server, it doesn't belong here.

## Coding conventions

- TypeScript everywhere. Strict mode.
- Location data lives in versioned JSON, not hardcoded in components. The data is the product; treat schema changes seriously.
- All currency in euros, stored as integers in cents to avoid float bugs.
- All distances in km, times in minutes.
- Irish English in user-facing copy (crèche, Garda, Luas, Dart, ECCE, PRSI). Don't Americanise.
- Don't import "city" or "town" into the type system — use `location` for everything. Postcodes, towns, and cities live in the same table.
- Components are functional, hooks-based. No class components.
- Tailwind utility classes inline; one component-scoped CSS file only if a utility genuinely can't express it.

## Performance budgets

- First meaningful paint under 1.5s on 4G. The audience includes people on commuter trains.
- Map interactions feel instant — preload location data on app boot (it's small), don't fetch on tap.
- Bundle size: under 250kb gzipped for the initial JS. The map library and font files don't count against this but should still be lazy-loaded for the home page.
- Lighthouse performance score 90+ on mobile, accessibility 95+.

## Maintenance reality

Data refresh is the real ongoing cost, not code. Budget for quarterly refresh of:

- Daft rent and house price reports (just after each quarter end)
- HSE waitlist data (monthly publish)
- CSO crime data (annual)
- School oversubscription (annual, August)

Build admin tooling early — a CLI that takes a CSV and produces the right JSON shape — so refreshes are a 1-hour job per quarter, not a 1-day job. The tooling lives in the repo but doesn't ship to the site.

## Tone for user-facing copy

Plain, factual, slightly dry. Not chirpy. Not scary. The user is making a real decision — respect that. "Hospital waitlist: 18 weeks (vs 6 weeks in Dublin)" is the register. Not "Yikes — way longer waits here! 😬".

## Things to ask before writing code

If a request is ambiguous on any of these, ask:

- Which location grain — country / city / postcode?
- Which user profile — defaults or specified?
- Is this a new data field (schema change) or a new view over existing data?
- Does this affect the share-URL contract?
- Does this need a server? (If yes — we need to either work around it client-side or reconsider the feature.)
