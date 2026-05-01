# Mindsite Analytics Dashboard

Sports nutrition e-commerce analytics dashboard — Sr. Frontend Developer case study.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Features

- **4 charts**: 2 bar (Buybox Win Rate by Brand, Stock Availability by Retailer) + 2 line (Weekly Search Visibility, Brand Revenue Share Trend)
- **Drag & resize**: grab the dotted handle in each chart header to reposition; drag the bottom-right corner to resize
- **Label filtering**: toggle individual labels per chart via the colored pill buttons below each chart header
- **Persistent state**: layout positions, visibility, and per-chart label filters are saved to `localStorage` — survives refresh
- **Reset**: toolbar Reset button clears saved state and restores defaults

## Color Assignment Strategy

All unique labels across every dataset are collected at dashboard init, sorted alphabetically, then assigned colors from a fixed 10-color high-contrast palette by index position. This mapping is computed once in `useLabelColors` and passed down as a `Record<string, hex>` prop — no color logic lives inside chart components.

Because assignment is index-based on a stable sorted list, the same label (e.g. "Amazon") always receives the same color regardless of which charts are currently visible, what order charts appear in, or whether charts are toggled on/off. The palette was chosen to be visually distinct and accessible under common forms of color vision deficiency.

## Key Architectural Decisions

**Color at dashboard level** — `useLabelColors` runs once on the full label universe. Individual chart components are color-unaware; they consume a `colorMap` prop. This is the single mechanism enforcing cross-chart color consistency.

**Centralized persistence** — `useDashboardState` owns all three persisted concerns (layout, visibility, filters) in one `localStorage` key. Updates are debounced 300 ms to avoid write-per-pixel churn during drag/resize. The hook exposes a minimal API so Dashboard orchestrates but doesn't manage state shape.

**UUID-keyed charts** — each chart has a stable UUID. Layout positions, visibility flags, and filter state are all keyed by UUID, enabling multiple independent instances of the same chart type in the future.

**Thin chart components** — `BarChartCard` and `LineChartCard` are pure presentational Recharts wrappers. `ChartCard` composes drag handle + filter UI + card chrome around them. No business logic inside chart components.

## Tech Stack

- Vite + React + TypeScript
- Recharts
- react-grid-layout
- Tailwind CSS v4

## AI Tools Used

Claude Code (`claude-sonnet-4-6`) was used to scaffold and implement this project.
