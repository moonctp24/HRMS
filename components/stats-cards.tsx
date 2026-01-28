"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, UserCheck, UserX, TrendingUp, TrendingDown } from "lucide-react"

const stats = [
  {
    label: "전체 인원",
    value: "248",
    change: "+12",
    changeLabel: "이번 달",
    trend: "up",
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
  },
  {
    label: "출근",
    value: "206",
    change: "83%",
    changeLabel: "출근율",
    trend: "up",
    icon: UserCheck,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
  },
  {
    label: "미출근",
    value: "42",
    change: "17%",
    changeLabel: "미출근율",
    trend: "down",
    icon: UserX,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    borderColor: "border-rose-200",
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className={`border-l-4 ${stat.borderColor} shadow-sm transition-shadow hover:shadow-md`}>
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                <div className="flex items-center gap-1.5">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5 text-rose-600" />
                  )}
                  <span className={`text-sm font-medium ${stat.color}`}>{stat.change}</span>
                  <span className="text-sm text-muted-foreground">{stat.changeLabel}</span>
                </div>
              </div>
              <div className={`rounded-xl p-3 ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
