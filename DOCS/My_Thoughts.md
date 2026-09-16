<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# My Thoughts

## 2026-09-10 folder layout
Lively reads FileName relative to the wallpaper folder. Moving index.html would break install and zip import. Non-runtime files were the clutter.

## Audio
index.html already points at campfire.wav. Generator belongs in tools/ but must write the WAV next to index.html.

## 2026-09-10 wiring
One manifest (tools/package-files.json) keeps Apply-Wallpaper, pack, and the zip from drifting. CSS split is still a root file because Lively loads relative to index.html. Defaults are generated so Customize sliders and JS start on the same numbers.
