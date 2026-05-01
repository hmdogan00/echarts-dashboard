type Props = {
  message?: string
  onRetry: () => void
}

export function ChartError({ message, onRetry }: Props) {
  return (
    <div className="h-full w-full flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="text-sm font-medium text-red-400">Failed to load chart</span>
        {message && <span className="text-xs text-axis-tick">{message}</span>}
        <button
          onClick={onRetry}
          className="mt-1 px-3 py-1 text-xs rounded border border-border-strong text-text hover:border-blue-500 hover:text-text-strong transition-colors"
        >
          Retry
        </button>
      </div>
    </div>
  )
}
