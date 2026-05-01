type Props = {
  labels: string[]
  activeLabels: string[] // empty = all active
  colorMap: Record<string, string>
  onChange: (activeLabels: string[]) => void
}

export function LabelFilter({ labels, activeLabels, colorMap, onChange }: Props) {
  const allActive = activeLabels.length === 0

  function toggle(label: string) {
    if (allActive) {
      onChange(labels.filter((l) => l !== label))
    } else {
      const next = activeLabels.includes(label)
        ? activeLabels.filter((l) => l !== label)
        : [...activeLabels, label]
      onChange(next.length === labels.length ? [] : next)
    }
  }

  function isActive(label: string) {
    return allActive || activeLabels.includes(label)
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-3 py-2 border-t border-border">
      {labels.map((label) => {
        const color = colorMap[label] ?? 'var(--color-axis-label)'
        const active = isActive(label)
        return (
          <button
            key={label}
            onClick={() => toggle(label)}
            className="flex items-center gap-1.5 text-xs transition-opacity cursor-pointer bg-transparent border-none p-0"
            style={{ opacity: active ? 1 : 0.35 }}
          >
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="text-slate-400 whitespace-nowrap">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
