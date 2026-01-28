"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Check, X } from "lucide-react"

const leaveRequests = [
  {
    id: 1,
    name: "김민수",
    company: "테크솔루션",
    startDate: "2024-12-24",
    endDate: "2024-12-25",
    reason: "연말 휴가",
    status: "대기",
  },
  {
    id: 2,
    name: "이서연",
    company: "데이터웍스",
    startDate: "2025-01-02",
    endDate: "2025-01-03",
    reason: "개인 사유",
    status: "대기",
  },
  {
    id: 3,
    name: "박준혁",
    company: "스마트시스템즈",
    startDate: "2024-12-20",
    endDate: "2024-12-20",
    reason: "병원 예약",
    status: "승인",
  },
  {
    id: 4,
    name: "최유진",
    company: "이노데브",
    startDate: "2024-12-18",
    endDate: "2024-12-19",
    reason: "가족 행사",
    status: "반려",
  },
]

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
]

function LeaveTable({ requests }: { requests: typeof leaveRequests }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="bg-muted/50">
          <TableHead className="font-semibold">직원</TableHead>
          <TableHead className="font-semibold">기간</TableHead>
          <TableHead className="font-semibold">사유</TableHead>
          <TableHead className="font-semibold">상태</TableHead>
          <TableHead className="font-semibold text-center">액션</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request, index) => (
          <TableRow key={request.id} className="hover:bg-muted/30">
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9 border">
                  <AvatarFallback className={avatarColors[index % avatarColors.length]}>
                    {request.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{request.name}</p>
                  <p className="text-xs text-muted-foreground">{request.company}</p>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <p className="text-sm">
                {request.startDate} ~ {request.endDate}
              </p>
            </TableCell>
            <TableCell className="text-muted-foreground">{request.reason}</TableCell>
            <TableCell>
              <Badge
                variant={
                  request.status === "승인" ? "default" : request.status === "반려" ? "destructive" : "secondary"
                }
                className={request.status === "승인" ? "bg-emerald-600" : ""}
              >
                {request.status}
              </Badge>
            </TableCell>
            <TableCell>
              {request.status === "대기" && (
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 bg-transparent"
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-rose-600 hover:text-rose-700 hover:bg-rose-50 bg-transparent"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function LeaveManagement() {
  const pendingRequests = leaveRequests.filter((r) => r.status === "대기")
  const approvedRequests = leaveRequests.filter((r) => r.status === "승인")
  const rejectedRequests = leaveRequests.filter((r) => r.status === "반려")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">휴가 관리</h1>
        <p className="text-sm text-muted-foreground">직원들의 휴가 신청을 관리합니다</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-sm border-l-4 border-amber-200">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">대기중</p>
            <p className="text-2xl font-bold text-amber-600">{pendingRequests.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-l-4 border-emerald-200">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">승인</p>
            <p className="text-2xl font-bold text-emerald-600">{approvedRequests.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-l-4 border-rose-200">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">반려</p>
            <p className="text-2xl font-bold text-rose-600">{rejectedRequests.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-lg font-semibold">휴가 신청 목록</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs defaultValue="all" className="w-full">
            <div className="border-b px-4">
              <TabsList className="bg-transparent h-12">
                <TabsTrigger value="all" className="data-[state=active]:bg-muted">
                  전체 ({leaveRequests.length})
                </TabsTrigger>
                <TabsTrigger value="pending" className="data-[state=active]:bg-muted">
                  대기 ({pendingRequests.length})
                </TabsTrigger>
                <TabsTrigger value="approved" className="data-[state=active]:bg-muted">
                  승인 ({approvedRequests.length})
                </TabsTrigger>
                <TabsTrigger value="rejected" className="data-[state=active]:bg-muted">
                  반려 ({rejectedRequests.length})
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="all" className="m-0">
              <LeaveTable requests={leaveRequests} />
            </TabsContent>
            <TabsContent value="pending" className="m-0">
              <LeaveTable requests={pendingRequests} />
            </TabsContent>
            <TabsContent value="approved" className="m-0">
              <LeaveTable requests={approvedRequests} />
            </TabsContent>
            <TabsContent value="rejected" className="m-0">
              <LeaveTable requests={rejectedRequests} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
