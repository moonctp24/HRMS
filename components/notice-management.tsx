"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react"

const notices = [
  {
    id: 1,
    title: "12월 연말 정산 안내",
    content: "연말 정산 관련 서류 제출 기한...",
    date: "2024-12-15",
    views: 124,
    isPublished: true,
  },
  {
    id: 2,
    title: "안전 교육 일정 변경 공지",
    content: "기존 예정된 안전 교육 일정이...",
    date: "2024-12-14",
    views: 89,
    isPublished: true,
  },
  {
    id: 3,
    title: "연말 휴무일 안내",
    content: "2024년 연말 휴무일은...",
    date: "2024-12-12",
    views: 156,
    isPublished: true,
  },
  {
    id: 4,
    title: "신규 출입 시스템 도입 안내",
    content: "새로운 출입 시스템이...",
    date: "2024-12-10",
    views: 201,
    isPublished: true,
  },
]

export function NoticeManagement() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const handleSubmit = () => {
    console.log({ title, content })
    setDialogOpen(false)
    setTitle("")
    setContent("")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">공지사항 관리</h1>
          <p className="text-sm text-muted-foreground">공지사항을 작성하고 관리합니다</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          공지 작성
        </Button>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-lg font-semibold">공지사항 목록</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">제목</TableHead>
                <TableHead className="font-semibold">작성일</TableHead>
                <TableHead className="font-semibold">조회수</TableHead>
                <TableHead className="font-semibold">상태</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notices.map((notice) => (
                <TableRow key={notice.id} className="hover:bg-muted/30">
                  <TableCell>
                    <p className="font-medium">{notice.title}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[300px]">{notice.content}</p>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{notice.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Eye className="h-4 w-4" />
                      <span>{notice.views}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={notice.isPublished ? "default" : "secondary"}>
                      {notice.isPublished ? "게시중" : "비공개"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          미리보기
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          수정
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>공지사항 작성</DialogTitle>
            <DialogDescription>새로운 공지사항을 작성합니다.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">제목</Label>
              <Input
                id="title"
                placeholder="공지사항 제목을 입력하세요"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="content">내용</Label>
              <Textarea
                id="content"
                placeholder="공지사항 내용을 입력하세요"
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              취소
            </Button>
            <Button onClick={handleSubmit} disabled={!title || !content}>
              게시
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
