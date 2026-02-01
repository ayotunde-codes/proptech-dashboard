"use client"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { ArrowUp, ArrowDown } from "lucide-react"

interface MetricCardProps {
  label: string
  value: string
  trend?: string
  trendType?: 'up' | 'down'
  color?: string
}

export function MetricCard({ label, value, trend, trendType, color }: MetricCardProps) {
  return (
    <Card className="p-3 md:p-4 flex flex-col gap-1.5 md:gap-2 h-max border-none shadow-sm bg-white">
      <div className="flex justify-between items-start">
        <span className={cn("text-lg md:text-[19px] font-semibold", color || "text-[#4545FE]")}>{value}</span>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-gray-400 text-[10px] font-medium">{label}</span>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-[10px] md:text-xs font-semibold",
            trendType === 'up' ? "text-[#12B76A]" : "text-[#F04438]"
          )}>
            {/* Solid circle with arrow */}
            <span className={cn(
              "flex items-center justify-center size-3 md:size-3.5 rounded-full",
              trendType === 'up' ? "bg-[#12B76A]" : "bg-[#F04438]"
            )}>
              {trendType === 'up' 
                ? <ArrowUp className="size-1.5 md:size-2 text-white" strokeWidth={3} /> 
                : <ArrowDown className="size-1.5 md:size-2 text-white" strokeWidth={3} />
              }
            </span>
            {trend}
          </div>
        )}
      </div>
    </Card>
  )
}
