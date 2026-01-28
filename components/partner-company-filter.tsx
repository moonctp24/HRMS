"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calendar, Download, RefreshCw } from "lucide-react"

interface PartnerCompanyFilterProps {
  selectedCompany: string
  onCompanyChange: (value: string) => void
  dateRange: string
  onDateRangeChange: (value: string) => void
}

const companies = [
  { value: "all", label: "전체 협력사" },
  { value: "techsol", label: "테크솔루션" },
  { value: "dataworks", label: "데이터웍스" },
  { value: "smartsys", label: "스마트시스템즈" },
  { value: "innodev", label: "이노데브" },
]

const dateRanges = [
  { value: "today", label: "오늘" },
  { value: "week", label: "이번 주" },
  { value: "month", label: "이번 달" },
  { value: "custom", label: "기간 선택" },
]

export function PartnerCompanyFilter({
  selectedCompany,
  onCompanyChange,
  dateRange,
  onDateRangeChange,
}: PartnerCompanyFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select value={selectedCompany} onValueChange={onCompanyChange}>
        <SelectTrigger className="w-[160px] border shadow-sm">
          <SelectValue placeholder="협력사 선택" />
        </SelectTrigger>
        <SelectContent>
          {companies.map((company) => (
            <SelectItem key={company.value} value={company.value}>
              {company.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={dateRange} onValueChange={onDateRangeChange}>
        <SelectTrigger className="w-[140px] border shadow-sm">
          <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
          <SelectValue placeholder="기간 선택" />
        </SelectTrigger>
        <SelectContent>
          {dateRanges.map((range) => (
            <SelectItem key={range.value} value={range.value}>
              {range.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button variant="outline" size="icon" className="shadow-sm bg-transparent">
        <RefreshCw className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="icon" className="shadow-sm bg-transparent">
        <Download className="h-4 w-4" />
      </Button>
    </div>
  )
}
