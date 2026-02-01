"use client"

import { useState } from "react"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
} from 'recharts'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MetricCard } from "./metric-card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { TimePeriod } from "@/types/sales"
import { salesData, timePeriodLabels, TIME_PERIODS } from "@/data/sales-data"

export function SalesOverview() {
  const [activePeriod, setActivePeriod] = useState<TimePeriod>('1year')
  
  const currentData = salesData[activePeriod]
  const { chart, metrics, dateRange } = currentData

  return (
    <Card className="p-0 shadow-none border bg-white rounded-2xl md:rounded-3xl">
      {/* Header */}
      <div className="py-4 px-5 flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-light-gray">
        <div className='space-y-2'>
          <h2 className="text-lg md:text-xl font-semibold">Sales Overview</h2>
          <p className="text-gray-400 text-xs">Showing overview {dateRange}</p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-3 md:gap-4 w-full sm:w-auto">
          <Button variant="outline" className="rounded-full px-4 md:px-6 py-4 border-gray-200 text-gray-600 text-xs shadow-none font-medium w-full sm:w-auto">
            View Transactions
          </Button>
          <div className="flex items-center gap-1 md:gap-2 p-1 rounded-lg w-full sm:w-auto">
            {TIME_PERIODS.map((period) => (
              <Button 
                key={period}
                variant={activePeriod === period ? "secondary" : "ghost"} 
                size="sm" 
                onClick={() => setActivePeriod(period)}
                className={cn(
                  "text-[10px] md:text-xs font-bold px-2 md:px-4 flex-1 sm:flex-none transition-all",
                  activePeriod === period && "bg-[#F5F5F5] shadow-sm"
                )}
              >
                {timePeriodLabels[period]}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart and Metrics Row */}
      <div className="flex flex-col lg:flex-row gap-4 md:gap-3 mt-4 px-4 md:pl-1 md:pr-5 py-4">
        {/* Chart Section with Navigation Arrows */}
        <div className="flex items-center gap-2 lg:flex-1">
          {/* Left Arrow */}
          <button className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-[#F2F4F7] hover:bg-[#E4E7EC] transition-colors shrink-0 shadow-sm">
            <ChevronLeft className="w-4 h-4 text-[#344054]" strokeWidth={2.5} />
          </button>
          
          {/* Chart */}
          <div className="flex-1 h-[180px] md:h-[200px] lg:h-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#F0F0F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9CA3AF', fontSize: 10 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9CA3AF', fontSize: 10 }} 
                  ticks={[0, 10, 20, 30, 40, 50]}
                  tickFormatter={(value) => value > 0 ? `${value}m` : '0'}
                />
                <Bar dataKey="blue" fill="#2D31FA" radius={[4, 4, 0, 0]} barSize={3.5} />
                <Bar dataKey="green" fill="#10B981" radius={[4, 4, 0, 0]} barSize={3.5} />
                <Bar dataKey="red" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={3.5} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Right Arrow */}
          <button className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-[#F2F4F7] hover:bg-[#E4E7EC] transition-colors shrink-0 shadow-sm">
            <ChevronRight className="w-4 h-4 text-[#344054]" strokeWidth={2.5} />
          </button>
        </div>

        {/* Metric Cards Grid - Side by side on desktop */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 flex-1">
          <MetricCard 
            label="Total Inflow" 
            value={metrics.totalInflow.value}
            trend={metrics.totalInflow.trend}
            trendType={metrics.totalInflow.trendType}
            color="text-[#2D31FA]"
          />
          <MetricCard 
            label="MRR" 
            value={metrics.mrr.value}
            trend={metrics.mrr.trend}
            trendType={metrics.mrr.trendType}
            color="text-[#10B981]"
          />
          <MetricCard 
            label="Commission" 
            value={metrics.commission.value}
            trend={metrics.commission.trend}
            trendType={metrics.commission.trendType}
            color="text-[#14B8A6]"
          />
          <MetricCard 
            label="GMV" 
            value={metrics.gmv.value}
            trend={metrics.gmv.trend}
            trendType={metrics.gmv.trendType}
            color="text-[#F04438]"
          />
        </div>
      </div>
    </Card>
  )
}
