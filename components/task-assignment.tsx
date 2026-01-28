"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Plus, CalendarIcon, Users, ChevronLeft, ChevronRight, Briefcase } from "lucide-react"
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"

const tasks = [
  {
    id: 1,
    title: "시스템 정기 점검",
    description: "서버 상태 점검 및 성능 모니터링 작업",
    startDate: "2024-12-18",
    endDate: "2024-12-20",
    assignees: ["김민수", "정태훈"],
    group: "개발팀",
    status: "진행중",
    priority: "높음",
  },
  {
    id: 2,
    title: "데이터 백업 작업",
    description: "주간 데이터베이스 백업 및 검증",
    startDate: "2024-12-22",
    endDate: "2024-12-22",
    assignees: ["이서연"],
    group: "분석팀",
    status: "예정",
    priority: "보통",
  },
  {
    id: 3,
    title: "보안 점검",
    description: "분기별 보안 취약점 점검 및 패치",
    startDate: "2024-12-23",
    endDate: "2024-12-25",
    assignees: ["박준혁", "최유진", "한소희"],
    group: "보안팀",
    status: "예정",
    priority: "높음",
  },
  {
    id: 4,
    title: "월말 정산",
    description: "12월 비용 정산 및 보고서 작성",
    startDate: "2024-12-30",
    endDate: "2024-12-31",
    assignees: ["오현우"],
    group: "경영지원팀",
    status: "예정",
    priority: "보통",
  },
]

const employees = [
  { id: 1, name: "김민수", group: "개발팀" },
  { id: 2, name: "이서연", group: "분석팀" },
  { id: 3, name: "박준혁", group: "기획팀" },
  { id: 4, name: "최유진", group: "디자인팀" },
  { id: 5, name: "정태훈", group: "개발팀" },
  { id: 6, name: "오현우", group: "경영지원팀" },
  { id: 7, name: "한소희", group: "보안팀" },
]

const groups = ["전체", "개발팀", "분석팀", "기획팀", "디자인팀", "경영지원팀", "보안팀"]

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
]

const taskColors = ["bg-blue-500", "bg-emerald-500", "bg-purple-500", "bg-amber-500", "bg-rose-500"]

