import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Label,
} from 'recharts'
import type { ChartConfig } from '../constants/chartConfigs'
import { axisStyle, chartColors, tooltipStyle, xLabelProps, yLabelProps } from '../constants/chartTheme'
import { useChartData } from '../hooks/useChartData'
import { ChartSkeleton } from './ChartSkeleton'
import { ChartError } from './ChartError'

type BarConfig = Extract<ChartConfig, { type: 'bar' }>

type Props = {
  config: BarConfig
  colorMap: Record<string, string>
  activeLabels: string[]
}

export function BarChartCard({ config, colorMap, activeLabels }: Props) {
  const result = useChartData(config.datasetKey)

  if (result.status === 'loading') return <ChartSkeleton />
  if (result.status === 'error') {
    return <ChartError message={result.error.message} onRetry={result.retry} />
  }

  const { unit, metric, yLabel, xLabel } = config
  const data = result.data
  const filtered =
    activeLabels.length === 0 ? data : data.filter((d) => activeLabels.includes(d.label))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={filtered} margin={{ top: 8, right: 16, left: 16, bottom: 56 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} />
        <XAxis dataKey="label" angle={-25} textAnchor="end" interval={0} {...axisStyle}>
          <Label {...xLabelProps(xLabel, -44)} />
        </XAxis>
        <YAxis tickFormatter={(v) => `${v}${unit ?? ''}`} width={56} {...axisStyle}>
          <Label {...yLabelProps(yLabel)} />
        </YAxis>
        <Tooltip formatter={(value) => [`${value}${unit ?? ''}`, metric]} {...tooltipStyle} />
        <Bar dataKey="value" name={metric} radius={[3, 3, 0, 0]}>
          {filtered.map((entry) => (
            <Cell key={entry.label} fill={colorMap[entry.label] ?? chartColors.axisLabel} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
