# Hermes Ricing

Quran memorization while working in Hermes Desktop is the main goal. The companion Desert Matrix theme brings an Arch-inspired prayer timetable into the chat background.

**Development preview.** This repository contains the desktop plugin source being made portable for Arch Linux and macOS. English is the planned default, with a German language option. Installation, bilingual UI acceptance, and the Arch walkthrough are in progress; this is not a finished release.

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

## Install the development preview (Hermes only)

Requires an existing compatible Hermes Desktop installation and Python 3.10+. Clone or download this repository, then run `python3 install.py install` as your normal user. The installer refuses to overwrite other plugins. `python3 install.py uninstall` removes only its unchanged managed plugin entry points; it leaves personal data intact.

This installs **code only**. Recitations and translation/word-timing files must be supplied separately to the audio plugin's `data` directory; the public preview does not redistribute them. Do not expect playback to work before compatible files are present. The full portable data-source workflow and bilingual interface are still under development.

## Source layout

`plugins/` contains the Hermes Desktop plugin sources. The existing Hermes desktop application and its supported plugin SDK are required. This source snapshot does not bundle third-party recitation recordings, Quran translations, private preferences, credentials, chat history, or local subscription data. The portable installer and data-source/rights documentation will be added after verification.

Related project: [Arch Linux Prayer Board](https://github.com/Atakan-24/arch-linux-prayer-board). Hermes Ricing will be an optional companion, not a replacement for the standalone prayer board.
