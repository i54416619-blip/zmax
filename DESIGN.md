---
name: "zmax — Ice Glass & Electric Azure Editorial System"
description: "Awwwards-inspired light glassmorphism design system derived directly from the flat ZMAX brand mark: Ice White, Carbon Ink, and Electric Azure."
---

## Overview

zmax pairs Swiss-editorial typography (**Instrument Serif**, **Plus Jakarta Sans**, **IBM Plex Mono**) with **crisp light glassmorphism** calibrated to the flat ZMAX logo—deep Carbon Ink (`#090D16`) typography and **Electric Azure** (`#0077FF` → `#00B4FF`) interactive accents over a luminous Ice White (`#F5F8FC`) canvas.

## Colors

```yaml
colors:
  ice-canvas: "#F5F8FC"
  glass-surface: "rgba(255, 255, 255, 0.72)"
  glass-soft: "rgba(255, 255, 255, 0.52)"
  hairline: "rgba(9, 13, 22, 0.09)"
  hairline-strong: "rgba(9, 13, 22, 0.22)"
  carbon-ink: "#090D16"
  slate-muted: "#4E596F"
  electric-azure: "#0077FF"
  electric-azure-hover: "#0060D6"
  sky-cyan: "#00B4FF"
  emerald-live: "#059669"
```

## Glassmorphism & Depth

- **Frosted Light Panels:** `backdrop-filter: blur(20px) saturate(160%)` on translucent white (`rgba(255, 255, 255, 0.72)`) with `1px` crisp specular top highlights (`inset 0 1px 0 rgba(255, 255, 255, 0.9)`) and soft ambient shadows.
- **Ambient Backdrop:** Soft radial glows in Electric Azure (`#0077FF`), Sky Cyan (`#00B4FF`), and Cool Indigo (`#6366F1`) behind the frosted glass layers.
