import { GridLayout } from 'react-grid-layout'
import type { Layout } from 'react-grid-layout'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'
import { chartConfigs } from '../constants/chartConfigs'
import { useLabelColors } from '../hooks/useLabelColors'
import { useDashboardState } from '../hooks/useDashboardState'
import { ChartCard } from './ChartCard'
import { Toolbar } from './Toolbar'
import { useRef, useEffect, useState } from 'react'

const ALL_DATASET_KEYS = chartConfigs.map((c) => c.datasetKey)

export function Dashboard() {
  const colorMap = useLabelColors(ALL_DATASET_KEYS)
  const { state, setLayout, toggleChart, setFilter, reset } = useDashboardState()
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(1200)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    setContainerWidth(el.clientWidth)
    const obs = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width
      if (width) setContainerWidth(width)
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const visibleConfigs = chartConfigs.filter((c) => state.visibility[c.id])

  function handleLayoutChange(layout: Layout) {
    setLayout(layout)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0e14]">
      <header className="bg-[#111621] border-b border-[#1e2736] px-6 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
          <span className="text-white text-sm font-bold">M</span>
        </div>
        <div>
          <h1 className="text-base font-semibold text-slate-100 leading-tight">mindsite</h1>
          <p className="text-xs text-slate-500">Sports Nutrition Analytics</p>
        </div>
      </header>

      <Toolbar
        configs={chartConfigs}
        visibility={state.visibility}
        onToggle={toggleChart}
        onReset={reset}
      />

      <main className="flex-1 p-4" ref={containerRef}>
        {visibleConfigs.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-slate-600 text-sm">
            No charts visible. Toggle charts from the toolbar.
          </div>
        ) : (
          <GridLayout
            width={containerWidth}
            layout={state.layout.filter((l) => state.visibility[l.i])}
            gridConfig={{ cols: 12, rowHeight: 40 }}
            dragConfig={{ enabled: true, handle: '.drag-handle', bounded: false, threshold: 3 }}
            resizeConfig={{ enabled: true, handles: ['se'] }}
            onLayoutChange={handleLayoutChange}
            className="layout"
          >
            {visibleConfigs.map((config) => (
              <ChartCard
                key={config.id}
                config={config}
                colorMap={colorMap}
                activeLabels={state.filters[config.id] ?? []}
                onFilterChange={(labels) => setFilter(config.id, labels)}
              />
            ))}
          </GridLayout>
        )}
      </main>
    </div>
  )
}
