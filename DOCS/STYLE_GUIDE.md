<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# STYLE GUIDE

- Lively package files stay at the project root. Relative asset URLs in index.html must remain `forest.png` and `campfire.wav`.
- JavaScript: camelCase. PowerShell install script stays at root.
- Comments: why only. Trace tags: `// [TRACE: filename.md]`
- Source art coordinates: 1672 x 941. One cover transform for artwork and effects.
- Presentation CSS lives in wallpaper.css, linked from index.html. Do not add a second inline style block.
- Control defaults and slider limits come from LivelyProperties.json via wallpaper-defaults.js. After JSON edits, run `npm run build`.
- New runtime files must be added to tools/package-files.json, index.html (if loaded), and LivelyInfo.json if they are the entry/thumbnail.
