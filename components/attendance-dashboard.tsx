"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { AdminDashboard } from "@/components/admin-dashboard"
import { UserDashboard } from "@/components/user-dashboard"

const currentUser = {
  name: "김민수",
  position: "부장", // 부장, 파트장, AA만 관리자 모드 접근 가능
  company: "테크솔루션",
  mainTask: "프론트엔드 개발",
}

const ADMIN_POSITIONS = ["부장", "파트장", "AA"]

export function AttendanceDashboard() {
  const canAccessAdmin = ADMIN_POSITIONS.includes(currentUser.position)
  const [isAdminMode, setIsAdminMode] = useState(canAccessAdmin)
  const [activeMenu, setActiveMenu] = useState("dashboard")

  const handleModeChange = (adminMode: boolean) => {
    if (adminMode && !canAccessAdmin) return // 권한 없으면 관리자 모드 불가
    setIsAdminMode(adminMode)
    setActiveMenu("dashboard")
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        isAdminMode={isAdminMode}
        onModeChange={handleModeChange}
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        canAccessAdmin={canAccessAdmin}
        userName={currentUser.name}
        userPosition={currentUser.position}
        userMainTask={currentUser.mainTask}
      />
      <div className="flex flex-1 flex-col">
        <DashboardHeader isAdminMode={isAdminMode} userName={currentUser.name} />
        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-7xl">
            {isAdminMode ? (
              <AdminDashboard activeMenu={activeMenu} onMenuChange={setActiveMenu} />
            ) : (
              <UserDashboard activeMenu={activeMenu} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
