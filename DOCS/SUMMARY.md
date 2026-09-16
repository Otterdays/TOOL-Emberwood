<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# SUMMARY

Local Lively Wallpaper scene: moonlit Nordic forest, two travelers, live fire/mist/embers.

## Status
- Runtime package lives at repo root so Lively FileName `index.html` stays valid.
- 2.1.0: wallpaper.css, wallpaper-defaults.js (from LivelyProperties.json), forest-source.js (from forest.png). Manifest: tools/package-files.json.
- Helpers live in tools/. Zip in dist/. Screenshots in media/. Snapshots in backups/. Notes in DOCS/.

## Quick links
- [README](../README.md)
- [CHANGELOG](../CHANGELOG.md)
- [AGENTS](../AGENTS.md)
- [SCRATCHPAD](./SCRATCHPAD.md)
- [SBOM](./SBOM.md)

## 2026-09-10 living scene update
Added independent subtle breathing/head shifts, coordinated forest wind, rare sky-masked shooting stars, and locally synthesized campfire sound. All features are adjustable in Lively Customize. Sound defaults to 22%; uncheck Campfire audio to mute. The first star takes 28–53 seconds of active playback, then stars appear every 55–125 seconds. Browser verification passed; refer to root README.md for controls and build instructions.

## Applied and verified
The updated package was applied to DISPLAY1 (1920 × 1080). Lively reported player load success at 08:21:35; its saved layout selects emberwood-custom. All installed runtime file hashes matched the workspace and all eight saved controls were present. Browser screenshots were inspected at 1672 × 941 and 2560 × 1080. Lively's desktop screenshot command timed out, so visual review used browser captures rather than a claimed desktop capture. The player remained running. The distribution zip includes the current package manifest, including CSS, generated defaults, embedded artwork, and audio.

## 2026-09-10 package wiring verify
Playwright: no page errors, CSS `rgb(3, 19, 27)`, JSON defaults match, WebGL shaders linked, frames differ, volume slider 22. Browser preview (`?preview=1`): mute toggle and shooting-star button work. This pass did not re-apply the Lively desktop.
