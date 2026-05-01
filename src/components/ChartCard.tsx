import { forwardRef } from 'react'
import type { HTMLAttributes, ReactNode } from 'react'
import type { ChartConfig } from '../constants/chartConfigs'
import { mockData } from '../constants/mockData'
import type { MockDatasets, BarDataPoint } from '../constants/mockData'
import { chartRegistry } from './chartRegistry'
import { LabelFilter } from './LabelFilter'
import DragHandle from '../assets/drag-handle.svg';

type Props = HTMLAttributes<HTMLDivElement> & {
  config: ChartConfig
  colorMap: Record<string, string>
  activeLabels: string[]
  onFilterChange: (labels: string[]) => void
  children?: ReactNode
}

function getLabels(datasetKey: keyof MockDatasets): string[] {
  const dataset = mockData[datasetKey]
  if (!dataset.length) return []
  const first = dataset[0]
  if ('label' in first) {
    return (dataset as BarDataPoint[]).map((d) => d.label)
  }
  return Object.keys(first).filter((k) => k !== 'week')
}

export const ChartCard = forwardRef<HTMLDivElement, Props>(
  ({ 
    config, 
    colorMap, 
    activeLabels, 
    onFilterChange, 
    style, 
    className, 
    children, 
    ...rest 
  }, ref) => {
    const labels = getLabels(config.datasetKey)
    const Chart = chartRegistry[config.type]

    return (
      <div
        ref={ref}
        style={style}
        className={`bg-[#111621] rounded-md border border-[#1e2736] flex flex-col ${className ?? ''}`}
        {...rest}
      >
        <div className="drag-handle flex items-center gap-2.5 px-4 py-3 border-b border-[#1e2736] cursor-grab active:cursor-grabbing select-none">
          <DragHandle />
          <h3 className="text-sm font-semibold text-slate-200 leading-tight">{config.title}</h3>
        </div>

        <div className="flex-1 min-h-0">
          <Chart
            data={mockData[config.datasetKey]}
            colorMap={colorMap}
            activeLabels={activeLabels}
            unit={config.unit}
          />
        </div>

        <LabelFilter
          labels={labels}
          activeLabels={activeLabels}
          colorMap={colorMap}
          onChange={onFilterChange}
        />

        {children}
      </div>
    )
  },
)

ChartCard.displayName = 'ChartCard'
