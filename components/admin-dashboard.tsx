"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Users,
  UserCheck,
  UserX,
  Palmtree,
  ChevronRight,
  ClipboardList,
  CalendarDays,
  Phone,
  User,
  ChevronLeft,
  Building2,
  Briefcase,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { EmployeeManagement } from "@/components/employee-management"
import { LeaveManagement } from "@/components/leave-management"
import { TaskAssignment } from "@/components/task-assignment"
import { NoticeManagement } from "@/components/notice-management"
import { SchedulePage } from "@/components/schedule-page"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

interface AdminDashboardProps {
  activeMenu: string
  onMenuChange?: (menu: string) => void
}

const attendanceStats = {
  total: 48,
  present: 42,
  absent: 6,
}

const attendanceChartData = [
  { name: "출근", value: 42, color: "#10b981" },
  { name: "미출근", value: 6, color: "#f43f5e" },
]

const todayLeaveList = [
  {
    id: 1,
    name: "이서연",
    company: "데이터웍스",
    phone: "010-2345-6789",
    substitute: "김민수",
    reason: "연차",
    mainJob: "데이터 분석",
  },
  {
    id: 2,
    name: "박준혁",
    company: "스마트시스템즈",
    phone: "010-3456-7890",
    substitute: "정태훈",
    reason: "병가",
    mainJob: "시스템 개발",
  },
  {
    id: 3,
    name: "한지민",
    company: "테크솔루션",
    phone: "010-4567-8901",
    substitute: "최유진",
    reason: "",
    mainJob: "프로젝트 관리",
  },
]

const todayTasks = [
  { id: 1, title: "서버 정기점검", assignee: "김민수", status: "진행중", priority: "높음" },
  { id: 2, title: "보안 패치 적용", assignee: "정태훈", status: "대기", priority: "높음" },
  { id: 3, title: "데이터 백업", assignee: "오현우", status: "완료", priority: "보통" },
  { id: 4, title: "신규 기능 테스트", assignee: "최유진", status: "진행중", priority: "보통" },
]

const scheduleData: Record<number, { type: "leave" | "task"; label: string; person?: string; description?: string }[]> =
  {
    5: [{ type: "task", label: "정기점검", person: "김민수", description: "서버 정기 점검 및 모니터링" }],
    10: [{ type: "leave", label: "휴가", person: "이서연", description: "연차 휴가" }],
    15: [{ type: "task", label: "시스템 업데이트", person: "정태훈", description: "보안 패치 적용" }],
    17: [
      { type: "leave", label: "휴가", person: "이서연", description: "연차 휴가" },
      { type: "leave", label: "휴가", person: "박준혁", description: "경조사 휴가" },
      { type: "leave", label: "휴가", person: "한지민", description: "병가" },
    ],
    20: [
      { type: "leave", label: "휴가", person: "박준혁", description: "연차 휴가" },
      { type: "task", label: "보안점검", person: "김민수", description: "분기별 보안 감사" },
    ],
    24: [{ type: "leave", label: "연말 휴가", person: "김민수", description: "연말 휴가" }],
    25: [{ type: "leave", label: "연말 휴가", person: "김민수", description: "연말 휴가" }],
    31: [{ type: "task", label: "월말 정산", person: "오현우", description: "12월 비용 정산" }],
  }

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
]

