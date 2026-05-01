import type { MockDatasets } from './mockData'

export type ChartType = 'bar' | 'line'

export type ChartConfig = {
  id: string
  title: string
  type: ChartType
  datasetKey: keyof MockDatasets
  unit?: string
}

export const chartConfigs: ChartConfig[] = [
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    title: 'Buybox Win Rate by Brand',
    type: 'bar',
    datasetKey: 'buyboxWinRate',
    unit: '%',
  },
  {
    id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
    title: 'Stock Availability by Retailer',
    type: 'bar',
    datasetKey: 'stockAvailability',
    unit: '%',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
    title: 'Weekly Search Visibility',
    type: 'line',
    datasetKey: 'searchVisibility',
    unit: 'pts',
  },
  {
    id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
    title: 'Brand Revenue Share Trend',
    type: 'line',
    datasetKey: 'revenueShare',
    unit: '%',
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
