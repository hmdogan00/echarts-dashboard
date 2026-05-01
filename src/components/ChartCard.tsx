import { forwardRef } from 'react'
import type { HTMLAttributes, ReactNode } from 'react'
import type { ChartConfig } from '../constants/chartConfigs'
import { mockData } from '../constants/mockData'
import type { BarDataPoint, MockDatasets } from '../constants/mockData'
import { ChartRenderer } from './ChartRenderer'
import { LabelFilter } from './LabelFilter'
import DragHandle from '../assets/drag-handle.svg?react'

type Props = HTMLAttributes<HTMLDivElement> & {
  config: ChartConfig
  colorMap: Record<string, string>
  activeLabels: string[]
  onFilterChange: (labels: string[]) => void
  children?: ReactNode
}

function isBarDataset(dataset: unknown[]): dataset is BarDataPoint[] {
  const first = dataset[0]
  return !!first && typeof first === 'object' && 'label' in first
}

function getLabels(datasetKey: keyof MockDatasets): string[] {
  const dataset = mockData[datasetKey]
  const first = dataset[0]
  if (!first) return []
  if (isBarDataset(dataset)) {
    return dataset.map((d) => d.label)
  }
  return Object.keys(first).filter((k) => k !== 'week')
}

export const ChartCard = forwardRef<HTMLDivElement, Props>(
  ({ config, colorMap, activeLabels, onFilterChange, style, className, children, ...rest }, ref) => {
    const labels = getLabels(config.datasetKey)

    return (
      <div
        ref={ref}
        style={style}
        className={`bg-surface rounded-md border border-border flex flex-col ${className ?? ''}`}
        {...rest}
      >
        <div className="drag-handle flex items-center gap-2.5 px-4 py-3 border-b border-border cursor-grab active:cursor-grabbing select-none">
          <DragHandle />
          <h3 className="text-sm font-semibold text-slate-200 leading-tight">{config.title}</h3>
        </div>

        <div className="flex-1 min-h-0">
          <ChartRenderer config={config} colorMap={colorMap} activeLabels={activeLabels} />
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
