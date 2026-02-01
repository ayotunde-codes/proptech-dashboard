"use client"

import { 
  Dialog, 
  DialogContent, 
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import budgetModalImage from "@/assets/images/budget-modal.png"
import { SettingIcon, TrendUpIcon, FrameIcon } from "@/icons"

interface BudgetModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BudgetModal({ open, onOpenChange }: BudgetModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[438px] gap-0 p-0 overflow-hidden border-none rounded-2xl" showCloseButton={false}>
        <div className="bg-[#0C2841] px-6 pt-6 flex flex-col items-center justify-center text-white relative">
          <Image src={budgetModalImage} alt="Budget Modal" width={385}height={250} className="w-full h-full object-contain" />
        </div>
        <div className="py-6 px-9 md:px-[47px] space-y-6 bg-white">
          <div className="space-y-6">
            <div className="flex gap-3 items-center">
                  <SettingIcon className="size-6" />
              <div className="space-y-1 flex-1">
                <h3 className="font-semibold text-base">Set up annual budgets by account category</h3>
                <p className="text-gray-500 text-xs">Allocate funds across income and expense lines with full visibility.</p>
              </div>
            </div>

            <div className="flex gap-3 items-center">
              <TrendUpIcon className="size-6" />
              <div className="space-y-1 flex-1">
                <h3 className="font-semibold text-base">Track actuals vs budget in real time</h3>
                <p className="text-gray-500 text-xs">See how your community is performing against plan, month by month.</p>
              </div>
            </div>

            <div className="flex gap-3 items-center">
              <FrameIcon className="size-6" />
              <div className="space-y-1 flex-1">
                <h3 className="font-semibold text-base">Adjust figures and forecast with ease</h3>
                <p className="text-gray-500 text-xs">Edit amounts, apply percentage changes, or roll forward last year’s data—all in one place.</p>
              </div>
            </div>
          </div>

          <Button className="w-full bg-[#1A1A1A] hover:bg-black text-white py-4 text-base font-medium rounded-2xl">
            Create Budget
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
