# VISUAL COMPARISON REPORT — COFOUNDER.CO vs INTERACTUP

## 1. Multi-Viewport Measurements

| Viewport | `html`/`body` Width | Horizontal Overflow | Console Errors | Header Behavior |
|---|---|---|---|---|
| **Desktop `1440×900`** | `1432px <= 1440px` | `0` overflowing elements | `0` | Transparent over Hero -> `#f5f5f2/92` scrolled |
| **Laptop `1280×800`** | `1272px <= 1280px` | `0` overflowing elements | `0` | Single-row (`70px` height), no wrapping |
| **Tablet `768×1024`** | `760px <= 768px` | `0` overflowing elements | `0` | Compact header + full-screen nav drawer |
| **Mobile `390×844`** | `382px <= 390px` | `0` overflowing elements | `0` | Compact header + full-screen nav drawer |

---

## 2. Section-by-Section Visual Fidelity Comparison

| Region | Cofounder Reference | InteractUp Reconstruction | Status |
|---|---|---|---|
| **A. Header & Hero** | Full-bleed daylight scene, transparent header, white H1 (`46px`), dual CTAs, stacked frosted notifications, bottom pill, stepped pixel-mosaic dissolve | Full-bleed daylight community scene (`/assets/scenes/hero-community.jpg`), transparent header with serif wordmark, white H1, 3 CTAs, 3 frosted notifications + SVG sparkline, bottom pill, `PixelDissolve` | Verified (`1440×900` & `390×844`) |
| **B. Community Dashboard** | Centered 2-line two-tone H2, macOS window with sidebar, greeting, 4 metrics, charts, timeline, 3-col strip below | Centered two-tone H2, macOS window (`Good morning, InteractUp.`), 9-item sidebar, 4 metrics, SVG Growth line chart + Participation bars, activity timeline, 3-col strip | Verified |
| **C. Three-Step Journey** | Centered two-tone H2, edge-to-edge 3-panel expanding accordion (`1 Start`, `2 Build`, `3 Sell`) with overlays & bottom prompt bar | Centered two-tone H2, 3-panel expanding accordion (`01 Discover`, `02 Develop`, `03 Connect`) with InteractUp photos, timer/pipeline/location overlays, dark scrim contrast fix applied | Verified |
| **D. Community Identity** | `2+1` Bento row with scenic framed identity card + connected nodes | `2+1` Bento row with `INTERACTUP COMMUNITY` Identity Profile framed on daylight meadow + SVG connected nodes | Verified |
| **E. Live Projects Map** | Product workflow showcase with visual map & track switcher | 3-column workspace (`Overview` \| `SVG India Map` \| `Deliverables`) + `Research → Field Execution → Observation → Reporting` + 6 clickable tracks (label collision fixed) | Verified |
| **F. 13 Initiatives** | Alternating `2+1`, `1+2`, `2+1` Bento showcases + structured listing | `2+1`, `1+2`, `2+1` Bento showcases for 6 flagship ecosystems + structured directory for remaining 7 + category filters & video modals | Verified |
| **G. Final CTA & Footer** | Centered mark + two-tone H2 + dual CTAs -> pixel-mosaic dissolve into scenic sky footer with pixel-art wordmark | Centered logo + two-tone H2 + `Find Your Circle` & `Join Official WhatsApp` -> `PixelDissolve` into `/assets/scenes/footer-meadow.jpg` with pixel-art `InteractUp` wordmark | Verified |

---

## 3. Issues Identified & Resolved During QA
1. **India Map Label Collision**: Repositioned `Tier-2/3 Hubs` (`x: 132, y: 126`, `textAnchor="middle"`) and `Pune` (`y: 190, dy: 8`) so no labels overlap `Kolkata` or other markers.
2. **Accordion Contrast (`03 Connect`)**: Strengthened active panel scrim (`from-black/85 via-black/45 to-black/45`) for crisp white text legibility.
3. **Anchor Scroll Clearance**: Added `section[id] { scroll-margin-top: 84px; }` in `src/index.css` so sticky header never overlaps anchored section headings.
4. **Scroll Reveal Threshold**: Lowered `viewport` trigger threshold so sections reveal immediately on scroll without blank vertical gaps.
