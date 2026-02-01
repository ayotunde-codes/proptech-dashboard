"use client"

import { useState } from "react"
import { CalendarDrawer } from "./calendar-drawer"
import { BudgetModal } from "./budget-modal"
import { NavigationTabs } from "./navigation-tabs"
import Image from "next/image"
import logo from '@/assets/images/Logo.png'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { HamburgerButton, MobileMenuOverlay } from "./mobile-menu"
import { CalendarIcon, SearchIcon, PayoutIcon, MarketPlaceIcon, BudgetIcon } from "@/icons"

export function Navbar() {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [isBudgetOpen, setIsBudgetOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <TooltipProvider delayDuration={100}>
      <nav className="w-full">
        {/* Top Bar */}
        <div className="bg-[#004D40] text-white py-4 md:py-7">
          <div className="container flex items-center justify-between">
            <Image 
              src={logo} 
              alt="logo" 
              width={200} 
              height={26} 
              className="object-contain w-[140px] md:w-[200px]" 
            />

            {/* Desktop Icons - Hidden on mobile */}
            <div className="hidden md:flex items-center gap-5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button onClick={() => setIsBudgetOpen(true)} className="cursor-pointer">
                    <BudgetIcon />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  Budgeting
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button onClick={() => setIsCalendarOpen(true)} className="cursor-pointer">
                    <CalendarIcon />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  Calendar
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="cursor-not-allowed">
                    <SearchIcon />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  Search Activity
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="cursor-not-allowed">
                    <PayoutIcon />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  Payout Center
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="cursor-not-allowed">
                    <MarketPlaceIcon />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  Marketplace
                </TooltipContent>
              </Tooltip>
                <div className="w-10 h-10 rounded-full bg-white text-[#004D40] flex items-center justify-center font-medium text-[23px] leading-[130%]">
                  D
                </div>
            </div>

            {/* Mobile: User Avatar + Hamburger */}
            <div className="flex md:hidden items-center gap-3">

                <div className="w-7 h-7 rounded-full bg-white text-[#004D40] flex items-center justify-center font-bold text-xs">
                  D
                </div>
            
              <HamburgerButton 
                isOpen={isMobileMenuOpen} 
                onClick={() => setIsMobileMenuOpen(prev => !prev)} 
              />
            </div>
          </div>
        </div>

        {/* Desktop Navigation Tabs - Hidden on mobile */}
        <div className="hidden md:block">
          <NavigationTabs />
        </div>

        {/* Mobile Menu Overlay */}
        <MobileMenuOverlay 
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          onOpenBudget={() => setIsBudgetOpen(true)}
          onOpenCalendar={() => setIsCalendarOpen(true)}
        />

        <CalendarDrawer open={isCalendarOpen} onOpenChange={setIsCalendarOpen} />
        <BudgetModal open={isBudgetOpen} onOpenChange={setIsBudgetOpen} />
      </nav>
    </TooltipProvider>
  )
}
