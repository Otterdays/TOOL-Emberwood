# Emberwood project instructions

## Product intent
This is a local Windows 11 living wallpaper, installed through Lively Wallpaper. Preserve the existing moonlit Nordic forest, two travelers, warm hearth, and uncluttered desktop. Motion should feel quiet and organic. Keep all assets local and keep the original forest.png intact.

## Implementation
- Plain HTML, JavaScript, WebGL, Canvas, and local audio; no build step or network dependencies at runtime.
- Source image coordinates are 1672 by 941. Use one cover transform for the artwork and all effects so the hearth stays aligned across aspect ratios.
- Animate the painted characters with small, feathered deformation masks. Avoid exaggerated face distortion or whole-image wobble.
- Drive branch sway, flame lean, sparks, and mist with the same wind signal.
- Shooting stars are rare and confined to exposed sky, behind trees and mountains.
- Keep audio gentle and adjustable, with a persistent mute in Lively. Respect visibility and Lively playback/volume handling. Browser autoplay failures must leave a usable enable-audio control in preview mode.
- Target about 30 FPS on the user's Intel N150 integrated graphics. Cache WebGL locations and avoid per-frame allocations where practical.

## Files and delivery
- Keep the Lively package at the project root. Do not move runtime files into subfolders. Canonical list is tools/package-files.json: index.html, wallpaper.css, wallpaper.js, wallpaper-defaults.js, forest-source.js, forest.png, campfire.wav, LivelyInfo.json, LivelyProperties.json.
- index.html loads wallpaper.css, then wallpaper-defaults.js, forest-source.js, and wallpaper.js. img src and audio src stay forest.png and campfire.wav. LivelyInfo.json FileName is index.html; Thumbnail is forest.png; Arguments include `--pause-event true`.
- LivelyProperties.json is the control source of truth. npm run build (tools/build.cjs) writes wallpaper-defaults.js from those values/limits and forest-source.js from forest.png. wallpaper.js merges those defaults; do not let hardcoded fallbacks drift from the JSON.
- tools/ also holds generate-audio.py (writes campfire.wav at the root), verify.cjs, and pack.cjs. npm test runs verify; npm run pack rebuilds dist/Emberwood.zip from the package file list only (no node_modules).
- Apply-Wallpaper.ps1 runs the build, copies every package file, and merges new controls into saved Lively settings without wiping existing values.
- dist/Emberwood.zip is the distributable. backups/ holds reviewed snapshots. media/ holds screenshots. DOCS/ holds status notes.
- Keep README.md, CHANGELOG.md, and dist/Emberwood.zip current with behavior and known limitations.
- Back up the current wallpaper before substantial revisions. Do not claim it is active until Lively's saved layout and player log confirm success.
- Use the existing installed player. Do not change unrelated apps, monitor layout, volume settings, or startup settings.

## Verification
Run node syntax checks and the browser verification script. Check shader compilation, real frame differences, controls, audio decoding/playback/mute, and pause/resume. Inspect screenshots at the native composition and an ultrawide ratio. Verify character movement in isolation to ensure it is not only fire or particles changing. Exercise a shooting star without waiting through its normal interval. After applying, inspect the Lively player log and active layout.

## Creative boundaries
Breathing and small head movement are image deformation, not a fully rigged character animation. Describe that accurately. Do not regenerate artwork or add conspicuous UI without a task reason. User requests authorize reversible project edits and applying the requested wallpaper revision.
