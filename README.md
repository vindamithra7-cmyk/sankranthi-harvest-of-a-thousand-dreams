# Sankranthi: The Harvest of a Thousand Dreams

> **Grow a farm. Bring a village to life. Celebrate together.**

A connected, explorable **3D Andhra Pradesh Sankranthi village life & farming simulation** built for the Round 2 Festival-Based Game Development Competition using **React**, **Vite**, **Three.js**, **React Three Fiber**, **Zustand**, and **Web Audio API**.

---

## Story & Cultural Concept

You return after many years to **Chintalapalle**, your grandparents' quiet Andhra village. The farms are overgrown, the market stalls sit nearly empty, and the old Sankranthi traditions are fading. Your grandfather (**Thathayya**) welcomes you with a challenge:

> *"Ee bhoomi ki malli jeevam poyyi... ee Sankranthi mana oorantha kalisi jarupukundham."*

There is no evil villain—your challenge comes from **soil vitality, watering balance, weather changes, pests, smart market decisions, and bringing the village community together**.

**Your actions build the village. Your farming creates the resources. Your achievements create the Sankranthi celebration.**

---

## Key Features

### Connected 3D Village (`Chintalapalle`)
Explore one continuous, colorful, stylized 3D Telugu village featuring:
- **Player's Farmland** — 12 expandable crop plots, stone well & irrigation channels, storage shed, cattle area, and Thathayya's tiled-roof house.
- **Village Market & Shops** — 4 colorful buyer stalls, Lakshmi's Seed & Tool Shop, and the Community Pongal Kitchen pavilion.
- **Muggu Street** — Traditional Telugu tiled-roof houses with painted verandas where muggulu bloom as traditions return.
- **Temple & Festival Grounds** — Sri Rama Temple with tiered golden gopuram, Festival Mandapam, Bhogi ceremonial bonfire pit, Gangireddu parade track, and Balu's Kite Meadow.
- **Godavari-inspired River** — Flowing waterway, arched wooden bridge, lush northern paddy fields, bullock carts, coconut & mango trees, and sugarcane patches.

### Complete Farming System
Core loop: **PREPARE → PLANT → WATER → PROTECT → HARVEST → SELL → UPGRADE → CELEBRATE**
- **Soil Management**: Moisture, nutrients, soil quality, and weeds on every plot with plough/hoe, irrigation gates, well refills, and organic compost.
- **6 Data-Driven Andhra Crops** (4 visible 3D growth stages each):
  - Paddy (*Vari*), Maize (*Mokkajonna*), Tomato, Groundnut (*Verusenaga*), Chilli (*Mirapa*), and Sugarcane (*Cheruku*).
- **Weather & Sunlight**: Warm Sun, Harvest Breeze, Soft Clouds, and Gentle Rain (with 3D rain particles and evaporation effects).
- **Visual Health Indicators**: Green (healthy), Yellow (needs attention), Red (critical / pest alert).
- **Pest Detective**: Inspect damaged crops, review visual clues, identify **Leaf Aphids**, **Stem Borer**, or **Leaf Spot Blight**, and heal them naturally with **Ladybugs**, **Neem Oil**, **Compost Tonic**, or hand pruning.
- **Harvest Quality Grades**: **Bronze**, **Silver**, and **Gold** based on care, health, soil quality, and harvest timing.

### Interactive Market & Economy
- **5 Distinct Buyers**: Vegetable Seller (Raju), Sweet Shop, Godavari Tiffin Hotel, Sankranthi Organiser, and Village Families (bonus Village Hearts!).
- **Dynamic Market Events**: High-demand surges and oversupply shifts every day.
- **Special & Bulk Orders**, price comparisons, seed shop, watering/plough/irrigation/granary upgrades, farm expansions, and 6 placeable village decorations.

### Playable Sankranthi Festival Mini-Games
1. **Muggu Master** — Dot-grid rangoli canvas with 3 patterns (*Subha Lotus Star*, *Sankranthi Diamond*, *Surya Chakra*), rotation, 7 colors, placeable marigold **Gobbemmalu**, and creative **Free-Draw Mode**.
2. **Kite Championship** — Real-time HTML5 Canvas kite-flying game with wind gusts, string tension bar, floating festival tokens, treetop/roof hazards, and 3 unlockable kite models (*Mayura Classic*, *Surya Gold*, *Kalamkari Royal*).
3. **Pongal Challenge** — Interactive cooking game linked to your farm harvest inventory (rice, sugarcane jaggery, farm milk), ordered ingredients, heat slider, and precision overflow timing.
4. **Additional Cultural Activities**:
   - **Bhogi Courtyard Ritual** (safe, eco-friendly ceremonial bonfire preparation)
   - **Gangireddu Parade & Rhythm** (decorate Dudu Basavanna & hit Dappu/Bells/Flute beats)
   - **Rooster Star Parade** (harmless colorful showmanship & styling — zero animal fighting!)

