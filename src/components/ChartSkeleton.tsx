export function ChartSkeleton() {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <div className="w-6 h-6 border-2 border-border-strong border-t-text-strong rounded-full animate-spin" />
        <span className="text-xs text-axis-tick">Loading…</span>
      </div>
    </div>
  )
}
