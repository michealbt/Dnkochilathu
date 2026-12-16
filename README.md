# A Sacred Calling – Ordination Invitation Website
**Priestly Ordination & First Holy Qurbana of Dn. Kochilathu Francis**
Wednesday, 30 December 2026 · 09:15 AM · Marth Mariyam Church, Cholathadam

A bilingual (English | മലയാളം) invitation made with plain HTML, CSS and JavaScript. No frameworks, no paid services, no third-party requests.

---

## 1. What is in this folder

```
Ordination/
├── index.html            ← page content (every text exists in English and Malayalam)
├── style.css             ← colours, layout, fonts
├── script.js             ← language switch, music player, countdown, slideshow, Eucharistic scene
├── README.md             ← this file
└── assets/
    ├── images/
    │   ├── welcome.webp / welcome.png   ← welcome-screen portrait (your first image, optimised)
    │   ├── church.jpg                   ← your church photograph (unchanged original)
    │   ├── deacon-1.jpg                 ← your Deacon photograph 1 (unchanged original)
    │   └── deacon-2.jpg                 ← your Deacon photograph 2 (unchanged original)
    ├── fonts/            ← Cormorant Garamond + Noto Sans/Serif Malayalam (hosted with the site)
    └── audio/
        └── sacred-background.mp3   ← YOU ADD THIS FILE (see section 3)
```

## 2. Upload and publish on GitHub Pages

**Replace everything**: upload the contents of this folder into your existing `Ordination` repository, replacing `index.html`, `style.css`, `script.js` and the `assets` folder. All paths in the code are relative, so they work under `https://<your-username>.github.io/Ordination/`.

**From a computer (easiest):** unzip → open the repository on github.com → **Add file → Upload files** → drag in the *contents* of the folder (including the `assets` folder) → **Commit changes**.

**From an Android phone (browser):**
1. Open the repository in Chrome and choose **⋮ → Desktop site**.
2. Upload the three files `index.html`, `style.css`, `script.js` and `README.md` with **Add file → Upload files**.
3. GitHub cannot upload a whole folder from a phone. To create each folder: **Add file → Create new file**, type e.g. `assets/images/readme.txt` as the file name (the slashes create the folder), type any text, **Commit**. Then open that folder and **Add file → Upload files** to add the pictures. Repeat for `assets/fonts` (8 files) and `assets/audio`.

**Publish:** repository **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. After a minute the site is live. After every upload, refresh with a "hard refresh" (or open it in a private tab) so you see the new version.

**Sharing a Malayalam link:** add `?lang=ml` to the address, e.g. `https://<your-username>.github.io/Ordination/?lang=ml`. The site also remembers each visitor's last choice.

## 3. Background music – the one thing you must add

**No MP3 is included.** I could not download audio in my workspace, and I will not ship a track whose licence I have not confirmed. Until you add one, the player shows "Music unavailable" and everything else works normally.

