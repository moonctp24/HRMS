"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Clock, CheckCircle2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const departments = ["개발팀", "분석팀", "기획팀", "디자인팀", "경영지원팀", "보안팀"]

export function SignupPage() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    passwordConfirm: "",
    name: "",
    phone: "",
    department: "",
  })
  const [isIdChecked, setIsIdChecked] = useState(false)
  const [isIdAvailable, setIsIdAvailable] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [termsDialogOpen, setTermsDialogOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleIdCheck = () => {
    // Simulate ID availability check
    if (formData.username.length >= 4) {
      setIsIdChecked(true)
      setIsIdAvailable(true)
    } else {
      setIsIdChecked(true)
      setIsIdAvailable(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!isIdAvailable) {
      toast({
        title: "아이디 중복 확인",
        description: "아이디 중복 확인을 해주세요.",
        variant: "destructive",
      })
      return
    }

    if (formData.password !== formData.passwordConfirm) {
      toast({
        title: "비밀번호 불일치",
        description: "비밀번호와 비밀번호 확인이 일치하지 않습니다.",
        variant: "destructive",
      })
      return
    }

    if (!agreedToTerms) {
      toast({
        title: "약관 동의 필요",
        description: "개인정보수집 및 약관에 동의해주세요.",
        variant: "destructive",
      })
      return
    }

    // Submit signup request
    setIsSubmitted(true)
    toast({
      title: "가입 요청 완료",
      description: "가입 요청이 접수되었습니다. 관리자 승인 후 로그인 할 수 있어요.",
    })
  }

  const handleAgreeTerms = () => {
    setAgreedToTerms(true)
    setTermsDialogOpen(false)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center py-8">
              <div className="rounded-full bg-emerald-100 p-4 mb-4">
                <CheckCircle2 className="h-12 w-12 text-emerald-600" />
              </div>
              <h2 className="text-xl font-semibold mb-2">가입 신청 완료</h2>
              <p className="text-muted-foreground">
                가입 요청이 접수되었습니다.
                <br />
                관리자 승인 후 로그인 할 수 있어요.
              </p>
              <Button className="mt-6" onClick={() => window.location.reload()}>
                로그인 페이지로
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Clock className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl">가입하기</CardTitle>
          <CardDescription>협력사 근태관리 시스템에 가입합니다</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username with duplicate check */}
            <div className="space-y-2">
              <Label htmlFor="username">아이디</Label>
              <div className="flex gap-2">
                <Input
                  id="username"
                  placeholder="아이디를 입력하세요"
                  value={formData.username}
                  onChange={(e) => {
                    setFormData({ ...formData, username: e.target.value })
                    setIsIdChecked(false)
                    setIsIdAvailable(false)
                  }}
                />
                <Button type="button" variant="outline" onClick={handleIdCheck}>
                  중복확인
                </Button>
              </div>
              {isIdChecked && (
                <p className={`text-xs ${isIdAvailable ? "text-emerald-600" : "text-destructive"}`}>
                  {isIdAvailable ? "사용 가능한 아이디입니다." : "이미 사용 중이거나 사용할 수 없는 아이디입니다."}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            {/* Password Confirm */}
            <div className="space-y-2">
              <Label htmlFor="passwordConfirm">비밀번호 확인</Label>
              <Input
                id="passwordConfirm"
                type="password"
                placeholder="비밀번호를 다시 입력하세요"
                value={formData.passwordConfirm}
                onChange={(e) => setFormData({ ...formData, passwordConfirm: e.target.value })}
              />
              {formData.passwordConfirm && formData.password !== formData.passwordConfirm && (
                <p className="text-xs text-destructive">비밀번호가 일치하지 않습니다.</p>
              )}
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">성명</Label>
              <Input
                id="name"
                placeholder="이름을 입력하세요"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">연락처</Label>
              <Input
                id="phone"
                placeholder="010-0000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            {/* Department */}
            <div className="space-y-2">
              <Label>소속 파트</Label>
              <Select value={formData.department} onValueChange={(v) => setFormData({ ...formData, department: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="소속 파트를 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              />
              <div className="flex items-center gap-1">
                <Label htmlFor="terms" className="text-sm cursor-pointer">
                  개인정보수집 및 약관에 동의합니다
                </Label>
                <Button
                  type="button"
                  variant="link"
                  className="h-auto p-0 text-xs text-primary"
                  onClick={() => setTermsDialogOpen(true)}
                >
                  [전문보기]
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={
                !formData.username ||
                !formData.password ||
                !formData.passwordConfirm ||
                !formData.name ||
                !formData.phone ||
                !formData.department ||
                !agreedToTerms ||
                !isIdAvailable
              }
            >
              가입 신청
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Terms Dialog */}
      <Dialog open={termsDialogOpen} onOpenChange={setTermsDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>개인정보수집 및 이용 약관</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-muted-foreground space-y-4 py-4">
            <p className="font-semibold text-foreground">제1조 (목적)</p>
            <p>
              본 약관은 협력사 근태관리 시스템(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및
              책임사항을 규정함을 목적으로 합니다.
            </p>
            <p className="font-semibold text-foreground">제2조 (개인정보의 수집 항목)</p>
            <p>회사는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다:</p>
            <ul className="list-disc list-inside pl-2">
              <li>필수항목: 성명, 아이디, 비밀번호, 연락처, 소속 파트</li>
              <li>선택항목: 이메일, 비상연락처</li>
            </ul>
            <p className="font-semibold text-foreground">제3조 (개인정보의 수집 및 이용 목적)</p>
            <p>수집한 개인정보는 다음의 목적을 위해 이용됩니다:</p>
            <ul className="list-disc list-inside pl-2">
              <li>서비스 제공 및 운영</li>
              <li>회원 관리 및 본인 확인</li>
              <li>근태 관리 및 기록</li>
              <li>공지사항 전달</li>
            </ul>
            <p className="font-semibold text-foreground">제4조 (개인정보의 보유 및 이용 기간)</p>
            <p>
              회사는 개인정보 수집 및 이용 목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 단, 관계 법령에 따라
              보존할 필요가 있는 경우 법령에서 정한 기간 동안 보관합니다.
            </p>
            <p className="font-semibold text-foreground">제5조 (동의 거부권 및 불이익)</p>
            <p>
              이용자는 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 다만, 필수 항목에 대한 동의를 거부할
              경우 서비스 이용이 제한될 수 있습니다.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTermsDialogOpen(false)}>
              닫기
            </Button>
            <Button onClick={handleAgreeTerms}>동의</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