export function AdminDashboard({ activeMenu, onMenuChange }: AdminDashboardProps) {
  const [selectedLeaveEmployee, setSelectedLeaveEmployee] = useState<(typeof todayLeaveList)[0] | null>(null)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [scheduleDetailOpen, setScheduleDetailOpen] = useState(false)

  if (activeMenu === "employee") {
    return <EmployeeManagement />
  }

  if (activeMenu === "leave") {
    return <LeaveManagement />
  }

  if (activeMenu === "task") {
    return <TaskAssignment />
  }

  if (activeMenu === "notice") {
    return <NoticeManagement />
  }

  if (activeMenu === "schedule") {
    return <SchedulePage />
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

  const handleScheduleDayClick = (day: number) => {
    setSelectedDay(day)
    setScheduleDetailOpen(true)
  }

  // Dashboard view
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">관리자 대시보드</h1>
        <p className="text-sm text-muted-foreground">오늘의 근태 현황과 업무를 한눈에 확인하세요</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Schedule Calendar (Now wider) */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-semibold">당일 출근 현황</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={() => onMenuChange?.("employee")}>
                직원 관리
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="grid gap-4 lg:grid-cols-2">
                {/* Stats Cards */}
                <div className="space-y-3">
                  <div className="flex items-center gap-4 rounded-lg border p-4">
                    <div className="rounded-lg bg-blue-100 p-3">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{attendanceStats.total}</p>
                      <p className="text-sm text-muted-foreground">전체 인원</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                    <div className="rounded-lg bg-emerald-100 p-3">
                      <UserCheck className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-emerald-600">{attendanceStats.present}</p>
                      <p className="text-sm text-muted-foreground">출근</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-lg border border-rose-200 bg-rose-50 p-4">
                    <div className="rounded-lg bg-rose-100 p-3">
                      <UserX className="h-6 w-6 text-rose-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-rose-600">{attendanceStats.absent}</p>
                      <p className="text-sm text-muted-foreground">미출근</p>
                    </div>
                  </div>
                </div>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={attendanceChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {attendanceChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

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
                      onClick={() => day && handleScheduleDayClick(day)}
                      className={cn(
                        "min-h-[60px] p-0.5 text-xs rounded transition-colors",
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
                                event.type === "leave"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-amber-100 text-amber-700",
                              )}
                            >
                              {event.person?.slice(0, 2)}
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
              <div className="mt-4 flex items-center justify-center gap-4 text-xs">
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
        </div>

        {/* Right Column (Now narrower) */}
        <div className="space-y-6">
          {/* Today Leave List */}
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <Palmtree className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-semibold">오늘의 휴가자</CardTitle>
              </div>
              <Badge variant="secondary">{todayLeaveList.length}명</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y">
                {todayLeaveList.map((employee, index) => (
                  <li
                    key={employee.id}
                    className="flex items-center justify-between px-4 py-3 hover:bg-muted/30 cursor-pointer transition-colors"
                    onClick={() => setSelectedLeaveEmployee(employee)}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 border">
                        <AvatarFallback className={avatarColors[index % avatarColors.length]}>
                          {employee.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{employee.name}</p>
                        <p className="text-xs text-muted-foreground">{employee.company}</p>
                      </div>
                    </div>
                    {employee.reason && (
                      <Badge variant="outline" className="border-emerald-300 text-emerald-700 text-xs">
                        {employee.reason}
                      </Badge>
                    )}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Today Tasks */}
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-semibold">당일 작업건</CardTitle>
              </div>
              <Badge variant="secondary">{todayTasks.length}건</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y">
                {todayTasks.map((task) => (
                  <li key={task.id} className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-medium text-sm">{task.title}</p>
                      <p className="text-xs text-muted-foreground">담당: {task.assignee}</p>
                    </div>
                    <Badge
                      variant={task.status === "완료" ? "default" : "secondary"}
                      className={cn(task.status === "완료" && "bg-emerald-600", "text-xs")}
                    >
                      {task.status}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={!!selectedLeaveEmployee} onOpenChange={() => setSelectedLeaveEmployee(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>휴가자 정보</DialogTitle>
          </DialogHeader>
          {selectedLeaveEmployee && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                    {selectedLeaveEmployee.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedLeaveEmployee.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedLeaveEmployee.company}</p>
                  {selectedLeaveEmployee.reason && (
                    <Badge variant="outline" className="mt-1 border-emerald-300 text-emerald-700">
                      {selectedLeaveEmployee.reason}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <div className="rounded-lg bg-blue-100 p-2">
                    <Phone className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">연락처</p>
                    <p className="text-sm font-medium">{selectedLeaveEmployee.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <div className="rounded-lg bg-purple-100 p-2">
                    <User className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">대직자</p>
                    <p className="text-sm font-medium">{selectedLeaveEmployee.substitute}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <div className="rounded-lg bg-emerald-100 p-2">
                    <Briefcase className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">주요직무</p>
                    <p className="text-sm font-medium">{selectedLeaveEmployee.mainJob}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <div className="rounded-lg bg-amber-100 p-2">
                    <Building2 className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">소속</p>
                    <p className="text-sm font-medium">{selectedLeaveEmployee.company}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={scheduleDetailOpen} onOpenChange={setScheduleDetailOpen}>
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
                    event.type === "leave" ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50",
                  )}
                >
                  <div
                    className={cn(
                      "rounded-lg p-2 shrink-0",
                      event.type === "leave" ? "bg-emerald-100" : "bg-amber-100",
                    )}
                  >
                    {event.type === "leave" ? (
                      <Palmtree className="h-5 w-5 text-emerald-600" />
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
                          event.type === "leave"
                            ? "border-emerald-300 text-emerald-700"
                            : "border-amber-300 text-amber-700",
                        )}
                      >
                        {event.type === "leave" ? "휴가" : "업무"}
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
