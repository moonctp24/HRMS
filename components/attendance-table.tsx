"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface AttendanceTableProps {
  selectedCompany: string
}

const attendanceData = [
  { id: 1, name: "김민수", company: "테크솔루션", department: "개발팀", status: "정상" },
  { id: 2, name: "이서연", company: "데이터웍스", department: "분석팀", status: "정상" },
  { id: 3, name: "박준혁", company: "스마트시스템즈", department: "기획팀", status: "미출근" },
  { id: 4, name: "최유진", company: "이노데브", department: "디자인팀", status: "정상" },
  { id: 5, name: "정태훈", company: "테크솔루션", department: "개발팀", status: "정상" },
  { id: 6, name: "한소희", company: "데이터웍스", department: "분석팀", status: "정상" },
  { id: 7, name: "오현우", company: "스마트시스템즈", department: "운영팀", status: "미출근" },
  { id: 8, name: "신예은", company: "이노데브", department: "개발팀", status: "정상" },
]

const statusColors: Record<string, string> = {
  정상: "bg-emerald-100 text-emerald-700 border-emerald-200",
  미출근: "bg-rose-100 text-rose-700 border-rose-200",
}

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
]

export function AttendanceTable({ selectedCompany }: AttendanceTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const filteredData =
    selectedCompany === "all"
      ? attendanceData
      : attendanceData.filter((item) => item.company.toLowerCase().includes(selectedCompany.toLowerCase()))

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage)

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <div>
          <CardTitle className="text-lg font-semibold">실시간 근태 현황</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">협력사 직원들의 출근 상태</p>
        </div>
        <Badge variant="secondary" className="px-3 py-1 font-medium">
          {filteredData.length}명
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[200px] font-semibold">직원</TableHead>
              <TableHead className="font-semibold">협력사</TableHead>
              <TableHead className="font-semibold">상태</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((row, index) => (
              <TableRow key={row.id} className="hover:bg-muted/30">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 border">
                      <AvatarFallback className={avatarColors[index % avatarColors.length]}>
                        {row.name.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{row.name}</p>
                      <p className="text-xs text-muted-foreground">{row.department}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{row.company}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`border ${statusColors[row.status]}`}>
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>상세 보기</DropdownMenuItem>
                      <DropdownMenuItem>근태 수정</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between border-t px-6 py-4">
          <p className="text-sm text-muted-foreground">
            {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredData.length)} / {filteredData.length}명
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              이전
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              다음
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
