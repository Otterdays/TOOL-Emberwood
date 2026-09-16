<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# SBOM

No runtime npm/pip packages. Wallpaper is plain HTML, JS, WebGL, Canvas, and local WAV.

## Tooling (dev only, not shipped in Lively package)
- Python 3 stdlib: tools/generate-audio.py
- Node + Playwright (npx cache path in tools/verify.cjs): browser verification

## Assets
- forest.png: original artwork, keep intact at root
- campfire.wav: generated locally by tools/generate-audio.py

## 2026-09-10 tooling update
Playwright 1.63.0 is now pinned in package.json/package-lock.json and loaded through the project's node_modules; the earlier npx-cache-path note is superseded. Edge is the browser used for verification. forest-source.js is a generated data-URI copy of forest.png, not new artwork. No npm dependencies ship in the Lively zip. campfire.wav is original deterministic synthesis, 24 kHz stereo PCM, 47.875 seconds.

## 2026-09-10 package wiring
Runtime zip files: index.html, wallpaper.css, wallpaper.js, wallpaper-defaults.js, forest-source.js, forest.png, campfire.wav, LivelyInfo.json, LivelyProperties.json. wallpaper-defaults.js is generated, not a third-party package. pack.cjs excludes node_modules.
