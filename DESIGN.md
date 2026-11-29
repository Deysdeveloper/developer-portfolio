# NexusForge — Design System Reference
> Source of truth extracted from the **Stitch project "Developer Agency Homepage"**  
> Project ID: `14862882330550685341`  
> Screens: "NexusForge - Agency Homepage (Dark & Light Mode)" + "NexusForge - Agency Homepage (Light Mode)"

---

## 1. Brand Identity

| Property | Value |
|----------|-------|
| **Brand name** | NexusForge |
| **Tagline** | "We build fast, beautiful websites & mobile apps for your business" |
| **Sub-tagline** | "Two senior engineers. Zero agency bloat. 100% direct collaboration." |
| **CTA primary** | "View Our Work" |
| **CTA secondary** | "Get a Free Quote" |
| **Nav links** | Services · Work · Process · About · Pricing · Contact |

---

## 2. Color Palette — Side by Side

### Semantic CSS Custom Properties

| Token | Dark Mode | Light Mode |
|-------|-----------|------------|
| `--bg-page` | `#0B1020` | `#F8FAFC` |
| `--bg-header` | `rgba(11,16,32,0.85)` | `rgba(255,255,255,0.88)` |
| `--bg-card` | `#151B2E` | `#FFFFFF` |
| `--bg-card-high` | `#1E263D` | `#F1F5F9` |
| `--bg-card-lowest` | `#080D1D` | `#EDF2F7` |
| `--border-color` | `rgba(255,255,255,0.08)` | `#E2E8F0` |
| `--border-subtle` | `rgba(255,255,255,0.05)` | `#E2E8F0` |
| `--text-primary` | `#F5F7FF` | `#0F172A` |
| `--text-muted` | `#9AA3BF` | `#64748B` |
| `--text-subtle` | `#7A84A1` | `#94A3B8` |
| `--input-bg` | `#0E1424` | `#FFFFFF` |
| `--input-border` | `#232D4B` | `#CBD5E1` |
| `--tag-bg` | `rgba(255,255,255,0.06)` | `#F1F5F9` |
| `--tag-text` | `#CBD5E1` | `#475569` |
| `--shadow-card` (dark) | `0 10px 30px -10px rgba(0,0,0,0.5)` | — |
| `--shadow-card` (light) | — | `0 4px 20px -2px rgba(15,23,42,0.06), 0 2px 6px -1px rgba(15,23,42,0.03)` |
| `--ambient-glow-1` | `rgba(59,130,246,0.22)` | `rgba(59,130,246,0.12)` |
| `--ambient-glow-2` | `rgba(139,92,246,0.22)` | `rgba(139,92,246,0.12)` |

### Brand / Accent Colors (mode-invariant)

| Role | Tailwind / Hex | Usage |
|------|----------------|-------|
| Primary blue | `blue-500` / `#3B82F6` | Buttons, links, icons, active state |
| CTA gradient | `from-blue-500 to-indigo-600` | Primary buttons, active tab pill |
| Indigo accent | `indigo-400` / `#818CF8` | Secondary icons, project accent |
| Purple accent | `purple-400` / `#C084FC` | UI/UX card, tertiary highlights |
| Primary container | `#4D8EFF` | Logo "Forge" text, focus rings |
| Sun icon | `amber-400` | Theme toggle — dark mode |
| Moon icon | `indigo-500` | Theme toggle — light mode |

---

## 3. Typography

### Font Families

| Role | Family | Google Fonts weight variants |
|------|--------|------------------------------|
| Headline / Display | **Space Grotesk** | 500, 600, 700 |
| Body / UI | **Inter** | 400, 500, 600, 700 |
| Code / Mono | **JetBrains Mono** | 400, 500 |

```
https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap
```

### Type Scale

| Token | Family | Size | Line-H | Letter-S | Weight |
|-------|--------|------|--------|----------|--------|
| `headline-xl` | Space Grotesk | 56px | 64px | -0.03em | 700 |
| `headline-xl-mobile` | Space Grotesk | 36px | 44px | -0.02em | 700 |
| `headline-lg` | Space Grotesk | 40px | 48px | -0.025em | 700 |
| `headline-lg-mobile` | Space Grotesk | 28px | 36px | -0.02em | 700 |
| `headline-md` | Space Grotesk | 28px | 36px | -0.02em | 600 |
| `headline-sm` | Space Grotesk | 22px | 28px | -0.015em | 600 |
| `body-lg` | Inter | 18px | 28px | -0.005em | 400 |
| `body-md` | Inter | 16px | 24px | 0em | 400 |
| `body-sm` | Inter | 14px | 20px | 0.005em | 400 |
| `label-md` | Space Grotesk | 14px | 20px | 0.04em | 600 |
| `label-sm` | Space Grotesk | 12px | 16px | 0.06em | 600 |
| `code` | JetBrains Mono | 13px | 20px | 0em | 400 |

---

## 4. Spacing System

| Token | Value |
|-------|-------|
| `space-xs` | 0.25rem (4px) |
| `space-sm` | 0.5rem (8px) |
| `space-md` | 1rem (16px) |
| `space-lg` | 1.5rem (24px) |
| `space-xl` | 2.5rem (40px) |
| `gutter` | 1.5rem (24px) |
| `gutter-mobile` | 1rem (16px) |
| `margin` | 3rem (48px) |
| `margin-mobile` | 1.25rem (20px) |

**Section vertical padding:** `py-20` desktop · `py-16 lg:py-24` hero  
**Max content width:** `max-w-7xl` with `mx-auto px-6 lg:px-12`

