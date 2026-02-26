# Sai Revu — 3D Portfolio

A stunning space-themed developer portfolio built with **React + Three.js**.

## ✨ Features

- 🪐 **Space Background** — Ringed gas planet, ice planet, comet, nebula clouds, twinkling star field
- 🌀 **Three.js Hero** — Animated torus knot with floating icosahedra and particle field
- 🃏 **3D Project Cards** — Each card has a live Three.js scene with orbiting geometry
- 🎮 **Draggable Skills** — Skill chips float freely; drag two together to combine them
- 🖱️ **Custom Cursor** — Glowing dot + trailing ring + rainbow comet trail
- 📥 **Resume Download** — One-click download from the nav bar
- 🌈 **Colorful Palette** — Cyan, violet, pink, amber, emerald accents throughout

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm ≥ 7

### Install & Run

```bash
npm install
npm start
```

Opens at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── App.jsx                   # Main app, all page sections
├── index.js                  # React entry point
├── index.css                 # Global styles, cursor, animations
├── data.js                   # All portfolio data & color tokens
└── components/
    ├── CustomCursor.jsx      # Rainbow trail cursor
    ├── SpaceBackground.jsx   # CSS/Canvas planets, stars, nebula
    ├── HeroCanvas.jsx        # Three.js hero scene
    ├── Nav.jsx               # Fixed navigation + resume download
    ├── ProjectCard.jsx       # 3D Three.js project cards
    ├── SkillsSection.jsx     # Draggable + combinable skill chips
    └── UI.jsx                # Shared: Section, SectionTitle, Divider
```

## 🎨 Customisation

Edit **`src/data.js`** to update:
- Your name, bio, social links
- Projects (title, description, tech stack, links)
- Skills and tools list
- Color tokens (the `C` object at the top)

## 📦 Dependencies

| Package          | Version  | Purpose              |
|------------------|----------|----------------------|
| react            | ^18.2.0  | UI framework         |
| react-dom        | ^18.2.0  | DOM rendering        |
| three            | ^0.160.0 | 3D graphics          |
| react-scripts    | 5.0.1    | CRA build tooling    |

---

Built with ❤️ by Sai Revu
