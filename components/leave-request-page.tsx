"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Palmtree, CalendarIcon } from "lucide-react"
import { LeaveRequestDialog } from "@/components/leave-request-dialog"
import { LeaveCancelDialog } from "@/components/leave-cancel-dialog"

const leaveTypes = [
  { type: "연차", total: 15, used: 3, remaining: 12 },
  { type: "대체휴가", total: 2, used: 0, remaining: 2 },
  { type: "재량휴가", total: 3, used: 1, remaining: 2 },
  { type: "생일휴가", total: 1, used: 0, remaining: 1 },
  { type: "기타휴가", total: 0, used: 0, remaining: 0 },
]

const leaveRequests = [
  { id: 1, startDate: "2024-12-24", endDate: "2024-12-25", status: "승인", reason: "연말 휴가", type: "연차" },
  { id: 2, startDate: "2025-01-02", endDate: "2025-01-03", status: "대기", reason: "개인 사유", type: "연차" },
  { id: 3, startDate: "2024-11-15", endDate: "2024-11-15", status: "승인", reason: "생일", type: "생일휴가" },
]

const totalRemaining = leaveTypes.reduce((sum, lt) => sum + lt.remaining, 0)
const totalUsed = leaveTypes.reduce((sum, lt) => sum + lt.used, 0)

export function LeaveRequestPage() {
  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false)
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">휴가 신청</h1>
          <p className="text-sm text-muted-foreground">휴가 현황을 확인하고 신청할 수 있습니다</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setLeaveDialogOpen(true)}>
            <Palmtree className="mr-2 h-4 w-4" />
            휴가 신청
          </Button>
          <Button variant="outline" onClick={() => setCancelDialogOpen(true)}>
            휴가 취소
          </Button>
        </div>
      </div>

      {/* Leave Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-600">{totalRemaining}</p>
              <p className="text-sm text-muted-foreground mt-1">총 잔여 휴가</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">{totalUsed}</p>
              <p className="text-sm text-muted-foreground mt-1">총 사용 휴가</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm lg:col-span-2">
          <CardContent className="pt-6">
            <div className="flex items-center justify-around">
              {leaveTypes.slice(0, 4).map((lt) => (
                <div key={lt.type} className="text-center">
                  <p className="text-xl font-bold">{lt.remaining}</p>
                  <p className="text-xs text-muted-foreground">{lt.type}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leave Type Details */}
      <Card className="shadow-sm">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-lg font-semibold">휴가 종류별 현황</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {leaveTypes.map((lt) => (
              <div key={lt.type} className="rounded-lg border p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{lt.type}</span>
                  <Badge variant="outline">{lt.remaining}일</Badge>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>총 {lt.total}일</span>
                  <span>사용 {lt.used}일</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: lt.total > 0 ? `${(lt.remaining / lt.total) * 100}%` : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Leave Request History */}
      <Card className="shadow-sm">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-lg font-semibold">휴가 신청 내역</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ul className="divide-y">
            {leaveRequests.map((request) => (
              <li
                key={request.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-emerald-100 p-2">
                    <CalendarIcon className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">
                        {request.startDate} ~ {request.endDate}
                      </p>
                      <Badge variant="outline">{request.type}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{request.reason}</p>
                  </div>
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
        </CardContent>
      </Card>

      <LeaveRequestDialog open={leaveDialogOpen} onOpenChange={setLeaveDialogOpen} />
      <LeaveCancelDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen} leaveRequests={leaveRequests} />
    </div>
  )
}
