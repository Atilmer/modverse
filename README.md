# MODVERSE — Gaming Mods Marketplace

A premium, fully static demo marketplace for game modifications. Built for a college assignment and deployable to GitHub Pages with zero build steps.

![MODVERSE](https://img.shields.io/badge/MODVERSE-Your%20Game.%20Your%20Rules.-8b5cf6)

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Landing page — hero, trending mods, stats, game libraries, categories, creators, new releases, premium |
| `explore.html` | Full catalogue with live search, quick filters, genre/type/game/creator filters and sorting |
| `games.html` | Game catalogue — 47 game libraries with search and sorting |
| `game.html?id=…` | Game library page — real cover art, stats, type filters and that game's mods |
| `mod.html?id=…` | Mod detail page with gallery, tabs (overview, changelog, reviews, comments, files) and rating widget |
| `upload.html` | Creator studio upload form with validation, cover/archive handling and success state |
| `auth.html` | Sign in and registration for local demo accounts |
| `profile.html` | Account dashboard — profile editing, published mods, favorites, stats, password and demo reset |
| `favorites.html` | Saved-mods collection with sorting and bulk clear |
| `notifications.html` | Activity inbox with unread/all/mod/social filters |
| `authors.html` | Creator directory with search and sorting |
| `author.html?id=…` | Public creator profile — bio, socials, followers and published mods |
| `faq.html` | Searchable help centre with topic filters and accordions |
| `about.html` | Story, values, timeline, team and contact information |
| `premium.html` | Premium vault and demo subscription flow |
| `404.html` | Custom GitHub Pages not-found page |

## Demo account

The first visit seeds a demo creator so the catalogue is populated, but leaves you signed out. Sign in from `auth.html` (or use **Use demo account**):

- **Email:** `demo@modverse.gg`
- **Password:** `demo1234`
- **Nickname:** NovaRider

The demo account owns two published mods (`Los Santos Afterglow`, `Night City Rainfall`), four seeded favorites, notifications and a populated profile. Use **Sign out** in the account menu to return to the guest experience.

Creating a real account takes about 20 seconds: nickname, email and password. New accounts are signed in immediately and get a public creator page.

Accounts, sessions and passwords stay in this browser.

## Features

- Dark, editorial gaming aesthetic — electric violet, indigo and cyan accents
- 47 game libraries, 238 catalogue mods plus two seeded demo-creator uploads
- 8 genres and 11 mod types — Graphics, Vehicles, Weapons, Maps, Skins, Characters, Interfaces, Sounds, Animations, Gameplay and Game Modes
- Real classic cover art for every game: portrait box art on cards and wide Steam capsules on game heroes
- Live search across titles, games, creators, categories, tags and mod types
- Working quick filters: All, Popular, New, High rating, Free and Premium
- Game, creator, genre and type filters with shareable URL state
- Local demo accounts — register, sign in, sign out, edit nickname/bio/avatar/socials, change password
- Favorites, 1–5 star ratings, comments, creator follows and a notifications inbox
- Creator studio: publish a mod into the local catalogue, manage and remove your uploads
- Public creator profiles with bios, badges, social links, follower counts and portfolios
- Download modal with simulated progress, premium-aware copy and demo disclaimers
- Command-palette search (`Ctrl / Cmd + K`) across mods, games and creators
- Animated hero deck, marquees, glow cards, scroll reveals and count-up statistics
- Fully responsive: desktop, tablet and mobile, including account menus and slide-down navigation
- Accessible focus states, reduced-motion support and semantic markup

## Demo data model

Everything is stored in `LocalStorage`; there is no backend, database or file hosting.

| Key | Contents |
| --- | --- |
| `modverse.users.v1` | Registered accounts with locally hashed passwords |
| `modverse.session.v1` | Current signed-in user |
| `modverse.userMods.v1` | Mods published from this browser |
| `modverse.favorites.v1` | Saved mod ids |
| `modverse.ratings.v1` | Per-mod star ratings |
| `modverse.comments.v1` | Comments added from this browser |
| `modverse.follows.v1` | Followed creator ids |
| `modverse.notifications.v1` | Activity inbox |
| `modverse.premium.v1` | Simulated Premium state |
| `modverse.seeded.v1` | First-run seed marker |

**Limitations:** data is local to one browser profile, passwords use a lightweight demo hash (not production security), uploaded archives are not stored, and downloads are simulated. Clearing site data or using **Reset demo data** on the profile page removes everything.

## Tech

Plain HTML + CSS + vanilla JavaScript. No frameworks, no bundler and no dependencies except Google Fonts.

```
assets/
  css/   base · sections · overlays · pages · premium · responsive
  js/    data · authors-data · games-data · covers · store · ui
         home · games · game · explore · mod · upload · auth · profile
         favorites · notifications · authors · author · faq · premium
  img/   favicon + games/ (47 classic covers) + games/wide/ (47 banners)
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

Serving over HTTP is recommended so that `LocalStorage`, the command palette and relative asset paths behave consistently across browsers.

## Deploy to GitHub Pages

1. Create a repository (for example `modverse`) and push this folder to the `main` branch.
2. On GitHub open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch** → `main` / `/ (root)` and save.
4. Wait ~1 minute. The site appears at:
   `https://<your-username>.github.io/modverse/`

No build step or workflow file is required.

## Demo disclaimer

All mods, creators, statistics, prices and reviews are fictional demonstration data. This project is not affiliated with any game publisher or modding platform. Game names and cover art belong to their respective owners and are used here for identification in a non-commercial demo. Downloads are simulated — no files are served.
