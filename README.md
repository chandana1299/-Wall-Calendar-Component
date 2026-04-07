# 🗓️ Wall Calendar Component

A polished, interactive React calendar component with a physical wall calendar aesthetic.

## ✨ Features

- **Wall Calendar Aesthetic** — Prominent hero image for each month, binding rings, parchment textures, and layered paper shadows create a tactile feel
- **Day Range Selector** — Click to pick a start date, hover to preview, click again to set the end. Clear visual states for start, end, and in-between days
- **Integrated Notes** — Two-tab notes panel: monthly memos and per-date/range annotations. All notes persist via `localStorage`
- **Fully Responsive** — Side-by-side panels on desktop (≥700px); stacked layout with collapsible notes drawer on mobile
- **Page-Flip Animation** — Smooth translateY animation when navigating between months
- **Holiday Markers** — US holidays highlighted with a gold dot
- **Note Indicators** — Days with saved notes show a sage-green dot
- **Seasonal Themes** — Each month has a curated Unsplash photo and season label

## 🏗️ Architecture

```
src/
├── components/
│   ├── HeroImage.js/.css       # Month photo panel with binding holes
│   ├── CalendarGrid.js/.css    # 7-col date grid with selection logic
│   ├── CalendarNav.js/.css     # Month navigation bar
│   ├── NotesPanel.js/.css      # Tabbed notes area (monthly + range)
│   ├── SelectionBar.js/.css    # Date range info strip
│   └── Extras.js/.css          # Legend bar + footer
├── hooks/
│   └── useCalendarState.js     # All calendar state + localStorage persistence
├── utils/
│   └── calendarUtils.js        # Pure helpers, constants (months, holidays, themes)
├── App.js / App.css            # Root layout (two-panel responsive)
└── index.css                   # CSS variables, global reset, animations
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

## 🎨 Design Decisions

- **Playfair Display** for the hero month name — elegant serif with strong presence
- **DM Sans** for UI — clean, legible, pairs well with the serif
- **Parchment / cream palette** (`#F5F0E8`, `#EDE6D6`) to evoke physical paper
- **Rust accent** (`#C4541A`) for selection states — warm, high contrast, distinctive
- **3-layer card shadow** simulates stacked paper sheets
- CSS variables throughout for easy theming

## 📱 Responsive Behavior

| Breakpoint | Layout |
|---|---|
| < 700px | Stacked: hero → calendar → collapsible notes |
| ≥ 700px | Side-by-side: hero image left, calendar+notes right |
| ≥ 900px | Wider hero panel (320px) |

## 🛠️ Tech Stack

- React 18 (CRA)
- Pure CSS (no CSS-in-JS, no Tailwind)
- localStorage for persistence
- Unsplash for month images
