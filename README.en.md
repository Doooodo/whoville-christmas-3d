# Whoville Christmas 3D Plaza & Mini-Games

[한국어](README.md) | English

A 3D Christmas plaza and three mini-games you can play right in your browser.
It includes 99 3D models from the
[Kenney Holiday Kit](https://kenney.nl/assets/holiday-kit) and 167 3D models from
[Kenney Fantasy Town Kit 2.0](https://kenney.nl/assets/fantasy-town-kit) — **266 Kenney `.glb` models** in total —
and `index.html` together with the mini-game pages load them with `THREE.GLTFLoader` to build the snowy night plaza and town.

- **Play (GitHub Pages):** https://doooodo.github.io/whoville-christmas-3d/?v=7d9b4e0
- **Main file:** [`index.html`](./index.html) — runs as a single file and loads Three.js r128 and Tailwind CSS from CDN.
- **Mini-game pages:** [`stealth.html`](./stealth.html) · [`dodge.html`](./dodge.html) · [`stack.html`](./stack.html)

## Plaza Highlights

- **Kenney 3D `.glb` models** — 14 storybook-style town buildings assembled from Fantasy Town Kit parts, Holiday Kit cabins and decorations, a giant tree (`tree-decorated-snow.glb`), street lanterns (`lantern.glb`), snowmen, reindeer and sleighs, gift boxes, a windmill, a fountain, market stalls, a candy-cane path, nutcrackers, and a gingerbread brother and sister
- **3 playable characters and 4 motions** — switch instantly between **Elf → Santa → Grinch** with the `캐릭터` button at the top, and use the motion panel on the left to **wave (👋) · dance (💃) · lie down (🛌) · sit (🪑)**. Each character has its own walking animation for arms and legs, and leaves footprints in the snow.
- **Camera — quarter view & first-person** — drag to rotate up, down, left, and right (from a low angle to a bird's-eye view from the sky), pinch or use the mouse wheel to zoom in and out, and press the `👁️ 1인칭` button at the top to switch between your character's eye level and the quarter view. You can invert the left/right and up/down controls from `🎥 1인칭 시점 방향` in the menu, and buildings and trees that block your view automatically become semi-transparent.
- **Mini Christmas train** — a 5-car train (locomotive · tender · gift wagon · log wagon · passenger car) circles continuously along the circular rail around the central tree, puffing white steam.
- **Winter night atmosphere and sky events** — falling snow, starlight, warm light in the windows, chimney smoke, a bonfire, twinkling lights, and the GAME ZONE arch gate. When you lie down (🛌) or look up at the sky, the aurora, Christmas constellations, shooting stars, and Santa's sleigh appear.
- **👥 Live Plaza Multiplayer & 💬 Speech-Bubble Chat** — friends who open the same link show up together in the 3D plaza in real time. Use the top `🟢 N online` button to change your plaza nickname (up to 12 characters), see who is online with their distance (m), and press `📍 Meet` to teleport right next to a friend. The `💬` button at the bottom right lets you send quick chat (👋 Hi! · 🎄 Merry Christmas! · 📸 Let's take a photo! · 🎮 Let's play! · ❤️) or type your own message (up to 36 characters) to pop a speech bubble above your character's head. It works as a guest or with Google sign-in, and your avatar, position, motion (wave · dance · lie down · sit), and speech bubble sync live through Firebase (Firestore).
- **⛲ Wishing Fountain & 🪵 Tree Wish Board** — near the fountain, press `F` (or the on-screen guide button) to write a wish **without signing in** and launch fireworks into the sky. At the tree board next to it, browse everyone's wishes, give them a heart, or send them up into the sky again; the board, game rankings, and live plaza presence sync in real time through Firebase (Firestore). Wishes left after signing in with `🔑 로그인` (Google) can be deleted by their author.
- **🔥 Bonfire · 🎪 Market Stalls · 💬 Plaza Friends** — at the bonfire, burn this year's worries and let them float away as golden star dust (nothing is saved anywhere); the three stalls offer **☕ Hot Chocolate** (20 seconds of speed up + golden footprints) · **🥠 Fortune Cookie** (year-end fortune) · **🎇 Sparkler** (20 seconds of mini hand fireworks). Talk to Rudolph, the Gingerbread Man, and the Nutcracker Soldier with `F`.
- **📸 Photo Mode** — press the `📸 포토` button at the top or the `P` key to hide the UI and save the 3D screen as a PNG.
- **🎵 Carol BGM** — the plaza and mini-games share `audio/whoville-carol.mp3`. It starts playing after your first touch or click, and you can turn it on or off from `🎵 배경 음악` in the top menu (the setting is saved); each mini-game also has its own toggle.
- **🌐 Korean · English** — switch the plaza and mini-game UI language from the top menu.
- **SEO meta tags** — includes Open Graph, Twitter Card, and JSON-LD structured data.

## Controls

| Input | Action |
| --- | --- |
| `WASD` / arrow keys / mobile joystick | Move |
| Drag on screen | Rotate the view (low angle to looking down from the sky) |
| Two-finger pinch / mouse wheel | Zoom in · zoom out |
| Top `👁️ 1인칭` button | Switch between quarter view ↔ first-person view |
| Top `캐릭터` button | Switch between Elf · Santa · Grinch |
| Top `🟢 N online` button | Live friends list · change your plaza nickname · `📍 Meet` teleport next to a friend |
| Left motion panel | Wave · Dance · Lie down · Sit |
| `F` / `Space` (guide button) | Make a wish at the fountain · open the tree wish board · bonfire · market stalls · talk to NPCs · enter a portal · Hall of Fame kiosk |
| Bottom-right `💬` button | Speech-bubble chat above your head (quick chat · up to 36 characters) |
| Top `📸 포토` / `P` | Photo mode (hides the UI · snap and save · exit with `Esc`) |
| Top `⚙️ 메뉴` | Google sign-in, language (한국어/English), background music toggle, 1st-person look inversion (X/Y), photo mode, plaza guide |

## GAME ZONE Mini-Games (3)

| Page | Description |
| --- | --- |
| [`stealth.html`](./stealth.html) | 🌙 **Winter Night Aerial Maze Stealth Mission** — Santa mode (deliver gifts secretly) and Grinch mode (steal + sleigh settlement), 5-minute time attack with Lv.1–5 alerts, snowball sound lure (`E`), and sneaking (`Shift`) |
| [`dodge.html`](./dodge.html) | 🍪 **Gingerbread Snowball Avalanche Run 3D** — an endlessly accelerating snowfield run where you dodge snowballs and ice balls and collect gingerbread men, candy canes, and golden star cookies |
| [`stack.html`](./stack.html) | 🎁 **Gift Box Sky Stacking 3D** — timing-based stacking, a golden gift box every 10 floors (2× bonus), and a journey from the village → clouds → aurora → space |

You can enter each mini-game through a GAME ZONE portal in the plaza, and the `🏆 명예의 전당` (Hall of Fame) kiosk in the plaza shows the live TOP rankings of all three games at a glance when you press `F`.

## Running Locally

If you open the HTML file directly with `file://`, the `.glb` models cannot load because of browser security (CORS). Open it through the GitHub Pages URL above, or start a local server in the repository folder as shown below.

```bash
npm install
npm run dev   # http://localhost:3000
```

`server.js` (Express) serves `/api/models-bundle` (bundled `.glb` delivery per page), `/firebase-applet-config.json`, and the `/stealth` · `/dodge` · `/stack` routes locally. On static hosting without the bundle API, like GitHub Pages, a 404 on `/api/models-bundle` automatically falls back to loading the individual `.glb` files, so everything works normally.

## Project Structure

```
.
├── index.html                    # Whoville Christmas 3D plaza (GitHub Pages main page)
├── stealth.html                  # Mini-game 1 · Winter Night Aerial Maze Stealth Mission
├── dodge.html                    # Mini-game 2 · Gingerbread Snowball Avalanche Run 3D
├── stack.html                    # Mini-game 3 · Gift Box Sky Stacking 3D
├── server.js                     # Express server for local testing (npm run dev)
├── package.json
├── firebase-applet-config.json   # Firebase (Google sign-in · live wish board/rankings · plaza presence/chat) config
├── firebase-blueprint.json       # Firestore data model definition (wishes · scores · plaza presence)
├── firestore.rules               # Firestore security rules
├── audio/
│   └── whoville-carol.mp3        # Carol BGM shared by the plaza and mini-games
├── models/                       # 99 Kenney Holiday Kit 2.0 GLB models (Christmas · winter)
│   ├── *.glb                     #   (+ character models santa.glb · grinch.glb)
│   ├── Textures/colormap.png     # Shared texture for Kenney models
│   ├── LICENSE-Kenney.txt        # Full Kenney license text
│   └── fantasy-town/             # 167 Kenney Fantasy Town Kit 2.0 GLB models (medieval fantasy town)
│       ├── *.glb
│       ├── Textures/colormap.png # Shared texture for the Fantasy Town pack
│       └── LICENSE-Kenney.txt
├── README.md                     # Korean README
└── README.en.md                  # English README
```

## Using the `models/` Folder

Every `.glb` file in `models/` can be loaded directly with Three.js's `GLTFLoader`. `index.html` and the mini-game pages load models the same way, and when the same model is placed in several spots they load the original once and reuse it with `clone()`.

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('./models/tree-decorated-snow.glb', (gltf) => {
  scene.add(gltf.scene);
});

// Fantasy Town Kit models are under models/fantasy-town/
loader.load('./models/fantasy-town/windmill.glb', (gltf) => {
  scene.add(gltf.scene);
});
```

### Holiday Kit Models (99 · `models/`)

| Type | Example files |
| --- | --- |
| Christmas trees | `tree.glb`, `tree-snow-a.glb`, `tree-decorated.glb`, `tree-decorated-snow.glb` |
| Cabins · log cabin parts | `cabin-wall.glb`, `cabin-roof.glb`, `cabin-door-rotate.glb`, `cabin-window-a.glb`, and other `cabin-*.glb` files |
| Train · rails | `train-locomotive.glb`, `train-tender.glb`, `train-wagon.glb`, `train-wagon-flat.glb`, `train-wagon-logs.glb`, `trainset-rail-detailed-straight.glb`, and other train/rail files |
| Gift boxes | `present-a-cube.glb`, `present-b-round.glb`, and other `present-*.glb` files |
| Decorations · props | `snowman.glb`, `reindeer.glb`, `sled.glb`, `nutcracker.glb`, `wreath.glb`, `candy-cane-red.glb`, `gingerbread-man.glb`, `lantern.glb` |
| Snow · ground tiles | `snow-pile.glb`, `snow-flat.glb`, `floor-wood-snow.glb`, `floor-stone.glb` |
| Other holiday props | `hanukkah-menorah.glb`, `kwanzaa-kinara.glb`, `festivus-pole.glb` |

### Fantasy Town Kit 2.0 Models (167 · `models/fantasy-town/`)

| Type | Example files |
| --- | --- |
| Castle walls · house wall parts | `wall.glb`, `wall-door.glb`, `wall-window-shutters.glb`, `wall-wood.glb`, `wall-arch.glb`, `wall-corner.glb`, and other `wall-*.glb` files |
| Roof parts | `roof.glb`, `roof-gable.glb`, `roof-point.glb`, `roof-window.glb`, `roof-corner.glb`, and other `roof-*.glb` files |
| Stairs | `stairs-stone.glb`, `stairs-wood.glb`, `stairs-full.glb`, and other stairs files |
| Roads · plaza paving | `road.glb`, `road-bend.glb`, `road-corner.glb`, `road-curb.glb`, and other `road-*.glb` files |
| Fountains | `fountain-round.glb`, `fountain-square.glb`, `fountain-center.glb`, and other `fountain-*.glb` files |
| Buildings · structures | `windmill.glb`, `watermill.glb`, `watermill-wide.glb`, `wheel.glb`, `cart.glb`, `cart-high.glb` |
| Market · props | `stall.glb`, `stall-red.glb`, `stall-green.glb`, `stall-bench.glb`, `banner-red.glb`, `banner-green.glb`, `lantern.glb`, `planks.glb`, `fence.glb`, `fence-gate.glb` |
| Nature | `tree.glb`, `tree-high.glb`, `tree-crooked.glb`, `hedge.glb`, `rock-large.glb`, `rock-small.glb` |

> Note: `index.html` and the mini-game pages load `.glb` files from `models/` directly with `THREE.GLTFLoader` to build their scenes. The local `server.js` bundles and serves them in one request via `/api/models-bundle`, while static hosting automatically falls back to loading the individual `.glb` files.

## License

- **Kenney Holiday Kit (2.0)** — CC0 1.0 (Creative Commons Zero)
  - Free for personal, educational, and commercial use; attribution is not required (recommended: `Kenney` or `www.kenney.nl`).
  - Full license text: [`models/LICENSE-Kenney.txt`](./models/LICENSE-Kenney.txt)
  - Source: https://kenney.nl/assets/holiday-kit
- **Kenney Fantasy Town Kit (2.0)** — CC0 1.0 (Creative Commons Zero)
  - Free for personal, educational, and commercial use; attribution is not required (recommended: `Kenney` or `www.kenney.nl`).
  - Full license text: [`models/fantasy-town/LICENSE-Kenney.txt`](./models/fantasy-town/LICENSE-Kenney.txt)
  - Source: https://kenney.nl/assets/fantasy-town-kit
- **Three.js** — MIT License (loaded from CDN)
