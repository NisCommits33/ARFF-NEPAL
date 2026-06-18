# ARFF Knowledge Base — UI/UX Documentation

> **Design language:** "Technical Authority" — a calm, high-trust documentation aesthetic in the spirit of GitHub Docs, Stripe Docs and MDN. Aviation professionals scan dense reference material under pressure, so **clarity and hierarchy beat decoration**. Every element earns its place.

**Deliverable type:** spec / reference for engineers.
**Primary view documented:** the docs reading view (`ARFF Knowledge Base.html`) — a three-column documentation page.

---

## 1. Principles

| Principle | What it means in practice |
|---|---|
| **Document, not product page** | Flat surfaces, 1px low-contrast borders, no glassmorphism, no heavy shadows, no scale/lift hover tricks. |
| **Accent is meaningful, not decorative** | `arff-orange` is the "important/alert" color. Reserved for primary actions, active states, links and the brand mark — never sprinkled for flavor. |
| **Long-read legibility** | 16px body minimum, 1.6–1.68 line-height. Warm off-white in light mode instead of clinical pure white. |
| **Precision instruments use mono** | JetBrains Mono for code, regulation reference codes, and all QuickReference numeric values — it signals "exact data." |
| **Calm motion** | Minimal, functional transitions only (150–350ms). No infinite/decorative animation. Fully respects `prefers-reduced-motion`. |
| **Accessible by default** | Semantic color is paired with icons and text labels; hit targets ≥ a comfortable minimum; keyboard shortcuts and focus states throughout. |

---

## 2. Color

Brand constants never change with theme; everything else is theme-scoped via `[data-theme]`.

### Brand
| Token | Hex | Role |
|---|---|---|
| `--arff-orange` | `#E8593C` | Primary actions, active nav, links, brand accent |
| `--arff-orange-hover` | `#F26B4F` | Hover lift of the accent |
| `--arff-dark` | `#1A1A2E` | Dark-mode page base |
| `--arff-light` | `#F5F5F0` | Light-mode page base (warm off-white) |

The live accent is exposed as `--accent` / `--accent-hover` so it can be re-themed (see Tweaks). It defaults to brand orange.

### Theme surfaces
The page base is intentionally **darker/lighter than cards** so surfaces read as distinct planes.

| Token | Dark | Light | Role |
|---|---|---|---|
| `--bg` | `#1A1A2E` | `#F5F5F0` | Page background |
| `--surface` | `#1E1E33` | `#FFFFFF` | Cards, tables, QuickReference |
| `--surface-2` | `#25253E` | `#FAFAF5` | Hover rows, table headers, inputs |
| `--surface-3` | `#2D2D49` | `#F0F0E8` | Badges, small chips |
| `--border` | `rgba(245,245,240,.085)` | `rgba(26,26,46,.10)` | Hairline dividers |
| `--border-strong` | `rgba(245,245,240,.17)` | `rgba(26,26,46,.20)` | Hover borders, scrollbars |
| `--text` | `#F5F5F0` | `#1A1A2E` | Body |
| `--text-muted` | `#ABABC2` | `#54546A` | Secondary text |
| `--text-dim` | `#74748E` | `#8A8A98` | Labels, metadata |

### Semantic / admonition colors
These are **identical in both themes** and kept distinct from the accent so "danger red" never competes with brand orange. Tints are derived per-surface with `color-mix()`.

| Token | Hex | Admonition |
|---|---|---|
| `--adm-note` | `#2FA66E` | Note (green) |
| `--adm-info` | `#3F84D6` | Info (blue) |
| `--adm-caution` | `#D9952B` | Caution (amber) |
| `--adm-danger` | `#D6453F` | Danger (red) |

---

## 3. Typography

| Use | Family | Notes |
|---|---|---|
| Headings & body | **Inter** | 400 / 500 / 600 / 650 / 700; tight tracking on headings (`-.014em` to `-.026em`) |
| Code, reg codes, numeric data | **JetBrains Mono** | `font-variant-numeric: tabular-nums` for aligned figures |

### Scale (rem on a 16px root)
| Element | Size | Line-height |
|---|---|---|
| `h1` (article title) | `2.55rem` | 1.25 |
| Lead paragraph | `1.215rem` | 1.55 |
| `h2` | `1.62rem` | 1.25 |
| `h3` | `1.215rem` | 1.25 |
| Body / list | `16px` | 1.68 |
| Table cell | `14px` | — |
| Eyebrow / mono labels | `10.5–11px`, uppercase, `.08–.1em` tracking | — |

Mono labels (section eyebrows, group headers, table headers, "Key data" tag) are uppercase with wide tracking — the recurring signal that you're looking at structured technical metadata.

---

## 4. Spacing, radius & layout tokens

- **Radius** is driven by `--radius-scale` (1 default). Tokens: `--r-xs 3px`, `--r-sm 6px`, `--r-md 9px`, `--r-lg 14px`. Tweaks remaps the scale (sharp `0.35` / soft `1.7`).
- **Density** is driven by `--density` (1 default) and multiplies paragraph/list block spacing (compact `0.72` / comfy `1.28`).
- **Layout constants:** `--header-h 60px`, `--sidebar-w 282px`, `--rail-w 312px`, `--content-max 760px`, `--gutter 48px`.

### Page grid
```
┌──────────── header (sticky, blurred) ────────────┐
│ brand   search          nav   theme-toggle        │
├──────────┬───────────────────────┬────────────────┤
│ sidebar  │       article         │   right rail   │
│ (sticky) │   max-width 760px     │   (sticky)     │
│  nav     │                       │  • On this page│
│  tree    │                       │  • QuickRef    │
└──────────┴───────────────────────┴────────────────┘
```
`grid-template-columns: var(--sidebar-w) minmax(0,1fr) var(--rail-w)`, capped at `1560px` and centered.

