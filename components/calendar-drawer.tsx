"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns"

interface CalendarDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"]

function getCalendarDays(currentMonth: Date) {
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })

  let days = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const totalRows = 7
  const totalDays = totalRows * 7

  if (days.length < totalDays) {
    const lastDay = days[days.length - 1]
    const additionalDays = eachDayOfInterval({
      start: new Date(lastDay.getTime() + 86400000),
      end: new Date(lastDay.getTime() + (totalDays - days.length) * 86400000)
    })
    days = [...days, ...additionalDays]
  }

  return days.slice(0, totalDays)
}

export function CalendarDrawer({ open, onOpenChange }: CalendarDrawerProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date())
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(new Date())

  const today = new Date()
  const calendarDays = getCalendarDays(currentMonth)

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1))
  }

  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
  }

  const formatDayLabel = (date: Date) => {
    if (date.getDate() === 1) {
      return format(date, "MMM d")
    }
    return date.getDate().toString()
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} direction="right">
      <DrawerContent className="bg-[#0D0D0D] text-white border-l border-[#242424]">
        {/* Header */}
        <DrawerHeader className="flex-row items-center justify-between px-5 py-4 border-b border-[#242424]">
          <div className="flex items-center gap-3">
            <DrawerClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white/70 hover:text-white hover:bg-white/10 h-8 w-8"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </DrawerClose>
            <DrawerTitle className="text-base font-medium text-white">Calendar</DrawerTitle>
          </div>
        </DrawerHeader>

        {/* Month Selector */}
        <div className="flex items-center justify-center gap-12 py-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-white/40 hover:text-white hover:bg-white/10 h-8 w-8"
            onClick={handlePrevMonth}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <span className="text-base font-bold min-w-[150px] text-center">
            {format(currentMonth, "MMMM yyyy")}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="text-white/40 hover:text-white hover:bg-white/10 h-8 w-8"
            onClick={handleNextMonth}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 px-4 pb-4 overflow-auto">
          <div className="grid grid-cols-7 border-t border-l border-[#242424]">
            {/* Day Headers */}
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="h-6 flex items-center px-2 text-[10px] font-medium text-white/30 border-r border-b border-[#242424] bg-[#121212]"
              >
                {day}
              </div>
            ))}
            {/* Day Cells */}
            {calendarDays.map((date, idx) => {
              const isCurrentMonth = isSameMonth(date, currentMonth)
              const isSelected = selectedDate && isSameDay(date, selectedDate)
              const isToday = isSameDay(date, today)

              return (
                <button
                  key={idx}
                  onClick={() => handleDateClick(date)}
                  className={cn(
                    "h-[60px] sm:h-[72px] p-1.5 sm:p-2 border-r border-b border-[#242424] bg-[#0D0D0D] text-left transition-colors hover:bg-white/5",
                    !isCurrentMonth && "opacity-40"
                  )}
                >
                  <div className="flex items-start">
                    {isSelected ? (
                      <span className="bg-[#2525E6] text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                        {date.getDate()}
                      </span>
                    ) : isToday ? (
                      <span className="bg-white/20 text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                        {date.getDate()}
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-white/60">
                        {formatDayLabel(date)}
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
