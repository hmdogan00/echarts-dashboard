import type { ComponentType } from 'react'
import type { ChartType } from '../constants/chartConfigs'
import type { BarDataPoint, LineDataPoint } from '../constants/mockData'
import { BarChartCard } from './BarChartCard'
import { LineChartCard } from './LineChartCard'

export type ChartComponentProps = {
  data: BarDataPoint[] | LineDataPoint[]
  colorMap: Record<string, string>
  activeLabels: string[]
  unit?: string
}

export const chartRegistry: Record<ChartType, ComponentType<ChartComponentProps>> = {
  bar: BarChartCard as ComponentType<ChartComponentProps>,
  line: LineChartCard as ComponentType<ChartComponentProps>,
}