---

## 5. Components

### Header
Sticky, `backdrop-filter: blur(14px)` over a semi-transparent base. Contains: brand mark (orange rounded square + flame glyph) and wordmark, a search field with a `⌘K` hint, primary nav links (active = orange), and the theme toggle. On mobile it collapses to a hamburger + search.

### Sidebar navigation
Collapsible groups (mono uppercase headers with a rotating chevron). Items show an icon, label, and optional count/`NEW` badge. **Active item:** orange text + 2px orange left-border + faint accent tint — the only place the left-border-accent pattern is used, because it genuinely marks "you are here." Rendered from a data array in `app.js`, so adding pages is a data edit, not markup surgery.

### Article body
- **Eyebrow** (category) + `h1` + lead paragraph + a meta row (read time, last-updated, standard alignment).
- **Regulation reference chips** (`.reg`) — mono, accent-colored, prefixed with `§`, e.g. *Annex 14, Vol I, 9.2.6*. Used inline wherever a value traces to a regulation.
- **Inline code** — mono on a recessed code surface with a hairline border.
- **Code blocks** — titled header bar with an accent dot; copy button appears on hover; the full plaintext is copied from a `data-code` attribute (so syntax highlighting spans don't pollute the clipboard).
- **Section anchors** — `#` link appears on `h2`/`h3` hover.

### Admonitions
Four semantic callouts (note / info / caution / danger). Each = colored left-border + tinted background + an **icon badge AND a text label** (✓ note, ℹ info, ⚠ caution, ● danger). Color is never the only signal — works for colorblind readers.

### Tables
Wrapped in a bordered, rounded surface. Mono uppercase headers; numeric columns right-aligned with tabular figures; row hover tint; category tags (A/B/C) as colored pills. Each table is followed by a small caption citing its source regulation.

### Page navigation & footer
Prev/Next cards (border turns accent on hover) + an "accuracy / report a discrepancy" footer row.

### Right rail
- **On this page (TOC)** — scroll-spy highlights the active section (orange text + left-border) via `IntersectionObserver`.
- **QuickReference panel** — sticky card with a **subtle orange left-border** flagging it as key data. Mono values, units dimmed. A copy icon appears **on row hover only** (reduces clutter) and copies a clean value from `data-copy`.

---

## 6. Interaction & motion

| Pattern | Behavior |
|---|---|
| **Theme toggle** | Switches `data-theme`; persisted to `localStorage` (`arff-theme`); body transitions bg/color over 350ms. |
| **Copy buttons** | Code blocks + QuickReference rows; uses `navigator.clipboard` with a textarea fallback; flashes a green "Copied" confirmation for ~1.4s. |
| **Scroll-spy** | TOC active state tracks the topmost visible section. |
| **Collapsible nav groups** | Click header to expand/collapse; `aria-expanded` kept in sync. |
| **`⌘K` / `Ctrl-K`** | Focuses the search field. |
| **Mobile drawer** | Hamburger slides the sidebar in over a scrim; Esc or scrim-tap closes. |
| **Reduced motion** | `prefers-reduced-motion: reduce` collapses all transitions/animations to ~0ms and disables smooth scroll. |

All transitions use `cubic-bezier(.4,0,.2,1)` at 130–350ms. No decorative or looping animation anywhere.

---

## 7. Tweaks (in-design controls)

The page exposes a Tweaks panel (toggle from the toolbar) that re-themes via CSS variables — no rebuild needed:

| Control | Options | Drives |
|---|---|---|
| **Theme** | dark / light | `data-theme` (synced both ways with the header toggle) |
| **Accent** | 6 curated swatches | `--accent` + auto-computed `--accent-hover` |
| **Corners** | sharp / default / soft | `--radius-scale` |
| **Density** | compact / regular / comfy | `--density` |

---

## 8. Responsive behavior

| Breakpoint | Change |
|---|---|
| `> 1180px` | Full three-column layout |
| `≤ 1180px` | Right rail (TOC + QuickRef) hidden; two columns |
| `≤ 860px` | Single column; sidebar becomes a hamburger drawer; header nav links hide; gutter tightens to 26px |
| `≤ 560px` | Brand sub-label and `⌘K` hint hide |

---

## 9. File structure

```
ARFF Knowledge Base.html         ← page markup (canonical, direct-editable)
assets/styles.css                ← design system: tokens, themes, components
assets/app.js                    ← interactions (nav, theme, copy, scroll-spy, mobile)
assets/tweaks-app.jsx            ← Tweaks island (React) driving CSS variables
tweaks-panel.jsx                 ← Tweaks shell scaffold
ARFF Knowledge Base (standalone).html ← self-contained offline export
```

---

## 10. Accessibility checklist

- Color never the sole carrier of meaning (admonitions, table tags pair color + icon + text).
- Visible focus / hover states on every interactive element.
- `aria-expanded` on collapsible groups, `aria-current="page"` on the active nav item, `aria-label` on icon-only buttons.
- Theme choice persisted; both themes meet contrast for body and muted text.
- Full `prefers-reduced-motion` support.
- Keyboard: `⌘K` search, `Esc` closes drawer, all controls tab-reachable.

---

*Content figures in the prototype are illustrative ARFF reference values consolidated for study — not an operational authority. Always work to the current edition of ICAO Annex 14 and your local standards.*
