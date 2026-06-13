# AgriLink Premium UI Design Specification

This document defines the visual language, typography, color system, and layout directives for upgrading AgriLink into an elegant, professional, responsive agricultural marketplace tailored to appeal to UI designers and global users.

---

## 🎨 Color System (Obsidian Glass & Aero Green)

We move away from plain greens/blues to a high-contrast, modern obsidian and slate palette accented by vibrant botanical greens.

### Primary Palette (Sleek Obsidian & Slates)
- **Background (Obsidian Dark)**: `HSL(222, 47%, 6%)` (Hex `#070A13`)
- **Card Background (Obsidian Slate)**: `HSL(222, 47%, 11%)` (Hex `#0B1329` / semi-transparent `rgba(11, 19, 41, 0.7)`)
- **Border Outline (Midnight Glass)**: `HSL(222, 30%, 18%)` (Hex `#1F2E54` / semi-transparent `rgba(31, 46, 84, 0.4)`)
- **Text Primary**: `HSL(210, 40%, 98%)` (Hex `#F8FAFC`)
- **Text Secondary**: `HSL(215, 20%, 65%)` (Hex `#94A3B8`)

### Accent Palette (Aero Botanical Greens)
- **Brand Green (Aero Emerald)**: `HSL(142, 76%, 36%)` (Hex `#059669`)
- **Brand Green Glow (Mint Aurora)**: `HSL(150, 100%, 40%)` (Hex `#00E676`)
- **Green Accent (Soft Forest)**: `HSL(142, 70%, 15%)` (Hex `#0F2F1D`)

### Functional Palette
- **Pending/Bids (Solar Amber)**: `HSL(38, 92%, 50%)` (Hex `#D97706`)
- **Error/High Alert (Rose Red)**: `HSL(350, 89%, 60%)` (Hex `#E11D48`)

---

## ✍️ Typography & Layout System

- **Fonts**: Primary font is **Outfit** or **Inter** loaded via Google Fonts. Fallback to standard system sans-serif.
- **Font Weights**: Titles are Semibold/Bold (`600`/`700`), Body text is Medium/Regular (`500`/`400`), status labels use tracking-wider uppercase Semibold.
- **Container Structure**:
  - Max page width: `max-w-7xl` (`1280px`)
  - Internal padding: `p-4 sm:p-6 lg:p-8`
  - Grid: Dynamic grid utilizing `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` depending on viewport size.

---

## 🪟 Obsidian Glass System (Glassmorphism UI Rules)

To make pages look elegant, cards and panels use a glass overlay effect:
- **Card Styling**:
  ```css
  background: rgba(11, 19, 41, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  border-radius: 1rem; /* 16px */
  ```
- **Glow Effects**: Items in hover states acquire a subtle green shadow halo (`box-shadow: 0 0 15px rgba(16, 185, 129, 0.15)`).

---

## 📱 Component Design Directives

### 1. Global Navigation Sidebar
- **Layout**: Fixed vertical panel on desktop (`w-64`), collapsing into an elegant bottom navigation bar on mobile viewports for optimal reachability.
- **Visuals**: Dark glass look with solid border divide. Active items feature a vertical mint pill indicator on the left side and a glowing font weight shift.

### 2. Header Status Bar
- **Visuals**: Translucent glass bar (`backdrop-blur-md bg-opacity-70`) fixed at the top. Contains clean notifications badges and an avatar with a green pulse dot indicating active WebSocket connections.

### 3. Grid Listings Cards
- **Structure**: Aspect ratio images (`aspect-video`) with absolute positioned category tags (e.g. Grain, Vegetable) using fine rounded pill-badges.
- **Details**: Hovering over a card triggers a slight upward translation (`transform -translate-y-1`) and a transition of the card's border to the accent green color.

### 4. Chat & Bids Dashboard Panels
- **Structure**: Sleek dual-column layout. Left column lists active sessions; right column contains chat logs.
- **Aesthetics**: Messages bubble style uses deep Obsidian for incoming (`rgba(17, 24, 39, 0.8)`) and Brand Green for outgoing messages.
