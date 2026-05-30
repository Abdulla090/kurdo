<div align="center">

# 🎮 سەرکێشییەکانی کوردۆ
### **Super Kurdo Adventure**

*A retro-style Kurdish platformer — stomp enemies, dodge spikes, ride moving platforms, and conquer 7 brutal levels!*

[![Live Demo](https://img.shields.io/badge/▶%20Play%20Now-Live%20Demo-brightgreen?style=for-the-badge)](https://kurdo.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Abdulla090%2Fkurdo-181717?style=for-the-badge&logo=github)](https://github.com/Abdulla090/kurdo)
[![Built with Vite](https://img.shields.io/badge/Built%20with-Vite%205-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev)

</div>

---

## 🖼️ Screenshots

<div align="center">

### Gameplay
![Gameplay Screenshot](public/screenshot_gameplay.png)

### Level Select
![Level Select Screenshot](public/screenshot_levels.png)

</div>

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌍 **3 Languages** | Kurdish Sorani (default), English, Japanese |
| 🔢 **Arabic Numerals** | Score, coins & timer shown in Kurdish Arabic style (٠١٢٣٤٥٦٧٨٩) |
| 🦸 **3 Playable Heroes** | Leaf (classic), Kurdish Warrior (female), Saladin (Ayyubid) |
| 🗺️ **7 Levels** | From beginner hills to mind-breaking chaos |
| ☁️ **Moving Platforms** | Horizontal, vertical, and dual-opposition platforms |
| ☠️ **Falling Spikes** | Proximity-triggered ceiling spike traps |
| 🧠 **Troll Mechanics** | Fake floors, invisible blocks, jumping troll gems |
| 🌟 **Power-ups** | Star (invincibility), 1-UP, Gem (bonus score) |
| 📺 **Retro Aesthetic** | CRT scanlines, vignette, pixel font, chiptune SFX |
| 📱 **Mobile Support** | Touch D-pad controls for phones & tablets |
| 🔲 **Fullscreen** | Native fullscreen with pseudo-fullscreen fallback |

---

## 🗺️ Level Guide

| # | Name (Kurdish) | Name (EN) | Difficulty | Highlights |
|---|---|---|---|---|
| 1 | گەڵاکانی گیای | The Hills | ⭐ | Intro run, learn the basics |
| 2 | دارستانی قووڵ | The Forest | ⭐⭐ | First pits, enemy patterns |
| 3 | قەڵای ئەییووبی | Citadel Peak | ⭐⭐⭐ | Ayyubid fortress gauntlet |
| 4 | گڕۆپی هۆش | Mind-Bender | ⭐⭐⭐🃏 | Fake floors, troll gem, falling spikes, invisible blocks |
| 5 | فوریەی قەڵا | Citadel Fury | ⭐⭐⭐⭐ | Pure skill — moving platforms, no tricks |
| 6 | ڕووداوی قەڵا | **Fortress Rush** | ⭐⭐⭐⭐½ | Faster platforms, falling spikes, dense enemies |
| 7 | کۆتایی هۆش | **Mind's End** | ⭐⭐⭐⭐⭐ 💀 | ALL mechanics at once. Are you ready? |

---

## 🕹️ Controls

| Key | Action |
|---|---|
| `← →` / `A D` | Move |
| `Space` / `↑` / `W` | Jump (hold for higher jump) |
| `Shift` | Dash / Run |
| `J` / `X` / `F` | Attack (shoot spark) |
| `P` / `Escape` | Pause |
| `M` | Mute / Unmute |

> **Mobile?** Tap the on-screen D-pad — it auto-detects touch devices.

---

## 🎭 Heroes

<table>
<tr>
<td align="center" width="33%">
<b>🍃 Leaf</b><br/>
The classic hero.<br/>
Nimble and reliable.
</td>
<td align="center" width="33%">
<b>⚔️ Kurdish Warrior</b><br/>
Female fighter.<br/>
Strong and fierce.
</td>
<td align="center" width="33%">
<b>🏰 Saladin (Salahadin)</b><br/>
Ayyubid legend.<br/>
Full pixel-art animation set.
</td>
</tr>
</table>

---

## 🛠️ Tech Stack

```
Frontend   React 18 + Vite 5
Canvas     HTML5 Canvas API (pure, no WebGL)
Styling    Vanilla CSS — glassmorphism, scanlines, animations
Audio      Web Audio API — procedural chiptune SFX (no files needed)
Levels     Modular level files (src/levels/level1-7.js)
State      React hooks + useRef for zero-lag game loop
Build      Vite (204 KB gzipped JS, ~7.5 KB CSS)
Deploy     Vercel (automatic CI/CD from GitHub)
```

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/Abdulla090/kurdo.git
cd kurdo

# Install dependencies
npm install

# Start dev server
npm run dev

# Open http://localhost:5173
```

### Production build

```bash
npm run build
# Output goes to /dist — ready to deploy anywhere
```

---

## 📁 Project Structure

```
superkurdo/
├── public/
│   ├── salahadin_mcp/      # Saladin character sprite sheets
│   └── screenshot_*.png    # README screenshots
├── src/
│   ├── components/
│   │   ├── GameCanvas.jsx  # Main game engine (canvas loop, physics, rendering)
│   │   ├── TitleScreen.jsx # Menu, level/hero selection
│   │   ├── HUD.jsx         # In-game heads-up display
│   │   └── Overlays.jsx    # Pause, win, game-over screens
│   ├── levels/
│   │   ├── index.js        # Level registry
│   │   ├── level1.js       # The Hills
│   │   ├── level2.js       # The Forest
│   │   ├── level3.js       # Citadel Peak
│   │   ├── level4.js       # Mind-Bender (troll level)
│   │   ├── level5.js       # Citadel Fury
│   │   ├── level6.js       # Fortress Rush
│   │   └── level7.js       # Mind's End
│   └── App.jsx             # Root — state, translations, keyboard, fullscreen
└── index.html
```

---

## 🌐 Deployment

The game is deployed on **Vercel** with automatic CI/CD:

1. Every push to `main` triggers a new Vercel deployment
2. No build step needed on your end — Vercel runs `npm run build` automatically
3. Live at: **[kurdo.vercel.app](https://kurdo.vercel.app)**

---

## 🏆 Tips for Hard Levels

> **Level 4 (Mind-Bender)**  
> Don't trust floors. Some tiles look solid but aren't. Watch out for the gem that jumps away — it's a trap!

> **Level 5 (Citadel Fury)**  
> All about timing. Wait for the platform to be within 1-2 tiles before jumping. Vertical platforms: wait until they're near the ground.

> **Level 6 (Fortress Rush)**  
> Platforms are narrower and faster. Sprint through falling spike zones — stopping is worse than getting hit.

> **Level 7 (Mind's End)** 💀  
> Every mechanic at full speed. Fake tiles + troll gem + opposing platforms + 7 falling spikes. Good luck.

---

## 📜 License

MIT — free to use, remix, and share.

---

<div align="center">

Made with ❤️ for Kurdish culture and retro gaming fans everywhere.

**[▶ Play Now](https://kurdo.vercel.app)** · **[GitHub](https://github.com/Abdulla090/kurdo)**

</div>
