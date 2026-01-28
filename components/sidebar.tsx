"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  User,
  CalendarDays,
  Users,
  Palmtree,
  ClipboardList,
  Megaphone,
  ChevronLeft,
  LogOut,
  Clock,
  Shield,
  UserCircle,
  LayoutDashboard,
  Briefcase,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface SidebarProps {
  isAdminMode: boolean
  onModeChange: (adminMode: boolean) => void
  activeMenu: string
  onMenuChange: (menu: string) => void
  canAccessAdmin: boolean
  userName: string
  userPosition: string
  userMainTask?: string
}

const userNavItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "대시보드" },
  { id: "myinfo", icon: User, label: "내정보" },
  { id: "leave-request", icon: Palmtree, label: "휴가 신청" },
  { id: "schedule", icon: CalendarDays, label: "스케줄" },
]

const adminNavItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "대시보드" },
  { id: "employee", icon: Users, label: "직원관리" },
  { id: "leave", icon: Palmtree, label: "휴가관리" },
  { id: "task", icon: ClipboardList, label: "작업배정" },
  { id: "notice", icon: Megaphone, label: "공지사항" },
]

export function Sidebar({
  isAdminMode,
  onModeChange,
  activeMenu,
  onMenuChange,
  canAccessAdmin,
  userName,
  userPosition,
  userMainTask = "프론트엔드 개발",
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  const navItems = isAdminMode ? adminNavItems : userNavItems

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex h-screen flex-col border-r border-border bg-card shadow-sm transition-all duration-300",
          collapsed ? "w-16" : "w-64",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Clock className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">근태관리</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-8 w-8 text-muted-foreground hover:text-foreground", collapsed && "mx-auto")}
            onClick={() => setCollapsed(!collapsed)}
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </Button>
        </div>

        {!collapsed && (
          <div className="border-b border-border p-4">
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="h-10 w-10 border">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {userName.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">{userPosition}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted/30 px-3 py-2 mb-3">
              <Briefcase className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-xs text-muted-foreground truncate">{userMainTask}</span>
            </div>
            {canAccessAdmin && (
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <div className="flex items-center gap-2">
                  {isAdminMode ? (
                    <Shield className="h-4 w-4 text-primary" />
                  ) : (
                    <UserCircle className="h-4 w-4 text-muted-foreground" />
                  )}
                  <Label htmlFor="mode-switch" className="text-sm font-medium cursor-pointer">
                    {isAdminMode ? "관리자 모드" : "일반 모드"}
                  </Label>
                </div>
                <Switch id="mode-switch" checked={isAdminMode} onCheckedChange={onModeChange} />
              </div>
            )}
          </div>
        )}

        {collapsed && (
          <div className="border-b border-border p-3 space-y-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex justify-center">
                  <Avatar className="h-10 w-10 border">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {userName.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">
                <div>
                  <p>
                    {userName} ({userPosition})
                  </p>
                  <p className="text-xs text-muted-foreground">{userMainTask}</p>
                </div>
              </TooltipContent>
            </Tooltip>
            {canAccessAdmin && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full h-10"
                    onClick={() => onModeChange(!isAdminMode)}
                  >
                    {isAdminMode ? (
                      <Shield className="h-5 w-5 text-primary" />
                    ) : (
                      <UserCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  {isAdminMode ? "관리자 모드" : "일반 모드"} (클릭하여 전환)
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        )}

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onMenuChange(item.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    activeMenu === item.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </button>
              </TooltipTrigger>
              {collapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
            </Tooltip>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive",
                )}
              >
                <LogOut className="h-5 w-5 shrink-0" />
                {!collapsed && <span>로그아웃</span>}
              </button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">로그아웃</TooltipContent>}
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  )
}
