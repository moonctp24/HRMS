"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Mail,
  Building2,
  Briefcase,
  Calendar,
  UserCheck,
  Save,
  BarChart3,
  CheckCircle,
  Palmtree,
  ClipboardList,
} from "lucide-react"

const initialUserInfo = {
  name: "김민수",
  email: "minsu.kim@partner.com",
  phone: "010-1234-5678",
  emergencyContact: "010-9876-5432",
  company: "테크솔루션",
  department: "개발팀",
  position: "시니어 개발자",
  mainTask: "프론트엔드 개발",
  substitute: "이서연",
  joinDate: "2022-03-15",
}

const monthlyStats = {
  attendanceDays: 22,
  attendanceCount: 22,
  leaveDays: 2,
  tasksCompleted: 15,
  tasksTotal: 18,
}

export function MyInfoPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [userInfo, setUserInfo] = useState(initialUserInfo)
  const [editForm, setEditForm] = useState(initialUserInfo)

  const handleSave = () => {
    setUserInfo(editForm)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm(userInfo)
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">내 정보</h1>
          <p className="text-sm text-muted-foreground">개인 정보 및 근무 정보를 확인하고 수정합니다</p>
        </div>
        {isEditing ? (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              취소
            </Button>
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              정보 수정
            </Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            정보 수정
          </Button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="shadow-sm lg:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 border-4 border-primary/20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-semibold">
                  {userInfo.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <h2 className="mt-4 text-xl font-semibold">{userInfo.name}</h2>
              <p className="text-sm text-muted-foreground">{userInfo.position}</p>
              <Badge className="mt-2">{userInfo.company}</Badge>

              <div className="mt-6 w-full space-y-3">
                {isEditing ? (
                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-left text-xs text-muted-foreground">
                      이메일
                    </Label>
                    <Input
                      id="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-3 rounded-lg border p-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{userInfo.email}</span>
                  </div>
                )}
                {isEditing ? (
                  <div className="grid gap-2">
                    <Label htmlFor="phone" className="text-left text-xs text-muted-foreground">
                      연락처
                    </Label>
                    <Input
                      id="phone"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-3 rounded-lg border p-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{userInfo.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="shadow-sm">
            <CardHeader className="border-b pb-4">
              <CardTitle className="text-lg font-semibold">근무 정보</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <div className="rounded-lg bg-blue-100 p-2">
                    <Building2 className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">소속</p>
                    <p className="font-medium">
                      {userInfo.company} / {userInfo.department}
                    </p>
                  </div>
                </div>
                {isEditing ? (
                  <div className="rounded-lg border p-4">
                    <Label htmlFor="mainTask" className="text-xs text-muted-foreground">
                      주 업무
                    </Label>
                    <Input
                      id="mainTask"
                      className="mt-1"
                      value={editForm.mainTask}
                      onChange={(e) => setEditForm({ ...editForm, mainTask: e.target.value })}
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-3 rounded-lg border p-4">
                    <div className="rounded-lg bg-purple-100 p-2">
                      <Briefcase className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">주 업무</p>
                      <p className="font-medium">{userInfo.mainTask}</p>
                    </div>
                  </div>
                )}
                {isEditing ? (
                  <div className="rounded-lg border p-4">
                    <Label htmlFor="substitute" className="text-xs text-muted-foreground">
                      대직자
                    </Label>
                    <Input
                      id="substitute"
                      className="mt-1"
                      value={editForm.substitute}
                      onChange={(e) => setEditForm({ ...editForm, substitute: e.target.value })}
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-3 rounded-lg border p-4">
                    <div className="rounded-lg bg-emerald-100 p-2">
                      <UserCheck className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">대직자</p>
                      <p className="font-medium">{userInfo.substitute}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <div className="rounded-lg bg-amber-100 p-2">
                    <Calendar className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">입사일</p>
                    <p className="font-medium">{userInfo.joinDate}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="border-b pb-4">
              <CardTitle className="text-lg font-semibold">비상 연락처</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              {isEditing ? (
                <div className="grid gap-2">
                  <Label htmlFor="emergencyContact" className="text-xs text-muted-foreground">
                    비상 연락처
                  </Label>
                  <Input
                    id="emergencyContact"
                    value={editForm.emergencyContact}
                    onChange={(e) => setEditForm({ ...editForm, emergencyContact: e.target.value })}
                  />
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <div className="rounded-lg bg-rose-100 p-2">
                    <Phone className="h-5 w-5 text-rose-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">비상 연락처</p>
                    <p className="font-medium">{userInfo.emergencyContact}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="border-b pb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-semibold">리포트 통계</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                    <span className="text-sm text-muted-foreground">월간 출근</span>
                  </div>
                  <p className="text-2xl font-bold text-emerald-600">{monthlyStats.attendanceDays}일</p>
                  <p className="text-xs text-muted-foreground">{monthlyStats.attendanceCount}회 출근</p>
                </div>
                <div className="rounded-lg border p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Palmtree className="h-5 w-5 text-blue-600" />
                    <span className="text-sm text-muted-foreground">휴가 사용</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{monthlyStats.leaveDays}일</p>
                  <p className="text-xs text-muted-foreground">이번 달 사용</p>
                </div>
                <div className="rounded-lg border p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <ClipboardList className="h-5 w-5 text-purple-600" />
                    <span className="text-sm text-muted-foreground">작업 완료</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">
                    {monthlyStats.tasksCompleted}/{monthlyStats.tasksTotal}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((monthlyStats.tasksCompleted / monthlyStats.tasksTotal) * 100)}% 완료율
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
