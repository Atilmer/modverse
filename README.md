# MODVERSE — Gaming Mods Marketplace

A premium, fully static demo marketplace for game modifications. Built for a college assignment and deployable to GitHub Pages with zero build steps.

![MODVERSE](https://img.shields.io/badge/MODVERSE-Your%20Game.%20Your%20Rules.-8b5cf6)

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Landing page — hero, trending mods, stats, game libraries, categories, creators, new releases, premium |
| `explore.html` | Full catalogue with live search, genre + mod-type filters and sorting |
| `games.html` | Game catalogue — 35 game libraries with search and sorting |
| `game.html?id=…` | Game library page — cover, stats, type filters and that game's mods |
| `mod.html?id=…` | Mod detail page with gallery, tabs (overview, changelog, reviews, files) |
| `upload.html` | Creator studio upload form with validation and success state |
| `404.html` | Custom GitHub Pages not-found page |

## Features

- Dark, editorial gaming aesthetic — electric violet, indigo and cyan accents
- 35 game libraries and 238 demo mods, all generated deterministically
- Every mod ships with a cover, description, author, publish date, downloads, rating, type, version, file size and free/premium status
- 11 mod types — Graphics, Vehicles, Weapons, Maps, Skins, Characters, Interfaces, Sounds, Animations, Gameplay and Game Modes
- Live search, genre and mod-type filters, sorting and shareable URL state
- Procedural mod and game artwork generated with CSS (no external images, nothing can break)
- Animated hero deck with mouse parallax, marquee, glow cards and scroll reveals
- Command-palette search (`Ctrl / Cmd + K`) across mods and games
- Download modal with simulated progress, premium-aware copy, toasts, follows, copy-to-clipboard
- Count-up platform statistics
- Fully responsive: desktop, tablet and mobile (including slide-down mobile nav)
- Accessible focus states, reduced-motion support, semantic markup

## Tech

Plain HTML + CSS + vanilla JavaScript. No frameworks, no bundler, no dependencies except Google Fonts.

```
assets/
  css/   base · sections · overlays · pages · responsive
  js/    data · games-data · ui · home · games · game · explore · mod · upload
  img/   favicon
```

## Run locally

Open `index.html` directly, or serve the folder:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a repository (for example `modverse`) and push this folder to the `main` branch.
2. On GitHub open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch** → `main` / `/ (root)` and save.
4. Wait ~1 minute. The site appears at:
   `https://<your-username>.github.io/modverse/`

No build step or workflow file is required.

## Demo disclaimer

All mods, creators, statistics, prices and reviews are fictional demonstration data. This project is not affiliated with any game publisher or modding platform. Downloads are simulated — no files are served.
