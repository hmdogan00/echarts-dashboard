import { useState, useEffect, useCallback } from 'react'
import { fetchChartConfigs } from '../api/mockApi'
import type { ChartConfigsBundle } from '../api/mockApi'

type State =
  | { status: 'loading' }
  | { status: 'success'; data: ChartConfigsBundle }
  | { status: 'error'; error: Error }

export type UseChartConfigsResult = State & { retry: () => void }

export function useChartConfigs(): UseChartConfigsResult {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [trackedAttempt, setTrackedAttempt] = useState(0)

  if (trackedAttempt !== attempt) {
    setTrackedAttempt(attempt)
    setState({ status: 'loading' })
  }

  useEffect(() => {
    let cancelled = false
    fetchChartConfigs()
      .then((data) => {
        if (!cancelled) setState({ status: 'success', data })
      })
      .catch((err: unknown) => {
        if (cancelled) return
        const error = err instanceof Error ? err : new Error(String(err))
        setState({ status: 'error', error })
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = useCallback(() => setAttempt((a) => a + 1), [])
  return { ...state, retry }
}
