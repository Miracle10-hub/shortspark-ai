# ShortSpark AI Design System Specification

## 1. Aesthetic Goal: "Dark Premium"
A fusion of **Notion's** structured minimalism and **Apple's** high-fidelity craftsmanship. The UI should feel professional, focused, and expensive.

## 2. Color Palette
- **Background (Main):** `#0A0A0A` (Deep Charcoal/Black)
- **Background (Surface/Card):** `#141414`
- **Background (Surface-Hover):** `#1D1D1F`
- **Border:** `#262626` (Zinc-800)
- **Border (Focus/Accent):** `#3F3F46` (Zinc-700)
- **Text (Primary):** `#EDEDED` (Off-white)
- **Text (Secondary):** `#A1A1AA` (Zinc-400)
- **Accent (Action):** `#FFFFFF` (Pure White)
- **Accent (Blue):** `#0071E3` (Apple Blue)
- **Success:** `#30D158` (Apple Green)
- **Error:** `#FF453A` (Apple Red)

## 3. Typography (Apple-Style)
- **Primary Font:** `Inter` or `San Francisco` (system-ui)
- **Headings:**
  - **H1:** `32px` / `Tracking -0.02em` / `Semi-Bold`
  - **H2:** `24px` / `Tracking -0.01em` / `Semi-Bold`
  - **H3:** `18px` / `Medium`
- **Body:** `14px` (Notion-style) or `16px` (Apple-style)
- **Line Heights:** `1.5` for body, `1.2` for headings.

## 4. Components

### Cards
- **Background:** `#141414`
- **Border:** `1px solid #262626`
- **Border Radius:** `12px`
- **Shadow:** `0 4px 24px rgba(0, 0, 0, 0.4)`
- **Hover:** Slight border color shift to `#3F3F46`.

### Buttons
- **Primary:** Background `#FFFFFF`, Text `#000000`, Weight `600`, Radius `8px`.
- **Secondary:** Background `transparent`, Border `1px solid #262626`, Text `#EDEDED`, Radius `8px`.
- **Ghost:** No background/border, Text `#A1A1AA`, Hover Text `#FFFFFF`.

### Inputs & Selects
- **Background:** `#0A0A0A`
- **Border:** `1px solid #262626`
- **Radius:** `8px`
- **Focus:** Border `#FFFFFF` or `#0071E3` with `0 0 0 1px` ring.

### Modals / Overlays
- **Background:** `rgba(20, 20, 20, 0.8)` with `backdrop-filter: blur(20px)`
- **Border:** `1px solid #262626`
- **Animation:** Scale up from `0.95` with opacity fade.

## 5. Spacing System
- **Base Unit:** `4px`
- **Grid:** Use `16px`, `24px`, `32px`, `48px`, `64px` for layout sections.
- **Internal Padding:** `12px` or `16px` for small items; `24px` or `32px` for large cards.

## 6. Animation Guidelines
- **Transitions:** `200ms cubic-bezier(0.4, 0, 0.2, 1)` (Standard ease-in-out)
- **Hover Effects:** Subtle scale (`1.01`) or brightness increase.
- **Skeleton Screens:** Shimmer animation for loading states in generator results.

## 7. Responsive Breakpoints
- **Mobile:** `< 640px` (Stacked layout, bottom-sheet style actions)
- **Tablet:** `640px - 1024px` (Sidebar collapses to icon-only or hamburger)
- **Desktop:** `> 1024px` (Fixed 240px sidebar)

---

## Tailwind CSS v4 Theme Configuration

```css
@theme {
  --color-background: #0A0A0A;
  --color-surface: #141414;
  --color-surface-hover: #1D1D1F;
  --color-border: #262626;
  --color-text-primary: #EDEDED;
  --color-text-secondary: #A1A1AA;
  --color-accent: #FFFFFF;
  --color-accent-blue: #0071E3;

  --radius-apple: 12px;
  --radius-button: 8px;

  --shadow-premium: 0 4px 24px rgba(0, 0, 0, 0.4);
}
```
