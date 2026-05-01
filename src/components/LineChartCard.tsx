import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { LineDataPoint } from '../constants/mockData'
import { BaseChart } from './BaseChart'

type Props = {
  data: LineDataPoint[]
  colorMap: Record<string, string>
  activeLabels: string[]
  unit?: string
}

export function LineChartCard({ data, colorMap, activeLabels, unit }: Props) {
  const allLabels = Object.keys(data[0] ?? {}).filter((k) => k !== 'week')
  const labels =
    activeLabels.length === 0 ? allLabels : activeLabels.filter((l) => allLabels.includes(l))

  return (
    <BaseChart>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2736" />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 11, fill: '#64748b' }}
            axisLine={{ stroke: '#1e2736' }}
            tickLine={{ stroke: '#1e2736' }}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#64748b' }}
            tickFormatter={(v) => `${v}${unit ?? ''}`}
            width={40}
            axisLine={{ stroke: '#1e2736' }}
            tickLine={{ stroke: '#1e2736' }}
          />
          <Tooltip
            formatter={(value) => [`${value}${unit ?? ''}`, '']}
            contentStyle={{ backgroundColor: '#1a2232', border: '1px solid #2a3444', borderRadius: 4, color: '#cbd5e1' }}
            itemStyle={{ color: '#cbd5e1' }}
            labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
          />
          {labels.map((label) => (
            <Line
              key={label}
              type="monotone"
              dataKey={label}
              stroke={colorMap[label] ?? '#94a3b8'}
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
