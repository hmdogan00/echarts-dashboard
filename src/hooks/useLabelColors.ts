import { useMemo } from 'react'
import { PALETTE } from '../constants/palette'
import { mockData } from '../constants/mockData'
import type { MockDatasets } from '../constants/mockData'

function extractLabels(datasetKey: keyof MockDatasets): string[] {
  const dataset = mockData[datasetKey]
  if (!dataset.length) return []

  const first = dataset[0]
  if ('label' in first) {
    return (dataset as { label: string; value: number }[]).map((d) => d.label)
  }
  return Object.keys(first).filter((k) => k !== 'week')
}

export function useLabelColors(datasetKeys: (keyof MockDatasets)[]): Record<string, string> {
  return useMemo(() => {
    const allLabels = new Set<string>()
    for (const key of datasetKeys) {
      for (const label of extractLabels(key)) {
        allLabels.add(label)
      }
    }
    const sorted = Array.from(allLabels).sort()
    const map: Record<string, string> = {}
    sorted.forEach((label, i) => {
      map[label] = PALETTE[i % PALETTE.length]
    })
    return map
  }, []) // stable — derived from static data
}