### Living Village Transformation & 5-Chapter Campaign
Three live community indicators visually transform the 3D village:
- **Prosperity** — Fills market stalls with produce, turns northern fields golden, unlocks farm plots.
- **Tradition** — Adds mango-leaf & marigold toranams, street muggulu, glowing clay diyas, bunting flags, soaring kites, and the grand temple mandapam arch.
- **Togetherness** — Brings more villagers out to the festival grounds and launches the parading Gangireddu unit.

Complete **5 Story Chapters**, **6 Villager Side Quests**, **Daily Requests**, **Collection Books** (Crops, Muggulu, Kites, Souvenirs), **Photo Mode** (with PNG download), and **multiple celebration endings** based on your village pillars!

### Procedural Web Audio Engine
100% original synthesized Web Audio API audio (zero broken external MP3 links):
- Andhra-inspired flute melody & soft dappu rhythm
- Distant birdsong ambience
- Farming SFX (plough, plant, water splash, harvest chime)
- Market coin clinks, bells, dappu beats, and celebration fanfare
- Full volume sliders & mute toggle in Settings

---

## Controls

| Action | Desktop | Mobile |
|---|---|---|
| Move | `WASD` / Arrow Keys | On-screen Joystick |
| Run | Hold `Shift` | — |
| Rotate Camera | Mouse Drag | Touch Drag |
| Zoom Camera | Scroll Wheel | — |
| Interact / Talk | `E` or Click | Tap **ACT** Button |
| Use Tool on Plot | Left Click Plot or `E` | Tap Plot / **ACT** |
| Select Tools | `1`–`6` | Toolbar Buttons |
| Village Map (Fast Travel) | `M` | Map Mini-Map |
| Quest Journal | `J` | Scroll Icon |
| Inventory & Collection | `I` | Backpack Icon |
| Pause / Close | `Esc` | Pause Icon |

---

## Project Architecture

```text
src/
  audio/          # Procedural Web Audio API music & sound effects
  characters/     # Playable animated farmer + NPCs, cattle, rooster, Gangireddu
  components/     # ErrorBoundary + R3F GameCanvas & camera controller
  data/           # Data-driven crops, pests, village layout, market, chapters, minigames, upgrades, quests
  farming/        # 3D CropPlot & 4-stage CropMesh for all 6 Andhra crops
  hooks/          # Unified keyboard/touch controls & simulation/auto-save loop
  minigames/      # Muggu Master, Kite Championship, Pongal Challenge, Bhogi, Gangireddu, Rooster Parade
  scenes/         # VillageWorld, FarmArea, MarketArea, VillageHouses, FestivalGrounds, EnvironmentProps
  systems/        # Zustand gameStore, saveSystem (LocalStorage), farmingLogic, economyLogic, livingVillage
  ui/             # MainMenu, HUD, MobileControls, Market, Journal, Inventory, Map, PestDetective, VictoryEnding
  utils/          # Procedural canvas textures & circle-vs-AABB collision solver
  village/        # LivingDecorations (toranams, muggulu, diyas, flags, kites, celebration petals)
```

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested on Node 26)
- npm 9+

### Install & Run Locally

```bash
npm install
npm run dev
```

Open the local Vite URL printed in your terminal.

### Production Build & Preview

```bash
npm run build
npm run preview
```

The Vite configuration uses `base: './'` so `dist/` deploys cleanly to **GitHub Pages**, **Netlify**, **Vercel**, or any static host without broken paths.

---

## Asset Credits & License

- All **3D meshes, textures, animations, UI graphics, and audio** are **procedurally generated** in code (Three.js, HTML5 Canvas, SVG, and Web Audio API) specifically for this project.
- Icons: [Lucide React](https://lucide.dev/)
- Fonts: Google Fonts (*Fraunces* & *Plus Jakarta Sans*) with graceful system fallbacks.
- License: **MIT** — see [LICENSE](LICENSE).
