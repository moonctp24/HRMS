"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const userScheduleData: Record<number, { type: "leave" | "task"; label: string }[]> = {
  5: [{ type: "task", label: "정기점검" }],
  10: [{ type: "leave", label: "김민수 휴가" }],
  15: [{ type: "task", label: "시스템 업데이트" }],
  24: [{ type: "leave", label: "연말 휴가" }],
  25: [{ type: "leave", label: "연말 휴가" }],
}

export function UserScheduleCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const startingDayOfWeek = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const days = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const weekDays = ["일", "월", "화", "수", "목", "금", "토"]
  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={prevMonth}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium">
          {year}년 {monthNames[month]}
        </span>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={nextMonth}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((day, i) => (
          <div
            key={day}
            className={cn(
              "text-center text-xs font-medium py-1",
              i === 0 && "text-rose-500",
              i === 6 && "text-blue-500",
              i !== 0 && i !== 6 && "text-muted-foreground",
            )}
          >
            {day}
          </div>
        ))}
        {days.map((day, index) => {
          const events = day ? userScheduleData[day] : undefined
          const isToday =
            day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()
          const dayOfWeek = index % 7

          return (
            <button
              key={index}
              disabled={!day}
              className={cn(
                "aspect-square p-0.5 text-xs rounded-md transition-colors relative",
                day && "hover:bg-muted cursor-pointer",
                isToday && "bg-primary text-primary-foreground hover:bg-primary/90",
                dayOfWeek === 0 && !isToday && "text-rose-500",
                dayOfWeek === 6 && !isToday && "text-blue-500",
                !day && "invisible",
              )}
            >
              <span className="block">{day}</span>
              {events && (
                <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {events.slice(0, 2).map((event, i) => (
                    <div
                      key={i}
                      className={cn("h-1 w-1 rounded-full", event.type === "leave" ? "bg-emerald-500" : "bg-amber-500")}
                    />
                  ))}
                </div>
              )}
            </button>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>휴가</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-amber-500" />
          <span>업무</span>
        </div>
      </div>
      <Button variant="outline" className="w-full mt-3 bg-transparent" size="sm">
        스케줄 상세보기
      </Button>
    </div>
  )
}
