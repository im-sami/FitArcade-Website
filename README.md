# FitArcade — `fitarcade.app` Teaser Website

Single-page dark neon-arcade teaser site for **FitArcade** (on-device camera pose-tracking exergaming app), built as static HTML/CSS/JS with zero build step for instant Vercel hosting.

## Structure
- `index.html` — Single-page landing teaser (`Hero`, `5 Exergames`, `How It Works`, `Coming Soon & Contact`)
- `privacy.html` — Google Play–compliant Privacy Policy & Account Deletion page (`/privacy`)
- `styles.css` — Responsive obsidian + Volt Lime design system matching FitArcade's UI
- `script.js` — Copy `contact@fitarcade.app` button feedback, interactive game spotlight modal, and reveal animations
- `assets/` — Live in-app captures (`hub.png`, `game_dino.png`, `game_lane.png`, `game_flappy.png`, `game_squat.png`, `game_knees.png`, `leaderboard.png`, `summary.png`)
- `og-image.png` & `favicon.svg` — Social share card (`1200×630`) and arcade monogram icon
- `vercel.json` — Clean URLs, security headers, and immutable asset caching

## Deploy to `fitarcade.app` on Vercel
1. Run `vercel --prod` inside `fitarcade-web/` (or push this folder to a GitHub repo and import it in the Vercel dashboard with Framework Preset = **Other** and Root Directory = `fitarcade-web`).
2. In Vercel **Project Settings → Domains**, add `fitarcade.app` and `www.fitarcade.app`.
3. Update your domain registrar DNS records (`A` / `CNAME`) to point to Vercel as prompted—SSL provisions automatically.
