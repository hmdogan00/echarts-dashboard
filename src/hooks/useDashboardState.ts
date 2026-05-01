import { useState, useEffect, useRef, useCallback } from 'react'
import type { LayoutItem } from 'react-grid-layout'
import type { ChartConfig } from '../constants/chartConfigs'

type DashboardState = {
  layout: LayoutItem[]
  visibility: Record<string, boolean>
  filters: Record<string, string[]>
}

const STORAGE_KEY = 'mindsite_dashboard_state'

function defaultsFor(configs: ChartConfig[], defaultLayout: LayoutItem[]): DashboardState {
  return {
    layout: defaultLayout,
    visibility: Object.fromEntries(configs.map((c) => [c.id, true])),
    filters: Object.fromEntries(configs.map((c) => [c.id, []])),
  }
}

export function useDashboardState(configs: ChartConfig[], defaultLayout: LayoutItem[]) {
  const [state, setState] = useState<DashboardState>(() => {
    const defaults = defaultsFor(configs, defaultLayout)
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) return { ...defaults, ...JSON.parse(raw) }
    } catch {
      // corrupt or unavailable localStorage — fall through to defaults
    }
    return defaults
  })
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }, 1000)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [state])

  const setLayout = useCallback((incoming: readonly LayoutItem[]) => {
    setState((s) => {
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
    setState(defaultsFor(configs, defaultLayout))
  }, [configs, defaultLayout])

  return { state, setLayout, toggleChart, setFilter, reset }
}
