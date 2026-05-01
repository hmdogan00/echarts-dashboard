import type { ReactElement } from 'react'
import type { ChartConfig, ChartType } from '../constants/chartConfigs'
import { BarChartCard } from './BarChartCard'
import { LineChartCard } from './LineChartCard'

type CommonProps = {
  colorMap: Record<string, string>
  activeLabels: string[]
}

type ChartProps<K extends ChartType> = CommonProps & {
  config: Extract<ChartConfig, { type: K }>
}

type ChartComponent<K extends ChartType> = (props: ChartProps<K>) => ReactElement | null

const chartRegistry = {
  bar: BarChartCard,
  line: LineChartCard,
} satisfies { [K in ChartType]: ChartComponent<K> }

type Props = CommonProps & { config: ChartConfig }

export function ChartRenderer(props: Props) {
  const { config, colorMap, activeLabels } = props
  switch (config.type) {
    case 'bar': {
      const Chart = chartRegistry.bar
      return <Chart config={config} colorMap={colorMap} activeLabels={activeLabels} />
    }
    case 'line': {
      const Chart = chartRegistry.line
      return <Chart config={config} colorMap={colorMap} activeLabels={activeLabels} />
    }
    default: {
      const _exhaustive: never = config
      return _exhaustive
    }
  }
}
