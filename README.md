# Hermes Ricing

Quran memorization while working in Hermes Desktop is the main goal. The companion Desert Matrix theme brings an Arch-inspired prayer timetable into the chat background.

**Development preview.** This repository contains the desktop plugin source being made portable for Arch Linux and macOS. English is the planned default, with a German language option. Installation, bilingual UI acceptance, and the Arch walkthrough are in progress; this is not a finished release.

## Quran memorization

- Choose single surahs (90–114) or independent learning/review lists.
- Mark memorized surahs separately from playback and completed-listening counts.
- Repeat recordings, pause, resume, and preserve completed repetitions.
- Estimate audio duration and remaining playback time for a practice plan.
- Read along with Arabic verses and optional word/verse meanings where verified content is available.
- Toggle prayer-board preview and Quran focus independently.

## Source layout

`plugins/` contains the Hermes Desktop plugin sources. The existing Hermes desktop application and its supported plugin SDK are required. This source snapshot does not bundle third-party recitation recordings, Quran translations, private preferences, credentials, chat history, or local subscription data. The portable installer and data-source/rights documentation will be added after verification.

Related project: [Arch Linux Prayer Board](https://github.com/Atakan-24/arch-linux-prayer-board). Hermes Ricing will be an optional companion, not a replacement for the standalone prayer board.
