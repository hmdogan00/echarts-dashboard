import { useMemo } from 'react'
import { PALETTE } from '../constants/palette'
import { mockData } from '../constants/mockData'
import type { BarDataPoint, MockDatasets } from '../constants/mockData'

function isBarDataset(dataset: unknown[]): dataset is BarDataPoint[] {
  const first = dataset[0]
  return !!first && typeof first === 'object' && 'label' in first
}

function extractLabels(datasetKey: keyof MockDatasets): string[] {
  const dataset = mockData[datasetKey]
  const first = dataset[0]
  if (!first) return []
  if (isBarDataset(dataset)) {
    return dataset.map((d) => d.label)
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
      map[label] = PALETTE[i % PALETTE.length]!
    })
    return map
  }, [datasetKeys])
}
