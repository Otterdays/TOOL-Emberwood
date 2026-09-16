# Emberwood living wallpaper

Custom Nordic forest artwork with two resting travelers, a procedural animated campfire, rising embers, flickering firelight, fireflies, and drifting valley mist. Both painted travelers breathe independently and occasionally shift their heads. A shared breeze moves foliage, leans the flames, and carries embers and mist. Everything runs locally, targeting approximately 30 frames per second.

Open index.html in Edge to preview. Add `?preview=1` to its address for sound and shooting-star preview controls. Browser audio may require clicking Enable campfire sound. To apply updates to your desktop, run Apply-Wallpaper.ps1 (right-click > Run with PowerShell), or drag dist/Emberwood.zip into Lively and select it. Exit Lively from its system tray icon to restore your regular wallpaper.

In Lively, right-click Emberwood and choose Customize to adjust motion speed, ember count, mist, character movement, wind, shooting stars, campfire audio, and volume. Audio starts quietly at 22%; uncheck Campfire audio or set its volume to zero to mute. Lively's existing desktop-only audio and full-screen pause preferences still apply. The wallpaper also handles the host pause callback and page visibility changes.

Shooting stars first appear after 28–53 seconds of active playback, then every 55–125 seconds. They cross the exposed sky and are masked behind dark branches. Wide cover crops can hide this upper sky area. The characters use gentle image deformation, not a skeletal animation or new poses.

Campfire audio is an original locally synthesized 47.875-second stereo loop: low fire rumble and irregular woody crackles, with a short overlap at the loop seam. No recording service or external audio is used.

Layout: Lively package files stay at the root and are listed in tools/package-files.json. index.html links wallpaper.css and loads wallpaper-defaults.js (from LivelyProperties.json), forest-source.js (from forest.png), then wallpaper.js. tools/ holds build, pack, audio generation, and verification. dist/ holds the zip. media/ holds screenshots. backups/ holds prior snapshots. DOCS/ holds project status notes.

Artwork: forest.png, generated using the built-in image generation tool. Animation: wallpaper.js, rendered live using WebGL and Canvas. Source artwork is 1672 x 941, scaled to cover the display. forest-source.js is generated from the same unmodified PNG so WebGL works from local file URLs. Both live render layers cap their internal width for integrated graphics; the static image remains as a fallback if WebGL is unavailable.

Development: `npm install`, `npm run build`, `python tools/generate-audio.py` (only when regenerating audio), then `npm test`. `npm run pack` writes dist/Emberwood.zip from the package file list. Node/Playwright and Python are development tools, not wallpaper runtime requirements. Verification checks CSS, JSON defaults, both shaders, animation frames, and ultrawide layout. Test images go to test-output/. Prior wallpaper files are retained in backups/.

Generation prompt: Create a gorgeous 16:9 desktop wallpaper illustration inspired closely by the supplied Valheim forest reference. Deep teal enchanted Nordic forest at night, enormous trees and mossy rocks, ferns, distant layered mist, two Viking travelers quietly sitting on rocks either side of a campfire, round shield and spear leaning on right rock. Rich painterly game key art, warm amber light on faces contrasting cinematic blue forest. No text, logo, UI, or border. Campfire hearth centered near 50% x, 80% y, containing glowing coals and charred logs but no tall flames or sparks, which are rendered live. Warm orange illumination on travelers and ground. Full bleed landscape.

Official player: https://github.com/rocksdanister/lively
Command documentation: https://github.com/rocksdanister/lively/wiki/Command-Line-Controls
