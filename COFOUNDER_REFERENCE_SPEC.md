# COFOUNDER.CO — FORENSIC VISUAL & DESIGN SPECIFICATION

**Reference URL:** `https://cofounder.co/`
**Primary Inspection Viewport:** `1440 × 900` (Desktop) & `390 × 844` (Mobile)
**Total Document Height (`1440 × 900`):** `~8,668px`

---

## 1. Global Design Tokens (Measured)

| Token | Value | Usage |
|---|---|---|
| `--surface` | `#f5f5f2` | Primary warm off-white editorial canvas |
| `--surface-raised` | `#fafaf7` / `#fbfbf8` | Bento cards, product frames, containers |
| `--surface-pure` | `#ffffff` | Embedded app cards, active pills, solid light CTAs |
| `--surface-hover` | `#e7e7e1` | Subtle hover fill |
| `--ink` | `#171717` / `#262323` | Primary headlines & strong UI labels |
| `--ink-muted` | `rgba(38, 35, 35, 0.70)` (`#262323b3`) | Section subtitles & card body copy |
| `--ink-faint` | `rgba(38, 35, 35, 0.50)` (`#26232380`) | Second line of two-tone split headings, micro-labels |
| `--border-light` | `#e8e7e6` | Hairline dividers |
| `--border-outline` | `rgba(38, 35, 35, 0.08)` (`#26232314`) | Card & button outer 1px ring |
| `--shadow-raised` | `0 2px 1px #fff inset, 0 0 0 1px #26232314, 0 4px 8px #00000008, 0 9px 8px #00000005` | Tactile physical card elevation |
| `--shadow-cta-dark` | `0 0 0 1px #4040401f, inset 0 2px #ffffff3d, inset 0 -0.5px 2px #00000040, 0 2px 8px #00000008, 0 3px 4px #00000029` | Dark bevelled primary CTA |
| `--accent-green` | `#34a853` / `#5f8a1c` | Live status dots & positive metrics |

### Typography Scale
- **Display / Editorial Wordmark:** Serif (`PP Mondwest` / `Instrument Serif` style) for wordmark & pixel-art footer watermark.
- **Headings & UI Sans:** Clean neo-grotesque (`TT Neoris` / `Inter` / `Plus Jakarta Sans`), `font-weight: 400`–`500` on large editorial headings.
- **Hero H1:** `46px` desktop (`38px` ≤900px, `34px` ≤500px), `line-height: 108%`, `max-width: 580px`, `text-wrap: balance`.
- **Section H2:** `40px` desktop (`32px` tablet, `28px` mobile), `line-height: 115%`, centered `max-width: 680px`, frequently two-tone split (Line 1 `#171717`, Line 2 `#26232380`).
- **Lead Subtitle:** `16px`, `line-height: 1.5`, `max-width: 640px`, `#262323b3`.
- **Micro-labels / Chart Axes:** `11px`, `font-variant-numeric: tabular-nums`, `letter-spacing: -0.02em`.

---

## 2. Region-by-Region Forensic Breakdown (`1440 × 900`)

### A. Header & Fixed Navigation
- **Position:** `fixed top-0 left-0 right-0 z-50`, height `~72px`.
- **Over Hero:** Transparent background; white wordmark left; frosted translucent pill links (`backdrop-filter: blur(17.5px)`, `rgba(255,255,255,0.22)` fill, `8px` radius); solid white primary CTA (`height: 41px`, `8px` radius).
- **Scrolled (`y > hero`):** Transitions to `#f5f5f2` bar with dark `#171717` wordmark, transparent dark-ink nav links, and `.cta-dark` button.
- **Mobile (`390px`):** Wordmark left; compact dark CTA + `40×40px` hamburger button right -> full-screen `#f5f5f2` overlay drawer.

