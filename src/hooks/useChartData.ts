import { useState, useEffect, useCallback } from 'react'
import { fetchDataset } from '../api/mockApi'
import type { MockDatasets } from '../constants/mockData'

type State<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

export type UseChartDataResult<T> = State<T> & { retry: () => void }

export function useChartData<K extends keyof MockDatasets>(
  key: K,
): UseChartDataResult<MockDatasets[K]> {
  const [state, setState] = useState<State<MockDatasets[K]>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [trackedKey, setTrackedKey] = useState<K>(key)
  const [trackedAttempt, setTrackedAttempt] = useState(0)

  // Render-phase reset on key/retry change. React supports conditional setState
  // during render; bails out without an extra render when values match.
  if (trackedKey !== key || trackedAttempt !== attempt) {
    setTrackedKey(key)
    setTrackedAttempt(attempt)
    setState({ status: 'loading' })
  }

  useEffect(() => {
    let cancelled = false
    fetchDataset(key)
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
  }, [key, attempt])

  const retry = useCallback(() => setAttempt((a) => a + 1), [])
  return { ...state, retry }
}
