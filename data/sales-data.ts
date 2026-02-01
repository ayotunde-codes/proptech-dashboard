import { TimePeriod, PeriodData } from "@/types/sales"

// Dummy data for different time periods
export const salesData: Record<TimePeriod, PeriodData> = {
  '1week': {
    dateRange: "Jan 1 - Jan 7, 2022",
    chart: [
      { name: 'Mon', blue: 12, green: 8, red: 3 },
      { name: 'Tue', blue: 15, green: 12, red: 5 },
      { name: 'Wed', blue: 8, green: 18, red: 4 },
      { name: 'Thu', blue: 22, green: 15, red: 7 },
      { name: 'Fri', blue: 18, green: 25, red: 6 },
      { name: 'Sat', blue: 10, green: 8, red: 3 },
      { name: 'Sun', blue: 5, green: 4, red: 2 },
    ],
    metrics: {
      totalInflow: { value: "₦15,500,000.00", trend: "3.2%", trendType: "up" },
      mrr: { value: "₦8,200,000.00", trend: "1.8%", trendType: "up" },
      commission: { value: "₦25,000,000.00", trend: "2.1%", trendType: "up" },
      gmv: { value: "₦12,800,000.00", trend: "1.2%", trendType: "down" },
    }
  },
  '1month': {
    dateRange: "Jan 1 - Jan 31, 2022",
    chart: [
      { name: 'Week 1', blue: 45, green: 38, red: 12 },
      { name: 'Week 2', blue: 52, green: 42, red: 15 },
      { name: 'Week 3', blue: 38, green: 55, red: 18 },
      { name: 'Week 4', blue: 60, green: 48, red: 14 },
    ],
    metrics: {
      totalInflow: { value: "₦65,000,000.00", trend: "4.5%", trendType: "up" },
      mrr: { value: "₦28,500,000.00", trend: "3.2%", trendType: "up" },
      commission: { value: "₦95,000,000.00", trend: "1.8%", trendType: "down" },
      gmv: { value: "₦55,200,000.00", trend: "2.8%", trendType: "up" },
    }
  },
  '1year': {
    dateRange: "Jan 2022 - Sep 2022",
    chart: [
      { name: 'Jan', blue: 35, green: 28, red: 10 },
      { name: 'Feb', blue: 8, green: 28, red: 10 },
      { name: 'Mar', blue: 18, green: 5, red: 10 },
      { name: 'Apr', blue: 15, green: 25, red: 8 },
      { name: 'May', blue: 12, green: 8, red: 10 },
      { name: 'Jun', blue: 36, green: 48, red: 8 },
      { name: 'Jul', blue: 22, green: 35, red: 15 },
      { name: 'Aug', blue: 25, green: 18, red: 15 },
      { name: 'Sep', blue: 36, green: 33, red: 8 },
    ],
    metrics: {
      totalInflow: { value: "₦120,000,000.00", trend: "2.5%", trendType: "up" },
      mrr: { value: "₦50,000,000.00", trend: "2.5%", trendType: "up" },
      commission: { value: "₦200,000,000.00", trend: "0.5%", trendType: "up" },
      gmv: { value: "₦100,000,000.00", trend: "0.5%", trendType: "down" },
    }
  }
}

export const timePeriodLabels: Record<TimePeriod, string> = {
  '1week': '1 Week',
  '1month': '1 Month',
  '1year': '1 Year',
}

export const TIME_PERIODS: TimePeriod[] = ['1week', '1month', '1year']
