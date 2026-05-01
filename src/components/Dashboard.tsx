import { useRef, useState, useLayoutEffect, useMemo } from 'react'
import { GridLayout } from 'react-grid-layout'
import type { Layout, LayoutItem } from 'react-grid-layout'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'
import type { ChartConfig } from '../constants/chartConfigs'
import { useLabelColors } from '../hooks/useLabelColors'
import { useDashboardState } from '../hooks/useDashboardState'
import { useChartConfigs } from '../hooks/useChartConfigs'
import { ChartCard } from './ChartCard'
import { ChartSkeleton } from './ChartSkeleton'
import { ChartError } from './ChartError'
import { Toolbar } from './Toolbar'

function Header() {
  return (
    <header className="bg-surface border-b border-border px-6 py-4 flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
        <span className="text-white text-sm font-bold">M</span>
      </div>
      <div>
        <h1 className="text-base font-semibold text-slate-100 leading-tight">mindsite</h1>
        <p className="text-xs text-slate-500">Sports Nutrition Analytics</p>
      </div>
    </header>
  )
}

export function Dashboard() {
  const result = useChartConfigs()

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      {result.status === 'loading' && (
        <main className="flex-1 flex items-center justify-center">
          <ChartSkeleton />
        </main>
      )}
      {result.status === 'error' && (
        <main className="flex-1 flex items-center justify-center">
          <ChartError message={result.error.message} onRetry={result.retry} />
        </main>
      )}
      {result.status === 'success' && (
        <DashboardContent
          configs={result.data.configs}
          defaultLayout={result.data.defaultLayout}
        />
      )}
    </div>
  )
}

type ContentProps = {
  configs: ChartConfig[]
  defaultLayout: LayoutItem[]
}

function DashboardContent({ configs, defaultLayout }: ContentProps) {
  const datasetKeys = useMemo(() => configs.map((c) => c.datasetKey), [configs])
  const colorMap = useLabelColors(datasetKeys)
  const { state, setLayout, toggleChart, setFilter, reset } = useDashboardState(configs, defaultLayout)
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(1200)

  useLayoutEffect(() => {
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

  const visibleConfigs = configs.filter((c) => state.visibility[c.id])

  function handleLayoutChange(layout: Layout) {
    setLayout(layout)
  }

  return (
    <>
      <Toolbar
        configs={configs}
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
    </>
  )
}
