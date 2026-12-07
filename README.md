# FitArcade — `fitarcade.app`

Official landing page and privacy portal for **FitArcade**, an Android closed-beta AI camera exergaming application hosted at [**fitarcade.app**](https://fitarcade.app).

[![Live Site](https://img.shields.io/badge/Live%20Site-fitarcade.app-D4FF3A?style=flat-square&labelColor=0B0B0C)](https://fitarcade.app)
![Status](https://img.shields.io/badge/Status-Android%20Closed%20Beta-3AE0FF?style=flat-square&labelColor=0B0B0C)
![Stack](https://img.shields.io/badge/Stack-HTML%20%2F%20CSS%20%2F%20JS-F4F4F0?style=flat-square&labelColor=0B0B0C)
![Deploy](https://img.shields.io/badge/Hosted%20On-Vercel-000000?style=flat-square&logo=vercel)

<p align="center">
  <img src="og-image.png" alt="FitArcade Closed Beta — Your Body Is The Controller" width="100%" />
</p>

---

## About FitArcade

FitArcade turns your phone's front camera into a form-aware arcade controller powered by **on-device MoveNet pose AI** in **Godot 4.7** — with zero wearables and zero raw video ever leaving your device.

- **5 Camera-Controlled Bodyweight Games:** Play in custom **Workouts** (rep/time goals with adaptive difficulty) or fixed-pace **Endless** ranked runs.
- **Biomechanical Form Checks & Voice Coaching:** Torso-normalized finite-state machines scale to your height and camera distance, reject incomplete reps, and coach form on screen and by voice in real time.
- **100% On-Device Computer Vision:** Pose inference runs locally on mobile hardware; raw camera frames are processed ephemerally in memory and never recorded or uploaded.
- **Social & Competitive Features:** Firebase-synced global and friends leaderboards, clubs, daily challenges, and 1v1 duels.

### The 5 Exergames

<table>
  <tr>
    <td width="20%"><img src="assets/game_flappy.png" alt="Flappy Flight — Arm Raises" width="100%" /></td>
    <td width="20%"><img src="assets/game_dino.png" alt="Dino Runner — Jumping Jacks" width="100%" /></td>
    <td width="20%"><img src="assets/game_lane.png" alt="Lane Switcher — Side Lunges" width="100%" /></td>
    <td width="20%"><img src="assets/game_squat.png" alt="Squat Summit — Bodyweight Squats" width="100%" /></td>
    <td width="20%"><img src="assets/game_knees.png" alt="Knee Sprint — High Knees" width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Flappy Flight</b><br/>Arm Raises</sub></td>
    <td align="center"><sub><b>Dino Runner</b><br/>Jumping Jacks</sub></td>
    <td align="center"><sub><b>Lane Switcher</b><br/>Side Lunges</sub></td>
    <td align="center"><sub><b>Squat Summit</b><br/>Bodyweight Squats</sub></td>
    <td align="center"><sub><b>Knee Sprint</b><br/>High Knees</sub></td>
  </tr>
</table>

---

## Site Pages & Features

- **`/` ([index.html](index.html)):** Closed Beta hero with 3-phone app preview, interactive 5-game showcase grid with spotlight lightbox modal, hardware/privacy breakdown, and beta access CTA (`contact@fitarcade.app`).
- **`/privacy` ([privacy.html](privacy.html)):** Google Play–compliant Privacy Policy & Account Deletion portal covering camera permissions, on-device MoveNet processing, Firebase sync, and deletion rights.
- **Styling & Assets ([styles.css](styles.css), [script.js](script.js), `assets/`):** Responsive dark obsidian + Volt Lime theme (`Anton`, `Barlow`, `JetBrains Mono`), clipboard email copy feedback, native 2× (`780×1688`) app screenshots, custom SVG favicon, and `1200×630` Open Graph banner (`og-image.png`).
- **Vercel Routing & Headers ([vercel.json](vercel.json)):** `cleanUrls` (`/privacy` without `.html`), security headers (`X-Content-Type-Options`, `Referrer-Policy`), and `stale-while-revalidate` caching for `/assets/*`.

---

## Local Preview

Zero build tools or dependencies required:

```bash
git clone https://github.com/im-sami/FitArcade-Website.git
cd FitArcade-Website

# Python 3:
python -m http.server 8080
# or Node.js:
npx serve .
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

---

## Deployment (`fitarcade.app` on Vercel)

1. Import `im-sami/FitArcade-Website` in the Vercel dashboard with **Framework Preset = `Other`** and **Root Directory = `./`**, or run `vercel --prod` from the repository root.
2. Under **Project Settings → Domains**, attach `fitarcade.app` and `www.fitarcade.app`.
3. Configure your DNS `A` / `CNAME` records as prompted by Vercel for automatic SSL.

---

## Closed Beta Access

FitArcade is currently in closed beta testing on Android (Google Play). To request a tester invite or get in touch regarding privacy or collaboration, email [**contact@fitarcade.app**](mailto:contact@fitarcade.app).
