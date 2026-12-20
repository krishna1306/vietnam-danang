# Da Nang Coastal Atlas (Dec 22 to 26)

A zero-backend static trip guide for Vercel's free Hobby plan. No API keys, no secrets, no personal data.

## What is in it
- **Journey** (home): animated Scoot flight scene, then a card for every day plus an Overall card. Flight boarding passes for TR518 and TR519 sit below.
- **Day views**: open a day to see the timeline in order (flights, transfers, stops, meals) next to a 3D map with the numbered route.
- **All Places**: every place on one map and in a card grid, each card showing which day it is planned for.
- **Place guide**: history, best time to visit, duration and entry, and a checklist of icons to spot.

## Packing list
- The Packing tab builds a list from your own inventory (Turso database, table `items`), the live forecast and each day's activities. It has a "pack at home" mode and a "pack at the hotel" mode with a room sweep, illustrated icons for every item, a 3D suitcase that fills as you tick items, and advice cards.
- Refresh the inventory with `npm run sync:packing`. It reads `.env` locally (read-only queries) and writes `src/data/packing/inventory.generated.json`. The token never reaches the browser, git or Vercel (`.env*` is in `.gitignore` and `.vercelignore`).
- The sync script removes sensitive entries (ID numbers, individual bank cards, home name, employer badge) and replaces family names with "family" before anything is written. Edit that list in `scripts/sync-packing.mjs`.
- Pack, optional or stay-home decisions and the reasons live in `src/data/packing/plan*.ts`.

## Cash to carry
- A "Total cash to carry" card on the home screen (and a Cash button in the top bar) opens a breakdown of attraction tickets by day, optional extras, and an adjustable backup for souvenirs, street food, tips and surprises. Set the number of travellers and the total updates.

## Restaurants
- Every meal slot lists at least two researched restaurants with address, hours and a map pin (data in `src/data/dining.ts`).

## Live weather
- Forecast comes from the free Open-Meteo API (no key, CC BY 4.0), fetched in the browser for every place and refreshed every 30 minutes.
- Each stop shows rain chance, rainfall, UV index and an animated weather overlay on its photo for the planned visit window.
- Each day has a rain watch with an hourly chart, rain alerts per stop and a UV summary.

## Animation stack
- Anime.js v4: hero timeline (plane on a motion path, drawn contrail), split-text titles, count-ups, map route drawing.
- Motion (`motion/react`): tab pill, page transitions, staggered cards, timeline reveals, drawer.
- Canvas 2D: floating lantern field.
- MapLibre GL JS: 3D terrain, buildings, satellite toggle and camera flights.

## Edit the trip
- `src/data/itinerary.ts`: the ordered schedule for each day (stops, meals, transfers, flights, times).
- `src/data/dining.ts`: restaurant picks for each meal slot.
- `src/data/stay.ts`: hotel name and coordinates.
- `src/data/places.ts`: place guides, coordinates and photos.
- `src/data/flights.ts`: flight details.

## Run
```sh
npm install
npm run dev
npm run typecheck
npm run build
```

## Deploy to Vercel (free Hobby plan)
```sh
npx vercel@latest login
npx vercel@latest link
npx vercel@latest deploy --prod
```
