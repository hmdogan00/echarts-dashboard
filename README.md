# Analytics Dashboard

Sports nutrition e-commerce analytics dashboard.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
```

## Color Assignment Strategy

All unique labels across every dataset are collected once in `useLabelColors`, sorted alphabetically, then assigned colors by index from a fixed 10-color high-contrast palette (`src/constants/palette.ts`). The resulting `Record<label, hex>` is passed down to every chart as a `colorMap` prop. Chart components don't contain color logic.

Because assignment is index-based on a stable sorted list, a given label (e.g. "Amazon") always receives the same color regardless of which charts are visible, their order, or per-chart filters. The palette was selected for visual distinctness under common color-vision deficiencies.

## Key Architectural Decisions

#### **Mock API boundary** 
`src/api/mockApi.ts` exposes `fetchDataset(key)` and `fetchChartConfigs()` returning Promises with configurable delay and failure rate. Hooks `useChartData` and `useChartConfigs` wrap them with a `loading | success | error` state machine and `retry()`. Swapping to a real backend is one file change, as UI components consume only the hooks.

#### **Type-safe chart registry**
`ChartRenderer` (`src/components/ChartRenderer.tsx`) uses a `satisfies { [K in ChartType]: ChartComponent<K> }` registry plus a discriminant `switch` on `config.type`. Each chart component receives its narrowed config (`Extract<ChartConfig, { type: 'bar' }>` etc.) without casts. Adding a new chart type forces compile errors until the chart addition is complete.

#### **Theme tokens**
All UI colors live as `@theme` variables in `src/index.css` (`--color-bg`, `--color-surface`, etc.). Components use generated utility classes (`bg-surface`, `border-border`); Recharts JSX uses `var(--color-…)` strings via shared style objects in `src/constants/chartTheme.ts`. Theme change = one file.

## Extra Features
- **Drag & resize**: grab dotted handle in chart header to move; bottom-right corner to resize
- **Persistent state**: layout, visibility, and filters saved to `localStorage`; debounced 1 second
- **Reset**: toolbar button clears saved state, restores defaults
- **Async data**: every chart and the chart-config list fetches through a mock API; loading skeleton + error retry per chart. Loading delay and mock api failure rate can be changed at `src/api/mockApi.ts`

## Tech Stack

- Vite + React 19 + TypeScript (strict)
- Recharts
- react-grid-layout
- Tailwind CSS

## AI Tools Used

Claude Code was used to audit and refactor the project.
