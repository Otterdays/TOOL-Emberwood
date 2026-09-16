<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# SCRATCHPAD

## Active
- Package wiring: HTML/CSS/JS/JSON share tools/package-files.json. Lively runtime stays at root.

## Blockers
- None.

## Last 5 actions
1. 2026-09-10 — Extracted wallpaper.css; index.html loads css + defaults + forest-source + wallpaper.js.
2. 2026-09-10 — tools/build.cjs writes wallpaper-defaults.js from LivelyProperties.json and forest-source.js from forest.png.
3. 2026-09-10 — Apply-Wallpaper.ps1 and tools/pack.cjs consume tools/package-files.json.
4. 2026-09-10 — Playwright verify: CSS rgb(3,19,27), defaults match JSON, shaders linked, frames differ.
5. 2026-09-10 — Preview in browser: volume 22, mute toggle, shooting-star button.

## Next
- Keep Lively package files at root.
- If controls change, edit LivelyProperties.json then `npm run build`.

## Last 5 actions (prior)
1. 2026-09-10 — Moved generate-audio.py and verify.cjs into tools/.
2. 2026-09-10 — Moved Emberwood.zip into dist/.
3. 2026-09-10 — Moved desktop-live.jpg and preview.png into media/.
4. 2026-09-10 — Apply-Wallpaper.ps1 copies campfire.wav when present.
5. 2026-09-10 — Audio generator writes campfire.wav at project root.

## Out-of-Scope Observations
- LivelyProperties.json still only exposes speed/embers/mist; wallpaper.js already listens for characters, wind, shootingStars, audioEnabled, volume.
  [AMENDED 2026-09-10]: All eight controls now live in LivelyProperties.json and generate wallpaper-defaults.js.
- Root wallpaper.js is the living scene; backups/v1/index.html is the older fire-only HTML.

## 2026-09-10 completed implementation and verification
The observations above about missing audio and missing controls are superseded: campfire.wav exists and all eight controls are exposed. Added origin-safe forest-source.js, breathing/head movement, shared wind, sky-masked shooting stars, audio controls, and pause handling. Browser verification passed with no page errors: both shaders linked, 22,196 pixels changed in the isolated traveler crop, meteor pixels remained inside the sky region, audio played and muted, and pause/resume worked. The WAV peak is 0.397 without clipping. New package is dist/Emberwood.zip. Desktop reload verification follows application.
