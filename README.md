# Hermes Ricing

Quran memorization while working in Hermes Desktop is the main goal. The companion Desert Matrix theme brings an Arch-inspired prayer timetable into the chat background.

**Standard release for macOS and Arch Linux: [v1.0.0](https://github.com/Atakan-24/hermes-ricing/releases/tag/v1.0.0).** Hermes Ricing runs as desktop plugins on both platforms, with a compatible existing Hermes Desktop installation. The code-only installer has been tested on both macOS and Arch Linux. Use the EN/DE button next to the prayer settings to switch the plugin interface between English and German. This does not translate your chats, recitations or Quran translation files.

[macOS preview](#macos-preview) · [Arch Linux preview](#live-arch-linux-preview) · [Installation](#install-the-standard-release-hermes-only)

## Full Ricing · motion preview

![Animated Arch background, dimming and Quran focus](docs/media/hermes-workspace/motion.gif)

Silent macOS component demonstration. [Download the full MP4](docs/media/hermes-workspace/full-workspace.mp4). [Open the full player](https://atakan-24.github.io/hermes-ricing/#workspace-motion).

## Live on Arch Linux · 5 December 2026

[Watch both videos with playback controls](https://atakan-24.github.io/hermes-ricing/#live-2026-12-05). Recorded directly from the running Hermes Desktop window on the Beelink. The screenshots are still frames from those recordings. No sample data or simulated playback; both clips are silent and cropped to leave out the chat sidebar and account details.

[![Live recitation of Al-Ikhlas with the active word highlighted](docs/media/live-2026-12-05/quran.png)](https://atakan-24.github.io/hermes-ricing/#live-2026-12-05)

[Quran playback · 13 seconds](docs/media/live-2026-12-05/quran.mp4) — watch the highlight move from word to word.

[![Desert Matrix prayer board with the Arch logo and countdown](docs/media/live-2026-12-05/board.png)](https://atakan-24.github.io/hermes-ricing/#live-2026-12-05)

[Prayer board · 8 seconds](docs/media/live-2026-12-05/board.mp4) — the countdown advances on the running board.

## Current Quran reading view

![Quran verse highlighted in gold in Hermes Desktop on macOS](docs/media/mac-quran-gold.png)

Cropped from the running macOS app. Gold marks the recited verse; the surrounding verses keep the reading colors. The default for new installs is **Gold only**. In Quran focus → Second word color, choose Gold / white or Purple · rainbow on manual pause only. Click a verse number to start there when matching timing data is available. The Arch background has its own opacity slider under Logos. Existing color choices are preserved.

## Desktop showcase

[Watch the Quran video online with playback controls](https://atakan-24.github.io/hermes-ricing/#video) · [Full screenshot gallery](docs/GALLERY.md) · [Deutsch](docs/GALLERY.md#deutsche-übersicht)

[![Hermes Ricing desktop with Arch-style logo in the chat and sidebar, Quran study controls and the status bar](docs/media/showcase/01-full-setup.png)](https://atakan-24.github.io/hermes-ricing/)

[![Live Quran control bar and verse progression](docs/media/quran-live-preview.gif)](https://atakan-24.github.io/hermes-ricing/#video)

The animated strip is from the actual live Arch desktop. Open the online player for play, pause and seeking.

The full desktop preview shows how Quran study fits into the everyday Hermes workspace: an Arch-style number-art logo in both chat and sidebar, a dedicated Quran panel, the composer, and a compact status bar. The screenshots were rendered on the Beelink running Arch Linux using the actual plugin components in an isolated UI demonstration. Example quota/context values and sample chats are not personal account data. The public installer includes the EN/DE switch. The screenshots show an earlier development build.

### Full workspace in motion

[![Animated Arch background, dimming and Quran focus](docs/media/hermes-workspace/motion.gif)](https://atakan-24.github.io/hermes-ricing/#workspace-motion)

[![Quran reading in the full Hermes workspace](docs/media/hermes-workspace/reading.png)](https://atakan-24.github.io/hermes-ricing/#workspace-motion)

[▶ Watch the full setup video](https://atakan-24.github.io/hermes-ricing/#workspace-motion). Actual Mac plugin components in a private-data-free demo shell: animated hue cycling, focus dimming, recording-aligned Quran tracking and prayer timetable preview. Silent simulated playback; sample quota values.

### Codex and Claude limits

![Close-up of the Codex and Claude session and weekly quota meters, context meter and tools](docs/media/showcase/07-limits-detail.png)

- Side-by-side session and weekly remaining-quota indicators with reset timers, where provider data is available.
- Context usage, context breakdown, compaction and handoff controls alongside the audio and layout tools.
- Adjustable brightness and placement; Quran focus can dim the surrounding controls without hiding the Arabic text.
- Example values in this screenshot illustrate the UI, not a guarantee of provider quotas or account access.

To show this device’s account limits even in remote chats, run `python3 scripts/refresh-subscription-limits.py` on the device running Hermes Desktop. The script reads the local default profile through `hermes usage`, does not run inference, and writes only an expiring local quota cache. The chat is not sent anywhere. The bar labels the data as belonging to this device and does not show local detailed usage history in remote chats. For automatic refresh, run the same command about every 10 minutes with your existing local scheduler; the installer does not create a background service. Add `--data-dir` if your desktop app uses a custom plugin data directory. Claude shows **Not signed in** when the Claude subscription integration reports that a local login is missing.

### Quran focus and prayer timetable

[![Quran focus with the rest of the interface dimmed](docs/media/showcase/02-quran-focus.png)](docs/GALLERY.md#quran-focus)

[![Desert Matrix prayer timetable preview with Arch logo and dimmed chat](docs/media/showcase/05-prayer-preview.png)](docs/GALLERY.md#prayer-timetable)

The prayer preview temporarily reveals the timetable in the chat background. The normal view uses the logo alone; the sidebar appearance is configurable separately. The countdown opens the dedicated Desert Matrix view.

[Full screenshot gallery and controls guide](docs/GALLERY.md) · [Deutsche Übersicht](docs/GALLERY.md#deutsche-übersicht)

## macOS preview

![Hermes Ricing on macOS with Arch-style wallpaper, Quran learning controls, language switch and quota bar](docs/media/showcase/mac-workspace.png)

Captured on the author's Mac using the locally installed plugin components in an isolated, empty demo workspace. No personal conversations, chat titles or real quota values are shown. The language switch is included in the public code-only installer. Other details of the private setup may differ.

The same five plugin entry points install on macOS. Installation, repeat installation, uninstall and collision refusal were verified in a temporary Hermes home on the Mac without changing the existing personal configuration. The full portable recitation-data setup remains a separate task.

### macOS Quran reading in motion

[![Moving Arabic verse with active word highlighting and horizontal follow](docs/media/mac-quran-follow.gif)](https://atakan-24.github.io/hermes-ricing/#mac-quran-follow)

[Play the second video: macOS Quran word-follow demo](https://atakan-24.github.io/hermes-ricing/#mac-quran-follow). The actual Mac plugin components replay the matching Al-Asr recording's timing data to show automatic verse changes and smooth horizontal tracking of the current word. This silent component demo contains no private chat content or recitation audio.

## Live Arch Linux preview

Captured from the actual Beelink Hermes Desktop while Al-Ikhlas is playing. The word highlight and remaining time advance with the recording. The current personal preview still uses German labels. The public clip is silent and cropped to exclude private chat, account details and translated text; it is not a demonstration of a fresh public installation.

[![Live Quran playback excerpt](docs/media/quran-live-preview.gif)](https://github.com/Atakan-24/hermes-ricing/releases/tag/arch-demo-2026-11-30)

[Video (MP4)](https://github.com/Atakan-24/hermes-ricing/releases/download/arch-demo-2026-11-30/Hermes-Ricing-Arch-Quran-Demo.mp4) · [Ready](docs/media/quran-ready.png) · [Playing](docs/media/quran-playing.png) · [Next verse](docs/media/quran-next-verse.png)

## Quran memorization

- Choose single surahs (90–114) or independent learning/review lists.
- Mark memorized surahs separately from playback and completed-listening counts.
- Repeat recordings, pause, resume, and preserve completed repetitions.
- Estimate audio duration and remaining playback time for a practice plan.
- Read along with Arabic verses and optional word/verse meanings where verified content is available.
- Supports recording-specific verse timing files for both Alafasy recordings and Fatih Seferagic. Without a matching timing file, manual verse navigation remains available. Word highlighting requires its own verified word-level alignment.
- Toggle prayer-board preview and Quran focus independently.

## Install the standard release (Hermes only)

Requires an existing compatible Hermes Desktop installation and Python 3.10+. Clone or download this repository, then run `python3 install.py install` as your normal user. The installer refuses to overwrite other plugins. `python3 install.py uninstall` removes only its unchanged managed plugin entry points; it leaves personal data intact.

This installs **code only**. Recitations and translation/word-timing files must be supplied separately to the audio plugin's `data` directory; the release does not redistribute them. Do not expect playback to work before compatible files are present. The full portable data-source workflow and bilingual interface are still under development.

## Source layout

`plugins/` contains the Hermes Desktop plugin sources. The existing Hermes desktop application and its supported plugin SDK are required. This source snapshot does not bundle third-party recitation recordings, Quran translations, private preferences, credentials, chat history, or local subscription data. The location picker needs a compatible external timetable bridge and city catalog. Neither a private city choice nor a background service is installed by this package.

[![Real Arch Linux Prayer Board desktop: countdown and application menu](docs/media/prayer-board-preview.gif)](https://atakan-24.github.io/hermes-ricing/#prayer-board)

Related project: [Arch Linux Prayer Board](https://github.com/Atakan-24/arch-linux-prayer-board). Hermes Ricing will be an optional companion, not a replacement for the standalone prayer board.
