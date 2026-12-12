# 🕌 TahsinKu Web — Sahabat Ngaji Digital

A free, installable web app (PWA) for **reading, listening to, and practicing Qur'an recitation**, built for Indonesian users. No Play Store needed — open the link, tap **Install**, and TahsinKu lives on your home screen like a native app.

🌐 **Live:** https://musyarraf.github.io/tahsinku-web/

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Installable-1B6B4E?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- 📖 **Read the full Qur'an** — 114 surahs, 6,236 verses with Kemenag Indonesian translation and transliteration
- 🎧 **Murottal audio** — per-verse and full-surah recitation from 6 reciters, including **Mishary Rashid Alafasy** and **Abdurrahman as-Sudais**
- 🌅 **Ayat harian** — verse of the day
- 🕌 **Jadwal sholat** — prayer times with the Kemenag calculation method and next-prayer countdown
- 🎤 **Latihan bacaan (tahsin)** — listen to the reciter, record your own reading in the browser, and get automatic word-by-word assessment
- 🔍 **Jelajah ayat** — keyword search, verses by theme, and meaning-based search ("aku lagi gelisah")
- 🤲 **14 doa harian** and **99 Asmaul Husna**
- 🎓 **6 tajwid lessons** and a **Qur'an quiz**
- 📈 **Khatam & hafalan tracker** — reading and memorization progress
- 📲 **Installable PWA** — add to home screen on Android/iPhone, free, no app store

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

## Data Sources

- [equran.id](https://equran.id) — Qur'an text, Kemenag translation, murottal audio
- [Aladhan](https://aladhan.com/prayer-times-api) — prayer times (Kemenag method)

## Related

- [TahsinKu Telegram Bot](https://github.com/musyarraf/tahsinku) — the companion bot with AI recitation correction

## Author

**M. Fais Musyarraf** — Information Technology, UIN Ar-Raniry Banda Aceh

## License

[MIT](LICENSE)
