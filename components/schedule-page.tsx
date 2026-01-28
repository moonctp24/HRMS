"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, CalendarDays, Palmtree, Briefcase } from "lucide-react"
import { cn } from "@/lib/utils"

const scheduleData: Record<
  number,
  { type: "leave" | "task"; label: string; person?: string; description?: string; isMyLeave?: boolean }[]
> = {
  5: [{ type: "task", label: "정기점검", person: "김민수", description: "서버 정기 점검 및 모니터링" }],
  10: [{ type: "leave", label: "휴가", person: "이서연", description: "연차 휴가" }],
  15: [{ type: "task", label: "시스템 업데이트", person: "정태훈", description: "보안 패치 적용" }],
  20: [
    { type: "leave", label: "휴가", person: "박준혁", description: "연차 휴가" },
    { type: "task", label: "보안점검", person: "김민수", description: "분기별 보안 감사" },
  ],
  24: [{ type: "leave", label: "내 휴가", person: "김민수", description: "연말 휴가", isMyLeave: true }],
  25: [{ type: "leave", label: "내 휴가", person: "김민수", description: "연말 휴가", isMyLeave: true }],
  31: [{ type: "task", label: "월말 정산", person: "오현우", description: "12월 비용 정산" }],
}

export function SchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const startingDayOfWeek = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const days: (number | null)[] = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
    setSelectedDay(null)
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
    setSelectedDay(null)
  }

  const handleDayClick = (day: number) => {
    setSelectedDay(day)
    setDetailDialogOpen(true)
  }

  const weekDays = ["일", "월", "화", "수", "목", "금", "토"]
  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]

  const selectedEvents = selectedDay ? scheduleData[selectedDay] : null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">스케줄</h1>
        <p className="text-sm text-muted-foreground">월별 스케줄과 휴가 현황을 확인합니다</p>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg font-semibold">월간 스케줄</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium min-w-[100px] text-center">
              {year}년 {monthNames[month]}
            </span>
            <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-7 gap-1">
            {weekDays.map((day, i) => (
              <div
                key={day}
                className={cn(
                  "text-center text-sm font-medium py-2",
                  i === 0 && "text-rose-500",
                  i === 6 && "text-blue-500",
                  i !== 0 && i !== 6 && "text-muted-foreground",
                )}
              >
                {day}
              </div>
            ))}
            {days.map((day, index) => {
              const events = day ? scheduleData[day] : undefined
              const isToday =
                day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()
              const dayOfWeek = index % 7

              return (
                <button
                  key={index}
                  onClick={() => day && handleDayClick(day)}
                  disabled={!day}
                  className={cn(
                    "min-h-[80px] p-1 text-sm rounded-lg transition-colors border",
                    day && "hover:bg-muted cursor-pointer",
                    isToday && "border-primary bg-primary/5",
                    !isToday && "border-transparent",
                    dayOfWeek === 0 && "text-rose-500",
                    dayOfWeek === 6 && "text-blue-500",
                    !day && "invisible",
                  )}
                >
                  <span className={cn("block text-right font-medium", isToday && "text-primary")}>{day}</span>
                  {events && (
                    <div className="mt-1 space-y-0.5">
                      {events.slice(0, 2).map((event, i) => (
                        <div
                          key={i}
                          className={cn(
                            "text-xs px-1 py-0.5 rounded truncate",
                            event.isMyLeave
                              ? "bg-orange-100 text-orange-700"
                              : event.type === "leave"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-amber-100 text-amber-700",
                          )}
                        >
                          {event.label}
                        </div>
                      ))}
                      {events.length > 2 && (
                        <div className="text-xs text-muted-foreground">+{events.length - 2} more</div>
                      )}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-orange-500" />
          <span className="text-muted-foreground">내 휴가</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-emerald-500" />
          <span className="text-muted-foreground">휴가</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-amber-500" />
          <span className="text-muted-foreground">업무</span>
        </div>
      </div>

      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {month + 1}월 {selectedDay}일 일정
            </DialogTitle>
          </DialogHeader>
          {selectedEvents && selectedEvents.length > 0 ? (
            <div className="space-y-3">
              {selectedEvents.map((event, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-start gap-3 rounded-lg border p-4",
                    event.isMyLeave
                      ? "border-orange-200 bg-orange-50"
                      : event.type === "leave"
                        ? "border-emerald-200 bg-emerald-50"
                        : "border-amber-200 bg-amber-50",
                  )}
                >
                  <div
                    className={cn(
                      "rounded-lg p-2 shrink-0",
                      event.isMyLeave ? "bg-orange-100" : event.type === "leave" ? "bg-emerald-100" : "bg-amber-100",
                    )}
                  >
                    {event.type === "leave" ? (
                      <Palmtree className={cn("h-5 w-5", event.isMyLeave ? "text-orange-600" : "text-emerald-600")} />
                    ) : (
                      <Briefcase className="h-5 w-5 text-amber-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium">{event.label}</p>
                      <Badge
                        variant="outline"
                        className={cn(
                          event.isMyLeave
                            ? "border-orange-300 text-orange-700"
                            : event.type === "leave"
                              ? "border-emerald-300 text-emerald-700"
                              : "border-amber-300 text-amber-700",
                        )}
                      >
                        {event.isMyLeave ? "내 휴가" : event.type === "leave" ? "휴가" : "업무"}
                      </Badge>
                    </div>
                    {event.person && <p className="text-sm text-muted-foreground mt-1">담당: {event.person}</p>}
                    {event.description && <p className="text-sm text-muted-foreground">{event.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              <CalendarDays className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>등록된 일정이 없습니다</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
