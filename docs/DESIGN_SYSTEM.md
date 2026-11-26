# Design System Specification

## Surface Polarity & Brand Zones
The site preserves distinct color authority across four calibrated surfaces while meeting WCAG AA contrast (>= 4.5:1 normal text):

| Zone | Background | Surface | Ink | Muted | Accent |
|---|---|---|---|---|---|
| **Editorial Stone** | `#F7F6F3` | `#FFFFFF` | `#0E1116` (`17.50:1`) | `#4B5563` (`6.99:1`) | `#1D4ED8` (`6.20:1`) |
| **Kadam Ivory** (`[data-pal="ivory"]`) | `#F7F3EC` | `#FFFFFF` | `#1A1640` (`15.40:1`) | `#4A435C` | `#8A5A0E` (`5.35:1`) |
| **Kadam Dawn** (`[data-pal="dawn"]`) | `#FBF5F0` | `#FFFFFF` | `#2E1B24` (`14.96:1`) | `#5C404C` | `#A6432A` (`5.62:1`) |
| **AKMERA Cosmos** | `#0B0F19` | `#131A2B` | `#F8FAFC` (`18.30:1`) | `#CBD5E1` (`12.90:1`) | `#FF5722` (`6.05:1` with `#0B0F19` ink on CTA) |

## Typography & Motion
- **Display / Editorial Serif:** `Instrument Serif` (selective italic editorial emphasis)
- **UI & Body Sans:** `Plus Jakarta Sans` (`font-display: swap`)
- **Code & Telemetry Mono:** `JetBrains Mono` paired with `font-variant-numeric: tabular-nums`
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` collapses transition and animation durations across all zones.
- **Touch & Focus:** All buttons, tabs, filter pills, and mobile navigation items satisfy `min-height: 44px` with explicit `:focus-visible` outlines.
