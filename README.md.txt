# Priestly Ordination & First Holy Qurbana — Dn. Kochilathu Francis

A bilingual (English | മലയാളം) digital invitation website. Plain HTML, CSS and JavaScript: no build step, no paid services.

## Folder layout

```
Ordination/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── welcome.jpg      ← YOU ADD: welcome-screen photograph
    │   ├── church.jpg       ← YOU ADD: Marth Mariyam Church photograph
    │   ├── deacon-1.jpg     ← YOU ADD: first photograph of Dn. Francis
    │   └── deacon-2.jpg     ← YOU ADD: second photograph of Dn. Francis
    └── audio/
        └── sacred-background.mp3   ← YOU ADD: the music file
```

The file names must match exactly: all lowercase, `.jpg`, no spaces. GitHub Pages treats `Church.JPG` and `church.jpg` as different files.

Until a photo is added, the site shows a plain burgundy frame with a small cross instead of a broken image. Until the music is added, the music button reads "Music unavailable". Nothing else breaks.

## 1. Prepare the photographs

- Use your original photos. Don't edit faces or the church.
- Resize each one to about **1600 px on its longest side** and save it as JPG at roughly 80% quality, so each file is about 200–500 KB. Phones on slower connections will load them quickly. (Any phone gallery "resize" option, or squoosh.app in a browser, works.)
- The deacon slideshow frame takes its shape from `deacon-1.jpg`, so no part of the photo is cropped. If both deacon photos have the same orientation (both portrait, say), the crossfade looks best.

## 2. Choose and download the music

1. Go to <https://mixkit.co/free-stock-music/> and filter by a calm mood or by the piano and ambient tags. Pick a soft instrumental track with no vocals or beats.
2. Before you download, open the track's page and confirm that it's under the **Mixkit Stock Music Free License**. Mixkit's music page lists websites among the allowed uses, but check each track.
3. Download the MP3 and rename it to **`sacred-background.mp3`**.
4. Keep it under about 5 MB so it loads quickly on phones. A 2–3 minute track loops automatically.

**Cloud-hosted MP3 instead of a repository file:** open `script.js` and change the one line near the top:

```js
musicUrl: 'assets/audio/sacred-background.mp3',
```

Replace the path with your **direct** link to the `.mp3` file. It must end in `.mp3` and play when opened in a browser. A web page or a Google Drive "view" link won't work.

## 3. Upload to GitHub

**New repository (on a phone or computer browser):**

1. Sign in at github.com, tap **+ → New repository** and name it, for example `ordination`. Set it to **Public** and create it.
2. Tap **Add file → Upload files** and upload `index.html`, `style.css`, `script.js` and `README.md`. Commit.
3. **Photos and music:**
   - *On a computer:* drag the whole `assets` folder into the **Upload files** box. GitHub keeps the folders.
   - *On a phone:* tap **Add file → Create new file**, type the name `assets/images/.keep` and commit. Open the new `assets/images` folder, tap **Add file → Upload files** and upload the four photos. Repeat with `assets/audio/.keep` for the MP3.
4. Check that the photos are in `assets/images/` and the music is in `assets/audio/`.

**Turn on GitHub Pages:**

1. Go to **Settings → Pages**.
2. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**. Save.
3. After 1–2 minutes, your site is live at `https://YOUR-USERNAME.github.io/ordination/`.

**Updating later:** upload a file with the same name in the same folder and commit. It replaces the old one, and the change goes live within a couple of minutes. If a phone still shows the old version, refresh it, or open the link in a private tab.

## 4. Check it on your phone

- Open the link. The welcome screen appears, and tapping **OPEN INVITATION** starts the music.
- Tap **മലയാളം**. Every heading, button and label should switch.
- Tap the church photo and **NAVIGATE TO CHURCH**. Google Maps should open at Marth Mariyam Church.
- **iPhone note:** iPhones don't let websites change volume, so the slider is replaced there by a note to use the phone's volume buttons. Play, pause and on/off still work. In silent mode, an iPhone may play no web audio at all. This is normal phone behaviour, not a fault in the site.

## How things work (for later edits)

| What | Where |
|---|---|
| All English and Malayalam text | `script.js` → `TEXT.en` and `TEXT.ml` |
| Music file address, volume, fade length | `script.js` → `CONFIG` |
| Countdown target (30 Dec 2026, 09:15 IST) | `script.js` → `CONFIG.eventTime` |
| Colours | `style.css` → `:root` at the top |

Each piece of text in `index.html` carries a `data-i18n="key"` attribute. The language switch replaces the text from `TEXT`, so only one language is ever on the page. The visitor's language and music-off choice are remembered on their device.
