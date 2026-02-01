// Sales Overview Types

export type TimePeriod = '1week' | '1month' | '1year'

export interface ChartDataPoint {
  name: string
  blue: number
  green: number
  red: number
}

export interface MetricItem {
  value: string
  trend: string
  trendType: 'up' | 'down'
}

export interface MetricData {
  totalInflow: MetricItem
  mrr: MetricItem
  commission: MetricItem
  gmv: MetricItem
}

export interface PeriodData {
  chart: ChartDataPoint[]
  metrics: MetricData
  dateRange: string
}
