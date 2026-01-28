"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Search, Plus, MoreHorizontal, ChevronLeft, ChevronRight, Check, X } from "lucide-react"

const employees = [
  {
    id: 1,
    name: "김민수",
    company: "테크솔루션",
    department: "개발팀",
    position: "시니어 개발자",
    phone: "010-1234-5678",
    status: "재직",
  },
  {
    id: 2,
    name: "이서연",
    company: "데이터웍스",
    department: "분석팀",
    position: "데이터 분석가",
    phone: "010-2345-6789",
    status: "재직",
  },
  {
    id: 3,
    name: "박준혁",
    company: "스마트시스템즈",
    department: "기획팀",
    position: "PM",
    phone: "010-3456-7890",
    status: "휴직",
  },
  {
    id: 4,
    name: "최유진",
    company: "이노데브",
    department: "디자인팀",
    position: "UI 디자이너",
    phone: "010-4567-8901",
    status: "재직",
  },
  {
    id: 5,
    name: "정태훈",
    company: "테크솔루션",
    department: "개발팀",
    position: "주니어 개발자",
    phone: "010-5678-9012",
    status: "재직",
  },
]

const pendingSignups = [
  {
    id: 101,
    username: "newuser01",
    name: "홍길동",
    phone: "010-1111-2222",
    department: "개발팀",
    requestDate: "2024-12-15",
  },
  {
    id: 102,
    username: "newuser02",
    name: "김철수",
    phone: "010-3333-4444",
    department: "디자인팀",
    requestDate: "2024-12-16",
  },
]

const companies = ["전체", "테크솔루션", "데이터웍스", "스마트시스템즈", "이노데브"]

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
]

export function EmployeeManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCompany, setSelectedCompany] = useState("전체")
  const [registrationDialogOpen, setRegistrationDialogOpen] = useState(false)
  const [selectedSignup, setSelectedSignup] = useState<(typeof pendingSignups)[0] | null>(null)

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.includes(searchQuery) || emp.company.includes(searchQuery) || emp.department.includes(searchQuery)
    const matchesCompany = selectedCompany === "전체" || emp.company === selectedCompany
    return matchesSearch && matchesCompany
  })

  const handleApprove = (signup: (typeof pendingSignups)[0]) => {
    console.log("Approved:", signup)
    setSelectedSignup(null)
    // In real app, would update the database and send notification
  }

  const handleReject = (signup: (typeof pendingSignups)[0]) => {
    console.log("Rejected:", signup)
    setSelectedSignup(null)
    // In real app, would update the database and send notification
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">직원 관리</h1>
          <p className="text-sm text-muted-foreground">협력사 직원 정보를 관리합니다</p>
        </div>
        <Button onClick={() => setRegistrationDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          직원 등록
          {pendingSignups.length > 0 && (
            <Badge variant="destructive" className="ml-2">
              {pendingSignups.length}
            </Badge>
          )}
        </Button>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="border-b pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-lg font-semibold">직원 목록</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                <SelectTrigger className="w-full sm:w-[160px]">
                  <SelectValue placeholder="협력사 선택" />
                </SelectTrigger>
                <SelectContent>
                  {companies.map((company) => (
                    <SelectItem key={company} value={company}>
                      {company}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="이름, 협력사, 부서 검색..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">직원</TableHead>
                <TableHead className="font-semibold">협력사</TableHead>
                <TableHead className="font-semibold">직책</TableHead>
                <TableHead className="font-semibold">연락처</TableHead>
                <TableHead className="font-semibold">상태</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((emp, index) => (
                <TableRow key={emp.id} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border">
                        <AvatarFallback className={avatarColors[index % avatarColors.length]}>
                          {emp.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{emp.name}</p>
                        <p className="text-xs text-muted-foreground">{emp.department}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{emp.company}</TableCell>
                  <TableCell>{emp.position}</TableCell>
                  <TableCell className="font-mono text-sm">{emp.phone}</TableCell>
                  <TableCell>
                    <Badge variant={emp.status === "재직" ? "default" : "secondary"}>{emp.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>상세 보기</DropdownMenuItem>
                        <DropdownMenuItem>정보 수정</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">삭제</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between border-t px-6 py-4">
            <p className="text-sm text-muted-foreground">총 {filteredEmployees.length}명</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="h-4 w-4 mr-1" />
                이전
              </Button>
              <Button variant="outline" size="sm" disabled>
                다음
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={registrationDialogOpen} onOpenChange={setRegistrationDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>가입 신청 목록</DialogTitle>
            <DialogDescription>승인 대기 중인 가입 신청을 확인하고 처리합니다.</DialogDescription>
          </DialogHeader>
          {pendingSignups.length > 0 ? (
            <div className="space-y-3 py-4">
              {pendingSignups.map((signup) => (
                <div
                  key={signup.id}
                  className="flex items-center justify-between rounded-lg border p-4 cursor-pointer hover:bg-muted/30"
                  onClick={() => setSelectedSignup(signup)}
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border">
                      <AvatarFallback className="bg-primary/10 text-primary">{signup.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{signup.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {signup.department} · {signup.requestDate}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">승인 대기</Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-muted-foreground">대기 중인 가입 신청이 없습니다.</div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedSignup} onOpenChange={() => setSelectedSignup(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>가입 신청 정보</DialogTitle>
          </DialogHeader>
          {selectedSignup && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                    {selectedSignup.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedSignup.name}</h3>
                  <p className="text-sm text-muted-foreground">@{selectedSignup.username}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between rounded-lg border p-3">
                  <span className="text-sm text-muted-foreground">연락처</span>
                  <span className="text-sm font-medium">{selectedSignup.phone}</span>
                </div>
                <div className="flex justify-between rounded-lg border p-3">
                  <span className="text-sm text-muted-foreground">소속 파트</span>
                  <span className="text-sm font-medium">{selectedSignup.department}</span>
                </div>
                <div className="flex justify-between rounded-lg border p-3">
                  <span className="text-sm text-muted-foreground">신청일</span>
                  <span className="text-sm font-medium">{selectedSignup.requestDate}</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              className="text-destructive bg-transparent"
              onClick={() => selectedSignup && handleReject(selectedSignup)}
            >
              <X className="mr-2 h-4 w-4" />
              거부
            </Button>
            <Button onClick={() => selectedSignup && handleApprove(selectedSignup)}>
              <Check className="mr-2 h-4 w-4" />
              승인
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
