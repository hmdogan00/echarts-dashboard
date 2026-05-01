import { useState, useEffect, useRef, useCallback } from 'react'
import type { LayoutItem } from 'react-grid-layout'
import { chartConfigs, defaultLayout } from '../constants/chartConfigs'

type DashboardState = {
  layout: LayoutItem[]
  visibility: Record<string, boolean>
  filters: Record<string, string[]>
}

const STORAGE_KEY = 'mindsite_dashboard_state'

function buildDefaultState(): DashboardState {
  return {
    layout: defaultLayout,
    visibility: Object.fromEntries(chartConfigs.map((c) => [c.id, true])),
    filters: Object.fromEntries(chartConfigs.map((c) => [c.id, []])),
  }
}

function loadState(): DashboardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...buildDefaultState(), ...JSON.parse(raw) }
  } catch {}
  return buildDefaultState()
}

export function useDashboardState() {
  const [state, setState] = useState<DashboardState>(loadState)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }, 300)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [state])

  const setLayout = useCallback((incoming: readonly LayoutItem[]) => {
    setState((s) => {
      // Merge: update items present in incoming, keep hidden items untouched
      const updated = new Map(s.layout.map((item) => [item.i, item]))
      for (const item of incoming) {
        updated.set(item.i, { ...item })
      }
      return { ...s, layout: Array.from(updated.values()) }
    })
  }, [])

  const toggleChart = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      visibility: { ...s.visibility, [id]: !s.visibility[id] },
    }))
  }, [])

  const setFilter = useCallback((id: string, activeLabels: string[]) => {
    setState((s) => ({
      ...s,
      filters: { ...s.filters, [id]: activeLabels },
    }))
  }, [])

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setState(buildDefaultState())
  }, [])

  return { state, setLayout, toggleChart, setFilter, reset }
}
