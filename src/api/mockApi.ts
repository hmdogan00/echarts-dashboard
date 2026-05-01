import type { LayoutItem } from 'react-grid-layout'
import { mockData } from '../constants/mockData'
import type { MockDatasets } from '../constants/mockData'
import { chartConfigs as mockConfigs, defaultLayout as mockDefaultLayout } from '../constants/chartConfigs'
import type { ChartConfig } from '../constants/chartConfigs'

const DELAY_MS = 200
const FAILURE_RATE = 0

function delayed<T>(value: T, errorMessage: string): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (FAILURE_RATE > 0 && Math.random() < FAILURE_RATE) {
        reject(new Error(errorMessage))
        return
      }
      resolve(value)
    }, DELAY_MS)
  })
}

export function fetchDataset<K extends keyof MockDatasets>(key: K): Promise<MockDatasets[K]> {
  return delayed(mockData[key], `Failed to fetch dataset "${key}"`)
}

export type ChartConfigsBundle = {
  configs: ChartConfig[]
  defaultLayout: LayoutItem[]
}

export function fetchChartConfigs(): Promise<ChartConfigsBundle> {
  return delayed(
    { configs: mockConfigs, defaultLayout: mockDefaultLayout },
    'Failed to fetch chart configs',
  )
}
