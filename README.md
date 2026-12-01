# Warehouse Master — Can You Run a Warehouse?

**Sayed Abdelghany | Supply Chain Excellence**
© All Rights Reserved | Warehouse Master Training Edition

An interactive warehouse-management training platform with individual games, team competitions, projector-ready classroom games and hands-on warehouse simulations. It is plain HTML, CSS and JavaScript: no installation, no backend, no paid services.

**Languages:** Arabic (default, right-to-left) and English. Use the **English / عربي** button in the header to switch. You can also share a link with the language set in it:
- Arabic: `https://YOUR-SITE/?lang=ar`
- English: `https://YOUR-SITE/?lang=en`

---

## 1. Project structure

```
warehouse-master/
├── index.html          Page shell: header, branding bar, script loading
├── css/
│   └── styles.css      Visual identity, layout, projector mode, RTL, responsive
├── js/
│   ├── data.js         CONTENT LIBRARY (English): questions, cases, scenarios, scenes, simulations
│   ├── lang-ar.js      ARABIC CONTENT, in the same order as data.js
│   ├── core.js         Engine: storage, settings, levels/XP, badges, timer, game screen, scoring, results
│   ├── scenes.js       Illustrated warehouse scenes (SVG) for Mistake Hunter / Spot the Mistake
│   ├── games.js        Quiz, Detective, KPI, Manager, Crisis, KPI Battle, What Would You Do,
│   │                   Fastest Answer, Who Wants to Be a Warehouse Master, Escape Challenge
│   ├── interactive.js  FIFO vs FEFO, Mistake Hunter, Spot the Mistake, Pick & Pack,
│   │                   Space Optimization, Spin the Wheel
│   ├── sims.js         Simulations: Receiving, Cycle Count, Picking, Storage, Dispatch
│   ├── i18n.js         Language engine: Arabic interface text and right-to-left layout
│   ├── effects.js      Sounds, confetti, flying points, level colour themes, lucky spin,
│   │                   level-up celebration, “Install app” button
│   └── app.js          Pages: home, categories, game setup, trainer dashboard,
│                       leaderboard, session report, profile, CSV export
├── manifest.webmanifest  Makes it installable as an app (name, icon, colours)
├── sw.js               Offline support after the first visit
├── icons/              App icons (home screen, Android, iPhone)
└── README.md
```

## Why the link doesn’t open on a phone or another computer

`http://localhost:8765` or a file like `C:\...\index.html` exists **only on the computer running it**. Other devices can’t reach it. To get one link that works everywhere, publish the folder online for free (section 3 below). It takes about 2 minutes.

Quick classroom alternative (same Wi-Fi only): run the local server (section 2), then on the phone open `http://<your-PC-IP>:8765`. Find the IP with `ipconfig`. Windows Firewall may ask you to allow Python. Use the online link for trainees at home.

## Install it as an app (phone, tablet, computer)

Once the site is published (HTTPS), open the link and:
- **Android / Chrome / Edge:** tap the **📲 Install app** button in the header, or browser menu → *Install app*.
- **iPhone / iPad (Safari):** Share button → *Add to Home Screen*.

It then opens full-screen with its own icon, like a normal app, and keeps working offline after the first visit. Updates you publish appear automatically the next time it’s opened online.

## Interaction & effects

- **Each level has its own colours:** 1 Trainee teal · 2 Operator blue · 3 Supervisor violet · 4 Manager copper · 5 Master crimson. The colours change during the game as the difficulty rises.
- **Sounds:** clicks, correct and wrong answers, last-5-seconds timer ticks, lucky spin, level-up and win fanfares. All sounds are generated in the browser, so there are no audio files. Use the 🔊 button in the header to mute.
- **Celebrations:** confetti and flying “+points” on every correct answer, 🔥 streak messages, a score bump, fireworks at the end of a game, and a full-screen celebration on level-up.
- **🎡 Lucky spin:** after 3 correct answers in a row, the player or team spins a wheel for +5 to +50 bonus points. Every player also gets one **daily lucky spin** for bonus XP on the home page.
- Trainer → *Sounds & effects*: turn sounds or visual effects off, or change after how many correct answers the lucky spin appears (0 = off).

## 2. Run it on your computer

**Option A (simplest):** double-click `index.html`. It opens in your browser and works offline.

**Option B (local web server, closest to the online version):**
```
cd warehouse-master
python -m http.server 8765
```
Then open http://localhost:8765

## 3. Publish online for free (public HTTPS link)

