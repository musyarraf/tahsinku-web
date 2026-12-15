# 🕌 TahsinKu Web — Sahabat Ngaji Digital

A free, installable web app (PWA) for **reading, listening to, and practicing Qur'an recitation**, built for Indonesian users. No Play Store needed — open the link, tap **Install**, and TahsinKu lives on your home screen like a native app.

🌐 **Live:** https://musyarraf.github.io/tahsinku-web/

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Installable-1B6B4E?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- 📖 **Read the full Qur'an** — 114 surahs, 6,236 verses with Kemenag Indonesian translation and transliteration, readable offline after the first load
- 🎧 **Murottal audio** — per-verse and full-surah recitation from 6 reciters, including **Mishary Rashid Alafasy** and **Abdurrahman as-Sudais**; playback continues automatically to the next surah without a gap (audio streaming needs an internet connection)
- 🌅 **Ayat harian** — verse of the day
- 🕌 **Jadwal sholat** — prayer times for 76 Indonesian cities (including all 23 regencies/cities in Aceh) plus GPS location, calculated locally in the browser with the Kemenag method (Fajr 20°, Isha 18°) and a next-prayer countdown
- 🎤 **Latihan bacaan (tahsin)** — listen to the reciter, read aloud, and get automatic word-by-word assessment from the browser's speech recognition (best in Chrome)
- 🔍 **Jelajah ayat** — keyword search, verses by theme, and meaning-based search ("aku lagi gelisah")
- 🤲 **63 doa & dzikir** in 5 categories, including a complete ordered 14-step dhikr sequence after prayer with repetition counts (istighfar 3x, tasbih/tahmid/takbir 33x, Ayat Kursi, Al-Ikhlas/Al-Falaq/An-Nas), each with its hadith/Qur'an source reference
- ✨ **99 Asmaul Husna** — tap any name for its meaning, story, and supporting verse (Kisah & Dalil)
- 🎓 **Tajwid** — 7 major rule groups (nun sukun/tanwin, mim sukun, ghunnah, qalqalah, alif lam, hukum ra, mad) and a **Qur'an quiz** with a 40-question bank, 15 drawn at random each session
- 📈 **Khatam & hafalan tracker** — reading and memorization progress, bookmarks, reciter and city preferences, and theme choice are saved on your device (localStorage), no account needed
- 🌗 **Light/dark theme** — follows your system by default, with a manual toggle
- 📲 **Installable PWA** — add to home screen on Android/iPhone, free, no app store, no ads, no analytics

## How to Install (like an APK)

1. Open https://musyarraf.github.io/tahsinku-web/ in Chrome on Android.
2. Tap the **Install** button in the app, or Chrome menu (⋮) → **Install app / Add to Home screen**.
3. The TahsinKu icon appears on your home screen and opens fullscreen like a native app.

On iPhone: open in Safari → Share → **Add to Home Screen**.

## Run Locally

```bash
git clone https://github.com/musyarraf/tahsinku-web.git
cd tahsinku-web
# open index.html in a browser, or serve it:
python -m http.server 8000
# then visit http://localhost:8000
```

Note: the first load downloads the full Qur'an text embedded in `index.html` (≈4.8 MB, ≈1.6 MB compressed). After that, the service worker caches the app so reading works offline; murottal audio still streams online.

## Data Sources

- [equran.id](https://equran.id) — Qur'an text, Kemenag translation, murottal audio
- Prayer times are calculated locally in the browser using the Kemenag method (Fajr 20°, Isha 18°) — no external prayer-times API

## Related

- [TahsinKu Telegram Bot](https://github.com/musyarraf/tahsinku) — the companion bot with recitation correction

## Author

**M. Fais Musyarraf** — Information Technology, UIN Ar-Raniry Banda Aceh

## License

[MIT](LICENSE) for the application code. The Qur'an text and Kemenag translation, and the murottal audio from equran.id, remain the property of their respective sources.
