# Hermes Ricing — desktop gallery

[Back to installation and source overview](../README.md) · [Deutsch](#deutsche-übersicht)

## Live on Arch Linux · 5 December 2026

[Watch both videos with playback controls](https://atakan-24.github.io/hermes-ricing/#live-2026-12-05). Recorded directly from the running Hermes Desktop window on the Beelink. The screenshots are still frames from those recordings. No sample data or simulated playback; both clips are silent and cropped to leave out the chat sidebar and account details.

[![Live recitation of Al-Ikhlas with the active word highlighted](media/live-2026-12-05/quran.png)](https://atakan-24.github.io/hermes-ricing/#live-2026-12-05)

[Quran playback · 13 seconds](media/live-2026-12-05/quran.mp4) — watch the highlight move from word to word.

[![Desert Matrix prayer board with the Arch logo and countdown](media/live-2026-12-05/board.png)](https://atakan-24.github.io/hermes-ricing/#live-2026-12-05)

[Prayer board · 8 seconds](media/live-2026-12-05/board.mp4) — the countdown advances on the running board.

## Earlier demonstration screenshots

These screenshots show the actual plugin components running in an isolated Chromium UI demonstration on an Arch Linux Beelink. The chat shell is a demonstration fixture, subscription and context values are examples, and audio playback is simulated. The separately linked live recording in the README is from the actual Hermes Desktop. The gallery shows a bilingual development candidate, not a promise that all of these features are available in a fresh public installation. Some interface labels remain German in the English preview.

## Full workspace

![Arch-style logo in the chat and sidebar with Quran controls, composer and quota bar](media/showcase/01-full-setup.png)

The usual layout keeps the Quran panel above the composer, with the compact status bar below. The number-art logo can appear in both the conversation area and the sidebar. Background visibility and sidebar opacity are separately adjustable.

## macOS workspace

![Mac workspace preview with Quran panel, Arch artwork and provider quotas](media/showcase/mac-workspace.png)

This preview was rendered on macOS using the author's locally installed plugin components in a clean demo workspace. No private chat history, chat titles or account information is included; quota values are illustrative. The public code-only installer is tested on macOS as well as Arch Linux, but some details shown are private development features.

## Status bar

![Detail of Codex and Claude quota meters, context and tools](media/showcase/07-limits-detail.png)

| Control | Purpose |
| --- | --- |
| Prayers | Temporarily show the full prayer timetable in the background. |
| Codex / Claude | Session and weekly remaining-quota indicators and reset countdowns when supported data is present. |
| Context | View context usage and its available breakdown; access compaction and handoff. |
| Audio and layout tools | Access Quran text visibility, audio settings, brightness, strip placement and reduced-animation mode. |

The displayed quota and context numbers are illustrative. Actual data depends on the connected provider and compatible Hermes host. The plugins do not grant additional quota.

## Quran focus

![Quran focus with brighter Arabic text and dimmed surrounding panels](media/showcase/02-quran-focus.png)

Quran focus dims surrounding controls and chat text independently of the Arabic reading area. The normal and focus brightness settings can be adjusted. Playback, learning and review controls stay close to the text.

## Reciter settings

![Reciter selection and playback settings](media/showcase/03-reciter-settings.png)

Choose a recording, repetition settings and the desired surah pool. Automatic verse timing requires a file matched to the chosen recording. Word-level highlighting is available only with matching word alignment. The public code-only installer does not include recitation recordings or translation data.

## Learning and review

![Independent learning and review lists](media/showcase/04-learning-lists.png)

Use the independent practice lists to choose the surahs to memorize or review. Marking a surah memorized is separate from the completed-listening count. The learning list may also contain a previously memorized surah. The repetition count applies per surah, and estimated playback duration shows the size of the exercise.

## Prayer timetable

![Expanded prayer timetable with countdown and the Arch-style numerical artwork](media/showcase/05-prayer-preview.png)

Select Prayers to reveal the full Desert Matrix timetable, with the chat and Quran panels dimmed according to the preview setting. Select it again to return to the previous view. The countdown also links to the dedicated board. Times pictured are a dated demonstration, not a current prayer schedule.

## English / German switch

![German preview of the same desktop components](media/showcase/06-german.png)

The EN/DE control is available in the public installer. The screenshots predate the translation update; the language switch controls interface labels, not the Quran corpus.

## Deutsche Übersicht

Die Galerie zeigt die tatsächlichen Plugin-Komponenten in einer isolierten Oberflächen-Demo auf dem Arch-Linux-Beelink. Beispiel-Chats, Limit- und Kontextwerte sind keine persönlichen Nutzerdaten. Die bestehende Live-Aufnahme ist separat in der [README](../README.md) verlinkt.

- [macOS-Vorschau](#macos-workspace): lokale Mac-Plugins in einer leeren Demo-Oberfläche ohne private Chats oder echte Kontingentwerte. Der Code-Installer wurde auf macOS und Arch Linux geprüft.
- [Gesamtes Desktop-Layout](#full-workspace): Arch-Ziffernlogo im Chat und in der Seitenleiste, Quran-Leiste und Schreibbox.
- [Limit-Leiste](#status-bar): Codex und Claude mit Sitzungs- und Wochenkontingenten sowie Reset-Zeiten, sofern Daten verfügbar sind. Daneben Kontext, Kompaktierung, Übergabe und Werkzeuge.
- [Quran-Fokus](#quran-focus): arabischer Text bleibt hell, die übrige Oberfläche kann individuell abgedunkelt werden.
- [Rezitatoren](#reciter-settings) und [Übungslisten](#learning-and-review): Suren auswählen, Wiederholungen festlegen, Lernstand und Hörverlauf getrennt verwalten.
- [Gebetszeiten](#prayer-timetable): vollständige Desert-Matrix-Tafel vorübergehend als Hintergrund anzeigen; danach zur normalen Logo-Ansicht zurückkehren.
- [Sprachwahl](#english--german-switch): Der öffentliche Installer enthält den EN/DE-Schalter. Er ändert die Oberfläche, nicht die Quran-Übersetzung.

Die öffentliche Quellvorschau enthält keine privaten Einstellungen, Rezitationsaufnahmen oder Übersetzungsdateien. [Installationshinweise](../README.md#install-the-development-preview-hermes-only).
