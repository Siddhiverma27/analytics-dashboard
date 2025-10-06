import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface MetricData {
  impressions: number
  impressionsChange: number
  installs: number
  installsChange: number
  taps: number
  tapsChange: number
  spend: number
  avgCPA: number
  conversions: number
  conversionRate: number
  avgCPT: number
}

interface ChartDataPoint {
  time: string
  value: number
}

interface TableRow {
  id: string
  name: string
  state: string
  spend: string
  edit: string
  labels: string
  insertionOrder: string
  deliveryStatus: string
}

interface AnalyticsState {
  metrics: MetricData
  chartData: ChartDataPoint[]
  tableData: TableRow[]
  selectedAccount: string
  dateRange: string
  isLoading: boolean
}

const initialState: AnalyticsState = {
  metrics: {
    impressions: 0.0,
    impressionsChange: 0.0,
    installs: 90100.0,
    installsChange: 90100.0,
    taps: 0.0,
    tapsChange: 0.0,
    spend: 2101,
    avgCPA: 2.91,
    conversions: 0,
    conversionRate: 0.0,
    avgCPT: 0.0,
  },
  chartData: generateMockChartData(),
  tableData: generateMockTableData(),
  selectedAccount: "All ad accounts",
  dateRange: "Oct 1 - Oct 15, 2025",
  isLoading: false,
}

function generateMockChartData(): ChartDataPoint[] {
  const data: ChartDataPoint[] = []
  const now = Date.now()
  for (let i = 30; i >= 0; i--) {
    const time = new Date(now - i * 24 * 60 * 60 * 1000).toISOString()
    const value = 1500 + Math.random() * 1000 + Math.sin(i / 5) * 300
    data.push({ time, value })
  }
  return data
}

function generateMockTableData(): TableRow[] {
  return [
    {
      id: "1",
      name: "Brand Campaign",
      state: "Active",
      spend: "$1,247",
      edit: "Edit",
      labels: "Priority",
      insertionOrder: "IO-2024-001",
      deliveryStatus: "Running",
    },
    {
      id: "2",
      name: "Product Launch",
      state: "Active",
      spend: "$854",
      edit: "Edit",
      labels: "Standard",
      insertionOrder: "IO-2024-002",
      deliveryStatus: "Running",
    },
    {
      id: "3",
      name: "Seasonal Promo",
      state: "Paused",
      spend: "$0",
      edit: "Edit",
      labels: "Seasonal",
      insertionOrder: "IO-2024-003",
      deliveryStatus: "Paused",
    },
  ]
}

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {
    setSelectedAccount: (state, action: PayloadAction<string>) => {
      state.selectedAccount = action.payload
    },
    setDateRange: (state, action: PayloadAction<string>) => {
      state.dateRange = action.payload
    },
    updateMetrics: (state, action: PayloadAction<Partial<MetricData>>) => {
      state.metrics = { ...state.metrics, ...action.payload }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
  },
})

export const { setSelectedAccount, setDateRange, updateMetrics, setLoading } = analyticsSlice.actions
export default analyticsSlice.reducer
