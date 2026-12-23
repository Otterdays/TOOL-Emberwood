<div align="center">

<img src="./media/emberwood-v2-desktop.jpg" alt="Emberwood — moonlit Nordic forest campfire wallpaper with two resting travelers" width="100%" />

# Emberwood

**A local, animated Windows desktop wallpaper for [Lively Wallpaper](https://github.com/rocksdanister/lively).**
<br />
Moonlit Nordic forest atmosphere with WebGL firelight, breathing travelers, drifting valley mist, rare shooting stars, and a seamless stereo campfire loop — zero network requests at runtime.

<p>
  <a href="https://github.com/Otterdays/TOOL-Emberwood/commits/main"><img src="https://img.shields.io/badge/Version-2.2.1.0-F59E0B?style=for-the-badge&labelColor=0B1320&logo=windows&logoColor=white" alt="Version 2.2.1.0" /></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Lively_Wallpaper-Ready-38BDF8?style=for-the-badge&labelColor=0B1320&logo=windows11&logoColor=white" alt="Lively Wallpaper Ready" /></a>
  <a href="#how-it-works"><img src="https://img.shields.io/badge/WebGL_%2B_Canvas-30_FPS_Cap-FB7185?style=for-the-badge&labelColor=0B1320&logo=webgl&logoColor=white" alt="WebGL and Canvas" /></a>
  <a href="#how-it-works"><img src="https://img.shields.io/badge/Runtime-100%25_Offline-10B981?style=for-the-badge&labelColor=0B1320&logo=shield&logoColor=white" alt="100% Offline Runtime" /></a>
  <a href="https://github.com/Otterdays/TOOL-Emberwood/stargazers"><img src="https://img.shields.io/github/stars/Otterdays/TOOL-Emberwood?style=for-the-badge&labelColor=0B1320&color=F59E0B&logo=github&logoColor=white" alt="GitHub Stars" /></a>
  <a href="https://github.com/Otterdays/TOOL-Emberwood/commits/main"><img src="https://img.shields.io/github/last-commit/Otterdays/TOOL-Emberwood?style=for-the-badge&labelColor=0B1320&color=38BDF8" alt="Last Commit" /></a>
</p>

<p align="center">
  <a href="#highlights">Highlights</a> &nbsp;·&nbsp;
  <a href="#how-it-works">How It Works</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#controls">Controls</a> &nbsp;·&nbsp;
  <a href="#project-structure">Project Structure</a>
</p>

</div>

---

## Highlights

| Feature | Detail |
| :--- | :--- |
| **Layered Campfire Scene** | Locally rendered flame flicker, warm ground firelight, rising embers, fireflies, and drifting valley mist over `forest.png` (`1672 × 941`). |
| **Living Travelers** | Subtle, independent breathing and slight head shifts via feathered image deformation masks (not skeletal/rigged animation). |
| **Shared Forest Breeze** | A single wind signal drives foliage sway, flame lean, ember drift, and valley mist in sync. |
| **Rare Shooting Stars** | Cross the exposed night sky behind the trees after 28–53 s of playback, recurring every 55–125 s. |
| **Synthesized Stereo Audio** | Original 47.875-second seamless campfire loop (`campfire.wav`) with overlap seam; respects Lively's pause and mute preferences. |
| **Laptop-Friendly Budget** | Targets ~30 FPS for integrated graphics and falls back gracefully to the static artwork if WebGL is unavailable. |

---

## How It Works

All runtime assets stay at the repository root with zero external CDN or network calls. `tools/build.cjs` encodes the artwork and Lively property defaults into local JavaScript bundles so `file:///` WebGL rendering works cleanly inside Lively and Microsoft Edge.

```mermaid
flowchart LR
  props["LivelyProperties.json"] --> build["tools/build.cjs"]
  png["forest.png"] --> build
  build --> defaults["wallpaper-defaults.js"]
  build --> source["forest-source.js"]
  html["index.html"] --> css["wallpaper.css"]
  html --> defaults
  html --> source
  html --> js["wallpaper.js"]
  html --> wav["campfire.wav"]
  js --> gl["WebGL (living + fire)"]
  js --> cv["Canvas (sparks, mist, stars)"]
  manifest["tools/package-files.json"] --> pack["tools/pack.cjs"]
  manifest --> apply["Apply-Wallpaper.ps1"]
  pack --> zip["dist/Emberwood.zip"]
```

---

## Quick Start

### Install in Lively Wallpaper

1. Install and open [Lively Wallpaper](https://github.com/rocksdanister/lively).
2. Drag [`dist/Emberwood.zip`](./dist/Emberwood.zip) into the Lively window and select **Emberwood** from your library.
3. To restore your previous desktop wallpaper, exit Lively from the Windows system tray icon.

<details>
<summary><strong>Apply a Local Project Update (PowerShell)</strong></summary>

On Windows, right-click [`Apply-Wallpaper.ps1`](./Apply-Wallpaper.ps1) and choose **Run with PowerShell**. The script rebuilds and copies the package files defined in [`tools/package-files.json`](./tools/package-files.json), then merges controls into Lively's saved settings.

</details>

<details>
<summary><strong>Preview Directly in a Browser</strong></summary>

Open [`index.html`](./index.html) in Microsoft Edge. Append `?preview=1` to the URL to show preview-only sound and shooting-star test controls. If the browser blocks autoplay, click **Enable campfire sound**.

</details>

---

## Controls

Right-click **Emberwood** inside Lively and choose **Customize**. All controls map directly from [`LivelyProperties.json`](./LivelyProperties.json):

| Control | Type | Default | Range | Effect |
| :--- | :--- | :---: | :---: | :--- |
| **Campfire audio** | Checkbox | `true` | `true` / `false` | Enables or mutes the local stereo campfire loop |
| **Campfire volume** | Slider | `22` | `0` – `100` | Audio playback level (step `1`) |
| **Breathing and head movement** | Slider | `65` | `0` – `100` | Subtle traveler deformation intensity (step `1`) |
| **Embers** | Slider | `70` | `0` – `110` | Active rising spark count (step `1`) |
| **Forest breeze** | Slider | `55` | `0` – `100` | Shared wind strength for foliage, flame, embers, and mist (step `1`) |
| **Motion speed** | Slider | `1` | `0.25` – `2` | Global animation speed multiplier (step `0.05`) |
| **Occasional shooting stars** | Checkbox | `true` | `true` / `false` | Toggles rare sky streaks behind the tree silhouettes |
| **Valley mist** | Slider | `45` | `0` – `100` | Drifting fog density over the valley (step `1`) |

> [!TIP]
> Wide ultrawide display crops may trim the upper sky area where shooting stars travel. Lively's desktop-only audio and full-screen pause settings apply automatically.

---

## Development

Requires **Node.js**, **npm**, **Playwright** (dev dependency), and **Python** (only if regenerating `campfire.wav`). None of these are required to run the finished wallpaper.

```powershell
npm install
npm run build   # Regenerates forest-source.js and wallpaper-defaults.js
npm test      # Runs Playwright browser verification (tools/verify.cjs)
npm run pack    # Rebuilds dist/Emberwood.zip from tools/package-files.json
```

To regenerate the audio loop:

```powershell
python tools/generate-audio.py
```

---

## Project Structure

```text
TOOL-Emberwood/
├── dist/
│   └── Emberwood.zip          # Ready-to-import Lively Wallpaper package
├── DOCS/                      # Architecture notes, changelog, style guide, SBOM
├── media/                     # Desktop screenshots and preview renders
├── tools/
│   ├── build.cjs              # Generates forest-source.js and wallpaper-defaults.js
│   ├── generate-audio.py      # Synthesizes the 47.875s seamless campfire.wav loop
│   ├── pack.cjs               # Builds dist/Emberwood.zip from package-files.json
│   ├── package-files.json     # Canonical runtime manifest for install & packaging
│   └── verify.cjs             # Headless browser verification via Playwright
├── AGENTS.md                  # Repository guidance for automated agents
├── Apply-Wallpaper.ps1        # Windows PowerShell installer & settings merger
├── campfire.wav               # Local stereo campfire audio loop
├── CHANGELOG.md               # Release and iteration history
├── forest-source.js           # Generated data-URI bundle for local WebGL loading
├── forest.png                 # Source 1672x941 moonlit forest illustration
├── index.html                 # Wallpaper entrypoint
├── LivelyInfo.json            # Lively Wallpaper metadata manifest
├── LivelyProperties.json      # Lively customization UI schema
├── package.json               # Dev scripts (build, test, pack) & Playwright dep
├── package-lock.json          # Locked npm dev dependency tree
├── pixel-voxel-squirrel.html  # Standalone side experiment
├── README.md                  # This document
├── wallpaper-defaults.js      # Generated default control values
├── wallpaper.css              # Presentation and preview overlay styles
└── wallpaper.js               # WebGL shaders, Canvas particles, wind & audio engine
```

---

<div align="center">

<sub>See <a href="./CHANGELOG.md">CHANGELOG.md</a> and <a href="./DOCS/ARCHITECTURE.md">DOCS/ARCHITECTURE.md</a> for deeper implementation notes.</sub>
<br /><br />
<a href="#emberwood">Back to top ↑</a>

</div>
