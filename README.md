# Emberwood

Emberwood is a local, animated Windows desktop wallpaper for [Lively Wallpaper](https://github.com/rocksdanister/lively). It turns a moonlit Nordic forest illustration into a quiet campsite scene, with two travelers beside a warm hearth.

## What it includes

- A locally rendered campfire, glowing firelight, rising embers, fireflies, and drifting valley mist.
- Gentle, independent breathing and small head shifts for the two painted travelers.
- A shared breeze that moves the foliage, flame, embers, and mist.
- Rare shooting stars across the exposed sky, behind the trees.
- Adjustable motion and sound, with Lively's pause and audio preferences respected.

The travelers move through subtle image deformation. They are not skeletal or fully rigged character animations.

## Install and use

### Install with Lively

1. Install and open [Lively Wallpaper](https://github.com/rocksdanister/lively).
2. Drag [`dist/Emberwood.zip`](dist/Emberwood.zip) into Lively and select it from the wallpaper library.
3. To restore your regular wallpaper, exit Lively from its system tray icon.

### Apply a local project update

On Windows, run `Apply-Wallpaper.ps1` (right-click it and choose **Run with PowerShell**). The script rebuilds and copies the wallpaper package, then merges its controls into Lively's saved settings.

### Preview in a browser

Open `index.html` in Microsoft Edge. Add `?preview=1` to the address for preview sound and shooting-star controls. If the browser blocks audio autoplay, click **Enable campfire sound**.

### Adjust settings

In Lively, right-click Emberwood and choose **Customize**. Available controls cover motion speed, ember count, mist, character movement, wind, shooting stars, campfire audio, and volume. Audio starts at 22%; disable **Campfire audio** or set volume to zero to mute. Lively's desktop-only audio and full-screen pause settings also apply.

Shooting stars begin after 28–53 seconds of active playback and recur every 55–125 seconds. Some wide display crops may hide the exposed sky where they appear.

## Technical notes

- The wallpaper runs from local HTML, CSS, JavaScript, WebGL, Canvas, and audio files. It has no network dependencies at runtime.
- Artwork is `forest.png` (1672 × 941). The artwork and effects share a cover transform so the hearth stays aligned across display shapes.
- WebGL and Canvas render the effects; the static artwork remains visible if WebGL is unavailable. Rendering is capped for integrated graphics, with a target of about 30 FPS.
- `forest-source.js` is generated from the unchanged PNG for local-file WebGL use. `wallpaper-defaults.js` is generated from `LivelyProperties.json`.
- The campfire is an original, locally synthesized 47.875-second stereo loop with a short overlap at the loop seam.
- Runtime files stay at the project root. `tools/package-files.json` is the canonical Lively package file list; `dist/Emberwood.zip` is built from that list.

### Development

Requirements: Node.js, npm, Python (only to regenerate audio), and the development Playwright dependency.

```powershell
npm install
npm run build
npm test
npm run pack
```

Run `python tools/generate-audio.py` only when regenerating `campfire.wav`. `npm test` runs the browser verification script; `npm run pack` rebuilds the distributable archive. Node, Playwright, and Python are development tools and are not needed to run the wallpaper.

### Project map

- `index.html`, `wallpaper.css`, `wallpaper.js` — wallpaper page, styling, and animation.
- `forest.png`, `campfire.wav` — local artwork and audio.
- `LivelyProperties.json` — Lively customization controls and generated defaults source.
- `tools/` — build, verification, audio generation, and packaging scripts.
- `media/` — project screenshots; `backups/` — retained wallpaper snapshots; `DOCS/` — design and status notes.