export function TaskAssignment() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<(typeof tasks)[0] | null>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("")
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([])
  const [group, setGroup] = useState("")
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 11, 1)) // December 2024

  const handleSubmit = () => {
    console.log({ title, description, priority, startDate, endDate, assignees: selectedAssignees, group })
    setDialogOpen(false)
    setTitle("")
    setDescription("")
    setPriority("")
    setStartDate(undefined)
    setEndDate(undefined)
    setSelectedAssignees([])
    setGroup("")
  }

  const handleAssigneeToggle = (name: string) => {
    setSelectedAssignees((prev) => (prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]))
  }

  const handleTaskClick = (task: (typeof tasks)[0]) => {
    setSelectedTask(task)
    setDetailDialogOpen(true)
  }

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))

  // Calculate task positions for Gantt chart
  const getTaskPosition = (task: (typeof tasks)[0]) => {
    const taskStart = new Date(task.startDate)
    const taskEnd = new Date(task.endDate)
    const monthStartTime = monthStart.getTime()
    const monthEndTime = monthEnd.getTime()
    const totalDays = daysInMonth.length

    const startDay = Math.max(0, Math.floor((taskStart.getTime() - monthStartTime) / (1000 * 60 * 60 * 24)))
    const endDay = Math.min(totalDays - 1, Math.floor((taskEnd.getTime() - monthStartTime) / (1000 * 60 * 60 * 24)))

    if (taskEnd.getTime() < monthStartTime || taskStart.getTime() > monthEndTime) {
      return null
    }

    return {
      left: `${(startDay / totalDays) * 100}%`,
      width: `${((endDay - startDay + 1) / totalDays) * 100}%`,
    }
  }

  const filteredEmployees = employees.filter((e) => !group || group === "전체" || e.group === group)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">작업 배정</h1>
          <p className="text-sm text-muted-foreground">직원들에게 작업을 배정하고 관리합니다</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          작업 추가
        </Button>
      </div>

      {/* Task Cards - 클릭시 상세 팝업 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tasks.map((task, index) => (
          <Card
            key={task.id}
            className="shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleTaskClick(task)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base font-semibold">{task.title}</CardTitle>
                <Badge variant={task.priority === "높음" ? "destructive" : "secondary"} className="text-xs">
                  {task.priority}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarIcon className="h-4 w-4" />
                <span>
                  {task.startDate} ~ {task.endDate}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{task.group}</Badge>
                <Badge
                  variant={task.status === "진행중" ? "default" : "outline"}
                  className={task.status === "진행중" ? "bg-emerald-600" : ""}
                >
                  {task.status}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div className="flex -space-x-2">
                  {task.assignees.slice(0, 3).map((assignee, i) => (
                    <Avatar key={i} className="h-7 w-7 border-2 border-background">
                      <AvatarFallback className={`text-xs ${avatarColors[i % avatarColors.length]}`}>
                        {assignee.slice(0, 1)}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {task.assignees.length > 3 && (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-muted text-xs">
                      +{task.assignees.length - 3}
                    </div>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">{task.assignees.length}명</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
          <CardTitle className="text-lg font-semibold">월 작업 타임라인</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium min-w-[100px] text-center">
              {format(currentMonth, "yyyy년 M월", { locale: ko })}
            </span>
            <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          {/* Timeline Header - Days */}
          <div className="flex border-b pb-2 mb-2">
            <div className="w-40 shrink-0 text-sm font-medium text-muted-foreground">작업명</div>
            <div className="flex-1 flex">
              {daysInMonth.map((day, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex-1 text-center text-xs",
                    isToday(day) && "text-primary font-bold",
                    day.getDay() === 0 && "text-rose-500",
                    day.getDay() === 6 && "text-blue-500",
                  )}
                >
                  {day.getDate()}
                </div>
              ))}
            </div>
          </div>
          {/* Timeline Rows - 클릭시 상세 팝업 */}
          <div className="space-y-2">
            {tasks.map((task, index) => {
              const position = getTaskPosition(task)
              return (
                <div
                  key={task.id}
                  className="flex items-center h-10 cursor-pointer hover:bg-muted/30 rounded transition-colors"
                  onClick={() => handleTaskClick(task)}
                >
                  <div className="w-40 shrink-0 text-sm font-medium truncate pr-2">{task.title}</div>
                  <div className="flex-1 relative h-6 bg-muted/30 rounded">
                    {position && (
                      <div
                        className={cn(
                          "absolute h-full rounded flex items-center justify-center text-white text-xs font-medium",
                          taskColors[index % taskColors.length],
                        )}
                        style={{ left: position.left, width: position.width }}
                      >
                        {task.title.length > 10 ? task.title.slice(0, 10) + "..." : task.title}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* 작업 추가 팝업 */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>새 작업 추가</DialogTitle>
            <DialogDescription>새로운 작업을 생성하고 담당자를 배정합니다.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>우선순위</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue placeholder="선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="높음">높음</SelectItem>
                  <SelectItem value="보통">보통</SelectItem>
                  <SelectItem value="낮음">낮음</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="task-title">작업명</Label>
              <Input
                id="task-title"
                placeholder="작업명을 입력하세요"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="task-description">작업 설명</Label>
              <Textarea
                id="task-description"
                placeholder="작업에 대한 상세 설명을 입력하세요"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>그룹</Label>
                <Select
                  value={group}
                  onValueChange={(val) => {
                    setGroup(val)
                    setSelectedAssignees([])
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="그룹 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {groups
                      .filter((g) => g !== "전체")
                      .map((g) => (
                        <SelectItem key={g} value={g}>
                          {g}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>담당자 (복수선택)</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="justify-start font-normal bg-transparent">
                      {selectedAssignees.length > 0 ? `${selectedAssignees.length}명 선택됨` : "담당자 선택"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-56 p-2" align="start">
                    <div className="space-y-2 max-h-[200px] overflow-y-auto">
                      {filteredEmployees.map((emp) => (
                        <div key={emp.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`emp-${emp.id}`}
                            checked={selectedAssignees.includes(emp.name)}
                            onCheckedChange={() => handleAssigneeToggle(emp.name)}
                          />
                          <label
                            htmlFor={`emp-${emp.id}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {emp.name} <span className="text-muted-foreground">({emp.group})</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>시작일</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn("justify-start text-left font-normal", !startDate && "text-muted-foreground")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP", { locale: ko }) : "날짜 선택"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label>종료일</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn("justify-start text-left font-normal", !endDate && "text-muted-foreground")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? format(endDate, "PPP", { locale: ko }) : "날짜 선택"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={endDate} onSelect={setEndDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              취소
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!title || !priority || !startDate || !endDate || selectedAssignees.length === 0 || !group}
            >
              작업 생성
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>작업 상세</DialogTitle>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-lg border bg-muted/30">
                <div className="rounded-lg p-2 bg-primary/10 shrink-0">
                  <Briefcase className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-lg">{selectedTask.title}</h3>
                    <Badge variant={selectedTask.priority === "높음" ? "destructive" : "secondary"}>
                      {selectedTask.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedTask.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">기간</p>
                  <p className="text-sm font-medium">
                    {selectedTask.startDate} ~ {selectedTask.endDate}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">상태</p>
                  <Badge
                    variant={selectedTask.status === "진행중" ? "default" : "outline"}
                    className={selectedTask.status === "진행중" ? "bg-emerald-600" : ""}
                  >
                    {selectedTask.status}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">그룹</p>
                <Badge variant="outline">{selectedTask.group}</Badge>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">담당자</p>
                <div className="flex flex-wrap gap-2">
                  {selectedTask.assignees.map((assignee, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-full bg-muted px-3 py-1">
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className={`text-xs ${avatarColors[i % avatarColors.length]}`}>
                          {assignee.slice(0, 1)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{assignee}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
