import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Label,
} from 'recharts'
import type { ChartConfig } from '../constants/chartConfigs'
import { axisStyle, chartColors, tooltipStyle, xLabelProps, yLabelProps } from '../constants/chartTheme'
import { useChartData } from '../hooks/useChartData'
import { ChartSkeleton } from './ChartSkeleton'
import { ChartError } from './ChartError'

type LineConfig = Extract<ChartConfig, { type: 'line' }>

type Props = {
  config: LineConfig
  colorMap: Record<string, string>
  activeLabels: string[]
}

export function LineChartCard({ config, colorMap, activeLabels }: Props) {
  const result = useChartData(config.datasetKey)

  if (result.status === 'loading') return <ChartSkeleton />
  if (result.status === 'error') {
    return <ChartError message={result.error.message} onRetry={result.retry} />
  }

  const { unit, yLabel, xLabel } = config
  const data = result.data
  const allLabels = Object.keys(data[0] ?? {}).filter((k) => k !== 'week')
  const labels =
    activeLabels.length === 0 ? allLabels : activeLabels.filter((l) => allLabels.includes(l))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 16, left: 16, bottom: 24 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} />
        <XAxis dataKey="week" {...axisStyle}>
          <Label {...xLabelProps(xLabel, -12)} />
        </XAxis>
        <YAxis tickFormatter={(v) => `${v}${unit ?? ''}`} width={56} {...axisStyle}>
          <Label {...yLabelProps(yLabel)} />
        </YAxis>
        <Tooltip formatter={(value, name) => [`${value}${unit ?? ''}`, name]} {...tooltipStyle} />
        {labels.map((label) => (
          <Line
            key={label}
            type="monotone"
            dataKey={label}
            stroke={colorMap[label] ?? chartColors.axisLabel}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
