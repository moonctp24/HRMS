"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Palmtree,
  ChevronRight,
  CalendarDays,
  Megaphone,
  ChevronLeft,
  Briefcase,
  CheckCircle2,
  Phone,
  UserCheck,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { LeaveRequestDialog } from "@/components/leave-request-dialog"
import { LeaveCancelDialog } from "@/components/leave-cancel-dialog"
import { MyInfoPage } from "@/components/my-info-page"
import { SchedulePage } from "@/components/schedule-page"
import { LeaveRequestPage } from "@/components/leave-request-page"

interface UserDashboardProps {
  activeMenu: string
}

const notices = [
  { id: 1, title: "12월 연말 정산 안내", date: "2024-12-15", isNew: true },
  { id: 2, title: "안전 교육 일정 변경 공지", date: "2024-12-14", isNew: true },
]

const leaveRequests = [
  { id: 1, startDate: "2024-12-24", endDate: "2024-12-25", status: "승인", reason: "연말 휴가", type: "연차" },
  { id: 2, startDate: "2025-01-02", endDate: "2025-01-03", status: "대기", reason: "개인 사유", type: "연차" },
]

const scheduleData: Record<
  number,
  { type: "leave" | "task"; label: string; person?: string; description?: string; isMyLeave?: boolean }[]
> = {
  5: [{ type: "task", label: "정기점검", person: "김민수", description: "서버 정기 점검 및 모니터링" }],
  10: [{ type: "leave", label: "휴가", person: "이서연", description: "연차 휴가" }],
  15: [{ type: "task", label: "시스템 업데이트", person: "정태훈", description: "보안 패치 적용" }],
  17: [
    { type: "leave", label: "휴가", person: "이서연", description: "연차 휴가" },
    { type: "leave", label: "휴가", person: "박준혁", description: "경조사 휴가" },
  ],
  20: [
    { type: "leave", label: "휴가", person: "박준혁", description: "연차 휴가" },
    { type: "task", label: "보안점검", person: "김민수", description: "분기별 보안 감사" },
  ],
  24: [{ type: "leave", label: "내 휴가", person: "나", description: "연말 휴가", isMyLeave: true }],
  25: [{ type: "leave", label: "내 휴가", person: "나", description: "연말 휴가", isMyLeave: true }],
  31: [{ type: "task", label: "월말 정산", person: "오현우", description: "12월 비용 정산" }],
}

const myInfo = {
  name: "김민수",
  phone: "010-1234-5678",
  emergencyContact: "010-9876-5432",
  substitute: "이서연",
  mainTask: "프론트엔드 개발",
}