### B. Hero & Supporting Notification Visualization (`y: 0`, `h: ~900–1172px`)
- **Background:** Full-bleed (`100vw`) bright daylight illustrated scene (`object-cover`) dissolving at the bottom edge via a **stepped pixel-mosaic checkerboard** (`16px–24px` blocks) into `#f5f5f2`.
- **Left Composition (`max-w: 580px`):** White H1 (`46px`, `108%`), 1-line white subtitle (`drop-shadow: 0 1px 6px rgba(12,34,58,0.22)`), 2 buttons (`height: 41px`, `radius: 8px`): solid white primary + dark frosted secondary.
- **Bottom-Right Supporting UI:** 3 stacked frosted-glass notification cards (`w: ~340px`, `radius: 14px`, `backdrop-filter: blur(17.5px)`, `rgba(255,255,255,0.78)`), each with square icon, bold title, timestamp right, and 1-line summary.
- **Bottom-Center Anchor:** White pill (`radius: 9999px`) with live green dot + label + down arrow.

### C. Complete Product Dashboard Demonstration (`y: ~1172px`, `h: ~1165px`)
- **Canvas:** `#f5f5f2`, generous `120px–160px` vertical padding.
- **Intro:** Centered 2-line H2 (`40px`) + 2-line subtitle.
- **Window Frame (`max-w: 1080px`, `radius: 18px`, `--shadow-raised`):**
  - Top macOS bar (`red/amber/green` dots + centered title).
  - **2-Pane Split:** Left conversational timeline (`~34%` width) with expandable tool-call cards; Right workspace (`~66%` width) with greeting (`Good morning, ...`), 4-card metric row, smooth SVG line chart + bar chart, activity timeline, and vertical 10-icon app dock on the far right edge.
- **3-Column Feature Strip Below:** `max-w: 1080px`, 3 text-only columns (`grid-cols-3 gap-8`) with bold lead phrase + 2-line explanation.

### D. Three-Step Journey Accordion (`Start` / `Build` / `Sell`, `h: ~1171px`)
- **Intro:** Centered 2-line H2 + 2-line subtitle on `#f5f5f2`.
- **Panels:** Edge-to-edge full-width container (`px-4`, `gap: 8px`, `height: 76vh`, `min-h: 560px`).
- **3 Illustrated Panels:** Active panel `flex-grow: 4`, inactive panels `flex-grow: 1` (`transition: flex-grow 0.9s cubic-bezier(0.65, 0, 0.25, 1)`).
- **Inside Active Panel:** Top-left white pill (`01 Discover`), large white heading (`36px`), frosted-glass floating checklist/progress card, and bottom glassmorphic prompt bar (`radius: 9999px`) + thin progress line.

### E–J. Asymmetrical Subgrid Bento Matrix (`max-w: 1080px`, `gap: 20px`)
- **Intro:** Centered 2-line H2 (`40px`) + 2-line subtitle.
- **Grid:** `grid-cols-1 lg:grid-cols-3 gap-5` in `2 + 1`, `1 + 2`, `2 + 1` row rhythms.
- **Card Anatomy (`#fafaf7`, `radius: 18px`, `--shadow-raised`, `p-7`):**
  1. Two-tone split H3 (`22px`, Line 1 `#171717`, Line 2 `#26232380`).
  2. 2-line description (`14px`, `#262323b3`).
  3. Compact icon-tagged pills (`bg-white`, `border: #e8e7e6`, `radius: 8px`, `12px`).
  4. **Scenic Framed UI Preview:** `16px` padded scenic daylight/sky backdrop (`radius: 14px`) containing a crisp white/frosted interactive app card (Identity form, Membership card + ledger, Live Project Map, Analytics bar chart, Contact directory, etc.).

### K–L. Autonomous Metrics & Live Activity Showcase
- **4-Column KPI Sparkline Row (`max-w: 1080px`):** 4 equal cards with metric title, large tabular number, SVG sparkline, and interactive day scrubber.
- **Activity Feed & Live Showcase:** 7-pill switcher + horizontal peeking multi-card carousel with timestamped activity rows.

### M–N. Final Conversion Section & Scenic Pixel-Mosaic Footer
- **Final CTA:** Centered mark + two-tone H2 (`40px`) + dual CTAs on `#f5f5f2`.
- **Footer (`h: ~560px`):** Stepped pixel-mosaic dissolve into full-bleed coastal sky/meadow art, giant pixel-block wordmark across the sky, bottom-left compliance badge + copyright, bottom-right white square social buttons + 5 inline links.
