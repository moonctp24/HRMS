"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

interface LeaveRequest {
  id: number
  startDate: string
  endDate: string
  status: string
  reason: string
}

interface LeaveCancelDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  leaveRequests: LeaveRequest[]
}

export function LeaveCancelDialog({ open, onOpenChange, leaveRequests }: LeaveCancelDialogProps) {
  const [selectedId, setSelectedId] = useState<string>("")

  const handleCancel = () => {
    if (selectedId) {
      // Handle cancel logic here
      onOpenChange(false)
      setSelectedId("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>휴가 취소</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <p className="text-sm text-muted-foreground">취소할 휴가를 선택해주세요.</p>
          <RadioGroup value={selectedId} onValueChange={setSelectedId}>
            {leaveRequests.map((request) => (
              <div
                key={request.id}
                className="flex items-center space-x-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/50"
              >
                <RadioGroupItem value={String(request.id)} id={`leave-${request.id}`} />
                <Label htmlFor={`leave-${request.id}`} className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">
                        {request.startDate} ~ {request.endDate}
                      </p>
                      <p className="text-xs text-muted-foreground">{request.reason}</p>
                    </div>
                    <Badge
                      variant={request.status === "승인" ? "default" : "secondary"}
                      className={request.status === "승인" ? "bg-emerald-600" : ""}
                    >
                      {request.status}
                    </Badge>
                  </div>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            닫기
          </Button>
          <Button variant="destructive" onClick={handleCancel} disabled={!selectedId}>
            취소하기
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
