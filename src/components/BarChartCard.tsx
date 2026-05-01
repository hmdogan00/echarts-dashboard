import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import type { BarDataPoint } from '../constants/mockData'
import { BaseChart } from './BaseChart'

type Props = {
  data: BarDataPoint[]
  colorMap: Record<string, string>
  activeLabels: string[]
  unit?: string
}

export function BarChartCard({ data, colorMap, activeLabels, unit }: Props) {
  const filtered =
    activeLabels.length === 0 ? data : data.filter((d) => activeLabels.includes(d.label))

  return (
    <BaseChart>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={filtered} margin={{ top: 8, right: 16, left: 0, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2736" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: '#64748b' }}
            angle={-25}
            textAnchor="end"
            interval={0}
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
            labelStyle={{ fontWeight: 600, color: '#e2e8f0' }}
            contentStyle={{ backgroundColor: '#1a2232', border: '1px solid #2a3444', borderRadius: 4, color: '#cbd5e1' }}
            itemStyle={{ color: '#cbd5e1' }}
          />
          <Bar dataKey="value" radius={[3, 3, 0, 0]}>
            {filtered.map((entry) => (
              <Cell key={entry.label} fill={colorMap[entry.label] ?? '#94a3b8'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