---

## 5. Border Radius

| Class | Value | Usage |
|-------|-------|-------|
| `rounded` (default) | 0.25rem | Tags, code chips |
| `rounded-lg` | 0.5rem | Inputs, small cards |
| `rounded-xl` | 0.75rem | Tab pill container |
| `rounded-2xl` | 1rem | Service cards, project cards, laptop mockup |
| `rounded-3xl` | 1.5rem | Phone mockup overlay |
| `rounded-full` | 9999px | Badges, metric pills, theme toggle, avatar |

---

## 6. Shadows

| Context | Dark | Light |
|---------|------|-------|
| Card | `0 10px 30px -10px rgba(0,0,0,0.5)` | `0 4px 20px -2px rgba(15,23,42,0.06), 0 2px 6px -1px rgba(15,23,42,0.03)` |
| CTA button (default) | `shadow-blue-500/25` | Same |
| CTA button (hover) | `shadow-blue-500/40` | Same |
| Nav CTA glow (hover) | `0 0 24px -4px rgba(77,142,255,0.6)` | Same |
| Hero device card | `shadow-2xl` | `shadow-2xl` |

---

## 7. Button & Interactive Styles

### Primary CTA
```
bg-gradient-to-r from-blue-500 to-indigo-600 | text-white
px-7 py-3.5 | rounded-lg | font-label-md font-semibold
shadow-lg shadow-blue-500/25
hover: shadow-blue-500/40, scale-[1.02]
active: scale-[0.98]
transition-all
```

### Secondary / Ghost
```
border border-[--border-color] | bg-[--bg-card] | text-[--text-primary]
px-7 py-3.5 | rounded-lg | font-label-md font-semibold
hover: border-blue-500 | shadow-sm | transition-all
```

### Theme Toggle (navbar)
```
w-10 h-10 | rounded-full | border border-[--border-color]
bg-[--bg-card] | hover:scale-105 | active:scale-95
focus:ring-2 focus:ring-primary-container
```
Icon: sun (amber-400) in dark mode · moon (indigo-500) in light mode

### Nav Header CTA ("Get a Free Quote")
```
px-6 py-2.5 | rounded-lg | bg-gradient-to-r from-blue-500 to-indigo-600
text-white | font-label-md font-semibold
hover: shadow-[0_0_24px_-4px_rgba(77,142,255,0.6)], brightness-110
active: scale-[0.98]
```

---

## 8. Component Styles

### Service Card (4-col grid)
```
p-8 | rounded-2xl | border | bg-[--bg-card]
box-shadow: var(--shadow-card)
hover:-translate-y-1 | transition-all duration-300 | group
Icon container: w-14 h-14 rounded-xl bg-{color}/20
Icon: material-symbols-outlined text-[32px]
Tags: px-2.5 py-1 rounded font-code text-code text-xs border bg-[--tag-bg]
```

### Portfolio Card (2-col grid)
```
rounded-2xl overflow-hidden | border | bg-[--bg-card]
box-shadow: var(--shadow-card)
hover:-translate-y-1.5 | transition-all duration-300 | group
Preview area: h-60 bg-[--bg-card-lowest] with ambient glow blob
  blob: absolute -right-10 -bottom-10 w-64 h-64 rounded-full blur-3xl
  group-hover:scale-125 transition-transform duration-500
```

### Filter Tabs (Work section)
```
Wrapper: p-1.5 rounded-xl border bg-[--bg-card]
Active tab: bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg
Inactive tab: text-[--text-muted] hover:text-blue-500 px-4 py-2 rounded-lg
```

---

## 9. All Sections (from Stitch design)

| # | Anchor | Section | Key layout detail |
|---|--------|---------|-------------------|
| — | *(fixed)* | **Navbar** | h-20, sticky, backdrop-blur-md, hamburger on mobile |
| 1 | `#hero` | **Hero** | 12-col: 7 copy + 5 CSS mockup; ambient glows |
| 2 | `#services` | **Services** | 4-col card grid (Web, Android, UI/UX, Maintenance) |
| 3 | `#work` | **Selected Work** | Filter tabs (All/Web/Mobile/Design) + 2-col project grid |
| 4 | `#process` | **Process** | Steps/timeline how we work |
| 5 | `#about` | **About** | Team bios + stats |
| 6 | `#pricing` | **Pricing** | Pricing tier cards |
| 7 | `#contact` | **Contact** | Form + contact info |
| — | *(bottom)* | **Footer** | Links + social + copyright |

---

## 10. Transitions & Animations

```css
/* Global theme transitions */
transition: background-color 250ms ease, color 250ms ease,
            border-color 250ms ease, box-shadow 250ms ease, fill 250ms ease;

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; }
}
```

| Interaction | Duration |
|------------|----------|
| Theme color switch | 250ms ease |
| Card hover lift | 300ms |
| Portfolio blob scale | 500ms |
| Phone mockup tilt reset | 300ms |
| Nav link color | instant (CSS hover) |
| Button press scale | instant |

---

## 11. Dark/Light Mode Strategy

Stitch uses `html.light` class for light mode (dark is default).

**Next.js implementation:**
- `next-themes` with `attribute="class"` and `defaultTheme="dark"`
- Tailwind `darkMode: "class"`
- CSS variables in `:root` (dark values) and `.light` (light overrides)
- `localStorage` persistence via next-themes built-in
- `suppressHydrationWarning` on `<html>` to prevent flash