export function UserDashboard({ activeMenu }: UserDashboardProps) {
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false)
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  if (activeMenu === "myinfo") {
    return <MyInfoPage />
  }

  if (activeMenu === "schedule") {
    return <SchedulePage />
  }

  if (activeMenu === "leave-request") {
    return <LeaveRequestPage />
  }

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

  const weekDays = ["일", "월", "화", "수", "목", "금", "토"]
  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]

  const selectedEvents = selectedDay ? scheduleData[selectedDay] : null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">안녕하세요, 김민수님</h1>
        <p className="text-sm text-muted-foreground">오늘도 좋은 하루 되세요</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Schedule Calendar */}
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-semibold">스케줄</CardTitle>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium min-w-[80px] text-center">
                  {year}년 {monthNames[month]}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
                >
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
                  const events = day ? scheduleData[day] : undefined
                  const isToday =
                    day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()
                  const dayOfWeek = index % 7

                  return (
                    <button
                      key={index}
                      disabled={!day}
                      onClick={() => day && setSelectedDay(day)}
                      className={cn(
                        "min-h-[56px] p-0.5 text-xs rounded transition-colors",
                        day && "hover:bg-muted cursor-pointer",
                        isToday && "bg-primary/10 ring-1 ring-primary",
                        dayOfWeek === 0 && "text-rose-500",
                        dayOfWeek === 6 && "text-blue-500",
                        !day && "invisible",
                      )}
                    >
                      <span className="block text-right pr-1 font-medium">{day}</span>
                      {events && (
                        <div className="space-y-0.5 px-0.5">
                          {events.slice(0, 2).map((event, i) => (
                            <div
                              key={i}
                              className={cn(
                                "text-[10px] px-1 rounded truncate",
                                event.isMyLeave
                                  ? "bg-orange-100 text-orange-700"
                                  : event.type === "leave"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-amber-100 text-amber-700",
                              )}
                            >
                              {event.label.slice(0, 4)}
                            </div>
                          ))}
                          {events.length > 2 && (
                            <div className="text-[10px] text-muted-foreground">+{events.length - 2}</div>
                          )}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
              <div className="mt-3 flex items-center justify-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded bg-orange-500" />
                  <span className="text-muted-foreground">내 휴가</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded bg-emerald-500" />
                  <span className="text-muted-foreground">휴가</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded bg-amber-500" />
                  <span className="text-muted-foreground">업무</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <Megaphone className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-semibold">공지사항</CardTitle>
              </div>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                더보기
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y">
                {notices.map((notice) => (
                  <li
                    key={notice.id}
                    className="flex items-center justify-between px-6 py-3 hover:bg-muted/30 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {notice.isNew && (
                        <Badge variant="destructive" className="h-5 px-1.5 text-xs">
                          N
                        </Badge>
                      )}
                      <span className="text-sm font-medium">{notice.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{notice.date}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardHeader className="border-b pb-4">
              <CardTitle className="text-lg font-semibold">출근 확인</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <Button
                size="lg"
                className={cn(
                  "w-full h-16 text-lg font-semibold",
                  isCheckedIn && "bg-emerald-600 hover:bg-emerald-700",
                )}
                onClick={() => setIsCheckedIn(!isCheckedIn)}
                disabled={isCheckedIn}
              >
                {isCheckedIn ? (
                  <>
                    <CheckCircle2 className="mr-2 h-6 w-6" />
                    출근 완료
                  </>
                ) : (
                  "출근하기"
                )}
              </Button>
              {isCheckedIn && (
                <p className="mt-3 text-center text-sm text-muted-foreground">오늘도 좋은 하루 보내세요!</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <CardTitle className="text-lg font-semibold">내 정보</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">연락처</p>
                  <p className="text-sm font-medium">{myInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-rose-500" />
                <div>
                  <p className="text-xs text-muted-foreground">비상연락처</p>
                  <p className="text-sm font-medium">{myInfo.emergencyContact}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <UserCheck className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">대직자</p>
                  <p className="text-sm font-medium">{myInfo.substitute}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">주업무</p>
                  <p className="text-sm font-medium">{myInfo.mainTask}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Leave Section */}
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <Palmtree className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-semibold">휴가</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-center">
                  <p className="text-2xl font-bold text-emerald-600">12</p>
                  <p className="text-xs text-muted-foreground">잔여 휴가</p>
                </div>
                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-center">
                  <p className="text-2xl font-bold text-blue-600">3</p>
                  <p className="text-xs text-muted-foreground">사용한 휴가</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">휴가 신청 내역</p>
                <ul className="space-y-2">
                  {leaveRequests.map((request) => (
                    <li key={request.id} className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <p className="text-sm font-medium">
                          {request.startDate} ~ {request.endDate}
                        </p>
                        <p className="text-xs text-muted-foreground">{request.reason}</p>
                      </div>
                      <Badge
                        variant={request.status === "승인" ? "default" : "secondary"}
                        className={request.status === "승인" ? "bg-emerald-600" : ""}
                      >
                        {request.status}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => setLeaveDialogOpen(true)}>
                  휴가 신청
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setCancelDialogOpen(true)}>
                  휴가 취소
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 스케줄 상세 팝업 */}
      <Dialog open={!!selectedDay} onOpenChange={() => setSelectedDay(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {month + 1}월 {selectedDay}일 일정
            </DialogTitle>
          </DialogHeader>
          {selectedEvents ? (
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

      <LeaveRequestDialog open={leaveDialogOpen} onOpenChange={setLeaveDialogOpen} />
      <LeaveCancelDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen} leaveRequests={leaveRequests} />
    </div>
  )
}
