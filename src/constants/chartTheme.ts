const BORDER = 'var(--color-border)'
const TICK = 'var(--color-axis-tick)'
const AXIS_LABEL = 'var(--color-axis-label)'
const TOOLTIP_BG = 'var(--color-surface-2)'
const TOOLTIP_BORDER = 'var(--color-border-strong)'
const TEXT = 'var(--color-text)'
const TEXT_STRONG = 'var(--color-text-strong)'

export const chartColors = {
  border: BORDER,
  tick: TICK,
  axisLabel: AXIS_LABEL,
  text: TEXT,
}

export const axisStyle = {
  axisLine: { stroke: BORDER },
  tickLine: { stroke: BORDER },
  tick: { fontSize: 11, fill: TICK },
}

export const tooltipStyle = {
  contentStyle: {
    backgroundColor: TOOLTIP_BG,
    border: `1px solid ${TOOLTIP_BORDER}`,
    borderRadius: 4,
    color: TEXT,
  },
  itemStyle: { color: TEXT },
  labelStyle: { color: TEXT_STRONG, fontWeight: 600 },
}

export function yLabelProps(value: string) {
  return {
    value,
    angle: -90,
    position: 'insideLeft' as const,
    fill: AXIS_LABEL,
    fontSize: 12,
    style: { textAnchor: 'middle' as const },
  }
}

export function xLabelProps(value: string, offset: number) {
  return {
    value,
    offset,
    position: 'insideBottom' as const,
    fill: AXIS_LABEL,
    fontSize: 12,
  }
}