### Option 1: Netlify Drop (about 2 minutes, no Git needed)
1. Go to https://app.netlify.com/drop and create a free account.
2. Drag the whole **warehouse-master** folder onto the page.
3. Netlify gives you a link such as `https://warehouse-master-xyz.netlify.app`.
4. Optional: under **Site configuration → Change site name**, rename it, e.g. `warehouse-master-sayed`.
5. **To update:** open the site in Netlify → **Deploys** → drag the updated folder again.

### Option 2: GitHub Pages
1. Create a free account at https://github.com and a new **public** repository, e.g. `warehouse-master`.
2. Click **Add file → Upload files** and upload everything **inside** the `warehouse-master` folder (`index.html`, `css`, `js`, `README.md`). Click **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After 1–2 minutes your link appears: `https://YOUR-USERNAME.github.io/warehouse-master/`
5. **To update:** upload the changed files again (same names) and commit.

Both options give you a free HTTPS link that works on phones, tablets and laptops, with no domain purchase needed.

## 4. Using it in class

| Task | Where |
|---|---|
| Set team names (2–4) | Trainer → Teams, or the game setup screen |
| Choose category, game, level, mode, timer | Trainer → Quick launch, or click any game |
| Timers, points per level, penalty, speed bonus | Trainer → Timers & scoring |
| XP needed for each level; unlock everything | Trainer → Progression → Trainer override |
| Pause / reveal answer / restart / full screen / exit | Buttons on every game screen (keys: **P** pause, **F** full screen) |
| Projector mode (larger text) | Screen icon in the header, or Trainer dashboard |
| Live scores and final results | Trainer → Live team scores, Leaderboard, Session report |
| Download results | Leaderboard / Session report / Trainer → CSV |
| Start a new course group | Trainer → New training session |
| Protect the trainer dashboard | Trainer → Trainer PIN |

## 5. Adding your own questions

Open `js/data.js`. Each list explains its format at the top. For example, a multiple-choice question:

```js
[2, 'picking', 'Your question?', ['Correct answer FIRST', 'Wrong', 'Wrong', 'Wrong'], 'Why (English)', 'الشرح بالعربي'],
```

- Level: 1–5. Topic: one of the keys in `WM.TOPICS` (e.g. `receiving`, `picking`, `kpi`).
- The correct answer always goes **first**; options are shuffled automatically.
- For the Arabic version, add the translated question and options to `js/lang-ar.js` **at the same position** in the matching list. If you skip this step, the English text is shown in Arabic mode.

## 6. Implemented features (all tested)

- **21 playable games**: 5 individual, 5 team, 6 classroom, 5 simulations.
- **Content library:** 75 multiple-choice questions (15 per level), 21 true/false, 4 inventory-detective cases, 8 KPI reports, 8 FIFO/FEFO cases, 10 management scenarios, 8 crisis scenarios, 11 “What would you do?” situations, 14 fast-answer questions, a 15-step quiz ladder, a 7-room escape mission, 24 wheel challenges, 4 illustrated scenes (25 hotspots), 17 slotting products, 2 receiving deliveries, 2 dispatch plans. The cycle-count, picking and pick & pack games generate new orders every time.
- **Full Arabic version** of the interface and all content, with right-to-left layout. Key warehouse terms (FIFO, GRN, SKU, WMS, OTIF…) stay in English in brackets so trainees learn them.
- **5 levels** (Trainee → Master), XP, automatic level-up, 12 achievement badges, unlockable games (Detective L2, KPI L3, Storage L3, Dispatch L4, …), and a trainer override.
- **Working countdown timers** in every game, with pause/resume, speed bonus, configurable penalties, and difficulty-weighted points.
- **Team mode** on one shared screen: rotating turns, live scores, winner announcement.
- **Trainer dashboard**, projector mode and full-screen mode. The ownership credit stays visible on every screen, including full screen.
- **Leaderboard** with points, level, correct/incorrect answers, average response time and performance %. **Session report** shows the winning team, top individual, best category and subjects needing improvement. **CSV export** opens in Excel, including Arabic text.
- Works on desktop, laptop, tablet and mobile.

## 7. Known limitations

- **Data is saved per browser and per device** (localStorage). Trainees on their own phones each have their own scores. Team competitions run on the trainer’s screen. There is no live sync between devices.
- Clearing the browser data deletes scores. Download the CSV after each session.
- The trainer PIN is a simple classroom lock, not real security.
- **Future multi-device version:** all saving goes through `WM.Store` in `core.js` (three functions: `get`, `set`, `del`). Replacing these with a shared online database (e.g. Firebase or Supabase) is the planned upgrade path for live sessions, and the games themselves would not need to change.
