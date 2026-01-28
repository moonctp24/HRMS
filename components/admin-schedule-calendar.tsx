"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react"
import { cn } from "@/lib/utils"

const scheduleData: Record<number, { type: "task" | "leave"; label: string }[]> = {
  5: [{ type: "task", label: "정기점검" }],
  10: [{ type: "leave", label: "휴가 2명" }],
  15: [{ type: "task", label: "시스템 업데이트" }],
  20: [
    { type: "leave", label: "휴가 1명" },
    { type: "task", label: "보안점검" },
  ],
  25: [{ type: "task", label: "월말 정산" }],
}

export function AdminScheduleCalendar() {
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

  const handleDateClick = (day: number | null) => {
    if (day) {
      // Navigate to schedule page
      console.log("Navigate to schedule page for", day)
    }
  }

  const weekDays = ["일", "월", "화", "수", "목", "금", "토"]
  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-semibold">스케줄</CardTitle>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[80px] text-center">
            {year}년 {monthNames[month]}
          </span>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((day) => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-1">
              {day}
            </div>
          ))}
          {days.map((day, index) => {
            const events = day ? scheduleData[day] : undefined
            const isToday =
              day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()

            return (
              <button
                key={index}
                onClick={() => handleDateClick(day)}
                disabled={!day}
                className={cn(
                  "aspect-square p-0.5 text-xs rounded-md transition-colors relative",
                  day && "hover:bg-muted cursor-pointer",
                  isToday && "bg-primary text-primary-foreground hover:bg-primary/90",
                  !day && "invisible",
                )}
              >
                <span className="block">{day}</span>
                {events && (
                  <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex gap-0.5">
                    {events.slice(0, 2).map((event, i) => (
                      <div
                        key={i}
                        className={cn("h-1 w-1 rounded-full", event.type === "leave" ? "bg-blue-500" : "bg-amber-500")}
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
            <div className="h-2 w-2 rounded-full bg-blue-500" />
            <span>휴가</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-amber-500" />
            <span>업무</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
