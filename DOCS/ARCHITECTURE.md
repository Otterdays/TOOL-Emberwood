<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# ARCHITECTURE

```mermaid
flowchart LR
  html[index.html] --> js[wallpaper.js]
  html --> art[forest.png]
  html --> wav[campfire.wav]
  js --> gl[WebGL living + fire]
  js --> cv[Canvas sparks mist stars]
  apply[Apply-Wallpaper.ps1] --> lib[Lively library emberwood-custom]
```

Lively package at root. tools/generate-audio.py writes campfire.wav at root. tools/verify.cjs loads file:///.../index.html.

## 2026-09-10 animation update
build.cjs converts the preserved forest.png to forest-source.js (a data URI), avoiding file-origin WebGL upload restrictions. wallpaper.js uses one cover transform for two WebGL layers and the atmosphere canvas. Feathered character masks deform the artwork slightly; one wind signal drives foliage, flame lean, sparks, and mist. Shooting-star trails use a local sky luminance mask. The HTML audio element plays the locally generated WAV and responds to visibility, Lively pause events, and persistent controls. Only `?preview=1` displays preview buttons.

Current layout clarification: the build helper now lives at tools/build.cjs and also generates wallpaper-defaults.js from LivelyProperties.json. wallpaper.css holds presentation styles. tools/package-files.json is the runtime manifest used for installation and packaging.

```mermaid
flowchart TD
  props[LivelyProperties.json] --> build[tools/build.cjs]
  png[forest.png] --> build
  build --> defaults[wallpaper-defaults.js]
  build --> source[forest-source.js]
  html[index.html] --> css[wallpaper.css]
  html --> defaults
  html --> source
  html --> js[wallpaper.js]
  html --> wav[campfire.wav]
  html --> png
  manifest[tools/package-files.json] --> apply[Apply-Wallpaper.ps1]
  manifest --> pack[tools/pack.cjs]
  pack --> zip[dist/Emberwood.zip]
```
