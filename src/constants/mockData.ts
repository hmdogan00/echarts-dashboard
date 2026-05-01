export type BarDataPoint = {
  label: string
  value: number
}

export type LineDataPoint = {
  week: string
  [label: string]: number | string
}

export type MockDatasets = {
  buyboxWinRate: BarDataPoint[]
  stockAvailability: BarDataPoint[]
  searchVisibility: LineDataPoint[]
  revenueShare: LineDataPoint[]
}

export const mockData: MockDatasets = {
  buyboxWinRate: [
    { label: 'Optimum Nutrition', value: 74 },
    { label: 'MyProtein', value: 61 },
    { label: 'BSN', value: 53 },
    { label: 'Dymatize', value: 48 },
  ],

  stockAvailability: [
    { label: 'Amazon', value: 96 },
    { label: 'iHerb', value: 88 },
    { label: 'Walmart', value: 79 },
    { label: 'Vitamin Shoppe', value: 71 },
  ],

  searchVisibility: [
    { week: 'W1', Amazon: 62, iHerb: 45, Walmart: 38 },
    { week: 'W2', Amazon: 67, iHerb: 48, Walmart: 41 },
    { week: 'W3', Amazon: 71, iHerb: 52, Walmart: 39 },
    { week: 'W4', Amazon: 69, iHerb: 55, Walmart: 44 },
    { week: 'W5', Amazon: 75, iHerb: 58, Walmart: 47 },
    { week: 'W6', Amazon: 78, iHerb: 61, Walmart: 50 },
    { week: 'W7', Amazon: 74, iHerb: 64, Walmart: 52 },
    { week: 'W8', Amazon: 80, iHerb: 66, Walmart: 55 },
  ],

  revenueShare: [
    { week: 'W1', 'Optimum Nutrition': 32, MyProtein: 27, BSN: 18 },
    { week: 'W2', 'Optimum Nutrition': 34, MyProtein: 29, BSN: 17 },
    { week: 'W3', 'Optimum Nutrition': 31, MyProtein: 31, BSN: 19 },
    { week: 'W4', 'Optimum Nutrition': 36, MyProtein: 28, BSN: 20 },
    { week: 'W5', 'Optimum Nutrition': 38, MyProtein: 30, BSN: 21 },
    { week: 'W6', 'Optimum Nutrition': 35, MyProtein: 33, BSN: 22 },
    { week: 'W7', 'Optimum Nutrition': 40, MyProtein: 35, BSN: 20 },
    { week: 'W8', 'Optimum Nutrition': 42, MyProtein: 36, BSN: 23 },
  ],
}