### Choose a track (check its licence yourself)
- **Mixkit** (<https://mixkit.co/free-stock-music/>) – Mixkit's "Stock Music Free License" summary says tracks can be used in commercial and non-commercial projects for free, and that you may download, copy, modify, distribute and publicly perform them; no attribution is mentioned. The summary I could read does not name "websites" explicitly and refers to fuller User Terms, so **open the track's page, click its licence link and read the full terms before you upload**. This is not legal advice.
- **YouTube Audio Library** – licences are set per track (some require credit). Check each one.
- Candidates from Mixkit's *Peaceful* and *Piano* lists, chosen only from their tags and titles (**I have not listened to them – please audition**): *Silent Descent* (Eugenio Mininni, strings), *Relaxation 05* (Lily J, flute & harp), *We'll Be Okay* (Michael Ramir C., piano), *Piano Reflections* (Ahjay Stelino), *Wedding 01* (Francisco Alvear, harp & piano).
- Mixkit tracks are short (about 2–3 minutes), so the music repeats. Choose one that ends calmly, since the loop restarts without a fade.
- No hymn recordings, commercial recordings or tracks with vocals.

### Put the file on the site – two options
**Option A – in your GitHub repository (recommended, simplest).**
Rename your MP3 to `sacred-background.mp3` and upload it to `assets/audio/`. Nothing else to change. A 3-minute MP3 at 128 kbps is about 3 MB – a good size for mobile data.

**Option B – cloud hosting.** Use any service that gives a **direct HTTPS link to the .mp3 file itself** (the link must start the audio when opened on its own). Share pages from Google Drive or Dropbox are web pages, not audio files, and will not work. Then open `script.js`, find the line at the top

```js
musicUrl: 'assets/audio/sacred-background.mp3',
```

and replace it with your link, e.g. `musicUrl: 'https://your-host.example/track.mp3',`. This is the **only place** the music location is set.

### How the music behaves
- Never plays by itself. It starts only when a visitor taps **Open invitation** (or the player's ON switch). **Continue without music** opens the site silent.
- One audio player for the whole page: continues while scrolling and when the language is changed, pauses when the visitor leaves the tab and resumes on return (unless they switched it off).
- Play/pause, ON/OFF switch, volume slider, 3-second fade-in, 1.2-second fade-out; the player shows Playing / Paused / Music off / Music unavailable in the chosen language.
- If the file is missing or the network fails, the player says "Music unavailable" and the invitation keeps working.
- **iPhone/iPad:** Apple does not allow web pages to change volume, so on iPhone the volume slider is hidden and the fades are skipped; visitors use the phone's volume buttons.

## 4. Please confirm before you share the link

I kept every word you supplied. These items need your decision or a native check:

1. **Welcome-screen image.** The first image you sent is a cartoon-style illustration, not a photograph, which conflicts with your own "no cartoon-style illustrations" rule. I used it because you supplied it for that slot. Tell me if you would rather use a real photograph there.
2. **Bible quotation.** The Malayalam quote starts with "ഇതു നിനക്ക് അടയാളമായിരിക്കും" ("This shall be a sign for you"), a sentence that is *not* in the approved English quotation. The two are therefore not word-for-word equivalents. I kept both exactly as supplied.
3. **"മാർത്ത് മറിയം".** Kept as you wrote it. Many churches write this name as "മർത്തമറിയം". Please confirm your parish's spelling.
4. **Malayalam I wrote** (not in your text). Please have a native speaker read: welcome title *ഒരു വിശുദ്ധ വിളി*; *ശുശ്രൂഷയുടെ ജീവിതം* ("A Life of Service"); *ക്ഷണപത്രം തുറക്കുക* (Open invitation); *സംഗീതമില്ലാതെ തുടരുക* (Continue without music); section headings and labels (*മുഖ്യ കാർമികൻ*, *ശേഷിക്കുന്ന സമയം*, *ഒറ്റ നോട്ടത്തിൽ* …); music-player words; the closing prayer; the completed-event message.
5. **Closing prayer** (English and Malayalam) is my own short wording; you did not supply one. Replace or approve it. It is in `index.html`, the `id="prayer"` section.
6. **After the event** the countdown shows: "The sacred celebration has begun. Thank you for your prayers." / *തിരുക്കർമ്മങ്ങൾ ആരംഭിച്ചിരിക്കുന്നു. നിങ്ങളുടെ പ്രാർത്ഥനകൾക്ക് നന്ദി.*
7. **Link preview on WhatsApp.** A preview picture needs the full web address of your finished site. Once you know it, add this line inside `<head>` in `index.html`: `<meta property="og:image" content="https://<your-username>.github.io/Ordination/assets/images/church.jpg">`

## 5. Editing text later
Every text has two attributes on the same element, for example
`<h2 data-en="Ordination Details" data-ml="തിരുക്കർമ്മ വിവരങ്ങൾ">`.
Edit the English in `data-en` (and the visible English between the tags) and the Malayalam in `data-ml`. Only one language is ever in the page at a time. Keep the colours to the five approved values listed at the top of `style.css`.

## 6. What was tested, and what was not

Tested in headless Chromium (desktop and phone-sized screens 320 px – 1440 px wide, plus a sideways phone):
- English mode contains no Malayalam and Malayalam mode contains no English (text, image descriptions, labels, page title), apart from the language switch itself; every text has both versions; the language persists on reload and while scrolling.
- Wording of names, date, time, venue, bishop and both invitation texts matches what you supplied; the map link is exact on both the photograph and the button.
- Countdown: values checked against an independent calculation, ticks every second, same result for visitors in other time zones, completed message appears at 09:15 AM IST in both languages.
- Music (using a temporary test tone, **not** a real track): no request or sound before a tap, starts after Open, fade-in, play/pause, volume, ON/OFF, tab-hidden pause/resume, one audio element, missing file / wrong file / network failure handled, iPhone-style read-only volume simulated.
- Photographs: the three originals are byte-for-byte unchanged, shown at their true aspect ratio, below-the-fold ones lazy-loaded; slideshow crossfades and pauses when off-screen or with reduced-motion; no horizontal scrolling at any tested size; only the five palette colours are used; nothing blinks or loops.

**Not tested:** a real iPhone or Android phone, Safari, a real music file from Mixkit or the cloud, and your live GitHub Pages address. Please open the published site on your own phone, tap **Open invitation**, and listen before sharing.

## 7. Fonts
Cormorant Garamond and Noto Sans/Serif Malayalam are open-source (SIL Open Font License) and are hosted inside `assets/fonts`, so visitors' phones never contact Google.
