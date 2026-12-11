# 🎵 Song List Downloader

> I turn a CSV or Excel track list into a local audio library, with review tools for uncertain matches.

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.14-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.14" />
  <img src="https://img.shields.io/badge/Windows-desktop-0078D4?style=for-the-badge&logo=windows&logoColor=white" alt="Windows desktop" />
  <img src="https://img.shields.io/badge/CSV-Excel%20XLSX-217346?style=for-the-badge&logo=microsoftexcel&logoColor=white" alt="CSV Excel XLSX" />
  <img src="https://img.shields.io/badge/FFmpeg-audio-007808?style=for-the-badge&logo=ffmpeg&logoColor=white" alt="FFmpeg audio" />
  <img src="https://img.shields.io/badge/PyInstaller-portable%20app-E9A03B?style=for-the-badge&logoColor=white" alt="PyInstaller portable app" />
</p>

## Why I built it

I wanted a practical way to take a spreadsheet of tracks and work through it as a batch. I designed the app to find likely YouTube matches, show progress, and keep ambiguous or unsuccessful results visible so they can be reviewed instead of silently treated as correct.

## Workflow

1. I open a `.csv` or `.xlsx` file and choose a worksheet if the workbook has more than one.
2. The app recognizes common title and artist headings. If the headers differ, I map the columns myself.
3. I choose an audio option and output folder.
4. The app searches YouTube candidates using track details such as title, artist, runtime, version, and release metadata.
5. It downloads the selected results and shows batch and current-file progress.
6. I can pause a batch and review ambiguous matches or failed searches. Reopening the same input with the same output settings lets me resume and skip completed files that still exist.

## Import and audio options

The app accepts CSV and Excel workbooks. It can use the best available source audio or convert to MP3 at 320, 192, or 128 kbps. A higher MP3 bitrate cannot restore detail that is absent from the source recording.

## Screenshots

These walkthrough images come from the project repository. The sample tracks are illustrative; the older screenshots use the earlier app branding.

![Opening a CSV track list](https://raw.githubusercontent.com/Aryankpoor/Song-List-Downloader/main/docs/screenshots/01-open-file.png)

![Mapping spreadsheet columns](https://raw.githubusercontent.com/Aryankpoor/Song-List-Downloader/main/docs/screenshots/02-map-columns.png)

![Selecting audio quality and output folder](https://raw.githubusercontent.com/Aryankpoor/Song-List-Downloader/main/docs/screenshots/03-quality-and-folder.png)

![Searching for track matches](https://raw.githubusercontent.com/Aryankpoor/Song-List-Downloader/main/docs/screenshots/04-searching.png)

## Windows app

The project README describes a portable `Downloader.exe` release that bundles Python, Node.js, and FFmpeg. When a release is available, download the executable from the repository's Releases page. The application needs an internet connection for searches and downloads.

## Implementation

I built the desktop interface in Python and included a Windows packaging workflow for a portable executable. The matching and review flow is designed to keep uncertain outcomes visible, while the batch state and completed files make interrupted work easier to continue.

## Repository

[View Song List Downloader on GitHub](https://github.com/Aryankpoor/Song-List-Downloader)
