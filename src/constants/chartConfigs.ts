import type { BarDataPoint, LineDataPoint, MockDatasets } from './mockData'

export type ChartType = 'bar' | 'line'

type DatasetKeyFor<T> = {
  [K in keyof MockDatasets]: MockDatasets[K] extends T ? K : never
}[keyof MockDatasets]

export type BarDatasetKey = DatasetKeyFor<BarDataPoint[]>
export type LineDatasetKey = DatasetKeyFor<LineDataPoint[]>

type CommonChartConfig = {
  id: string
  title: string
  unit?: string
  metric: string
  yLabel: string
  xLabel: string
}

export type ChartConfig =
  | (CommonChartConfig & { type: 'bar'; datasetKey: BarDatasetKey })
  | (CommonChartConfig & { type: 'line'; datasetKey: LineDatasetKey })

export const chartConfigs: ChartConfig[] = [
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    title: 'Buybox Win Rate by Brand',
    type: 'bar',
    datasetKey: 'buyboxWinRate',
    unit: '%',
    metric: 'Win Rate',
    yLabel: 'Win Rate (%)',
    xLabel: 'Brand',
  },
  {
    id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
    title: 'Stock Availability by Retailer',
    type: 'bar',
    datasetKey: 'stockAvailability',
    unit: '%',
    metric: 'Availability',
    yLabel: 'Availability (%)',
    xLabel: 'Retailer',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
    title: 'Weekly Search Visibility',
    type: 'line',
    datasetKey: 'searchVisibility',
    unit: 'pts',
    metric: 'Visibility',
    yLabel: 'Visibility (pts)',
    xLabel: 'Week',
  },
  {
    id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
    title: 'Brand Revenue Share Trend',
    type: 'line',
    datasetKey: 'revenueShare',
    unit: '%',
    metric: 'Revenue Share',
    yLabel: 'Revenue Share (%)',
    xLabel: 'Week',
  },
]

export const defaultLayout = chartConfigs.map((c, i) => ({
  i: c.id,
  x: (i % 2) * 6,
  y: Math.floor(i / 2) * 8,
  w: 6,
  h: 8,
  minW: 3,
  minH: 5,
}))
