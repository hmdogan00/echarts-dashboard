import type { ChartConfig } from '../constants/chartConfigs'

type Props = {
  configs: ChartConfig[]
  visibility: Record<string, boolean>
  onToggle: (id: string) => void
  onReset: () => void
}

export function Toolbar({ configs, visibility, onToggle, onReset }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 px-6 py-3 bg-surface border-b border-border">
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide mr-2">
        Charts
      </span>
      {configs.map((c) => (
        <button
          key={c.id}
          onClick={() => onToggle(c.id)}
          className={`px-3 py-1 rounded text-xs font-medium border transition-all ${
            visibility[c.id]
              ? 'text-white border-blue-600'
              : 'bg-transparent text-slate-400 border-border-strong'
          }`}
        >
          {c.title}
        </button>
      ))}
      <div className="ml-auto">
        <button
          onClick={onReset}
          className="px-3 py-1 rounded text-xs font-medium text-slate-500 border border-border-strong hover:border-red-500/60 hover:text-red-400 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
