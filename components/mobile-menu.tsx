"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import Image from "next/image"
import logo from '@/assets/images/Logo.png'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { X } from "lucide-react"
import { BudgetIcon } from "@/icons/budget-icon"
import { CalendarIcon } from "@/icons/calendar-icon"
import { SearchIcon } from "@/icons/search-icon"
import { PayoutIcon } from "@/icons/payout-icon"
import { MarketPlaceIcon } from "@/icons/market-place-icon"
import { HomeIcon, ToolboxIcon, ProfileIcon, ArticleIcon, ScrollIcon, TaskSquareIcon } from "@/icons"

gsap.registerPlugin(useGSAP)

// Type for custom icons that accept className and variant props
type IconComponent = React.ComponentType<{ 
  className?: string
  variant?: "solid" | "outline"
}>

interface NavLink {
  title: string
  icon: IconComponent
  href: string
}

const NAV_LINKS: NavLink[] = [
  { title: "Dashboard", icon: HomeIcon, href: "/" },
  { title: "Listings", icon: ToolboxIcon, href: "/listings" },
  { title: "Users", icon: ProfileIcon, href: "/users" },
  { title: "Request", icon: ArticleIcon, href: "/request" },
  { title: "Applications", icon: ScrollIcon, href: "/applications" },
  { title: "Tasks", icon: TaskSquareIcon, href: "/tasks" },
]

// Hamburger button component (rendered in navbar)
export function HamburgerButton({ 
  isOpen, 
  onClick 
}: { 
  isOpen: boolean
  onClick: () => void 
}) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const topLineRef = useRef<HTMLSpanElement>(null)
  const middleLineRef = useRef<HTMLSpanElement>(null)
  const bottomLineRef = useRef<HTMLSpanElement>(null)

  // Single useGSAP for hamburger animation
  useGSAP(() => {
    if (isOpen) {
      gsap.to(topLineRef.current, {
        rotation: 45,
        top: "50%",
        duration: 0.3,
        ease: "power2.inOut",
      })
      gsap.to(middleLineRef.current, {
        rotation: -45,
        duration: 0.3,
        ease: "power2.inOut",
      })
      gsap.to(bottomLineRef.current, {
        rotation: 45,
        bottom: "50%",
        left: "50%",
        width: "1.25rem",
        duration: 0.3,
        ease: "power2.inOut",
      })
    } else {
      gsap.to(topLineRef.current, {
        rotation: 0,
        top: "30%",
        duration: 0.3,
        ease: "power2.inOut",
      })
      gsap.to(middleLineRef.current, {
        rotation: 0,
        duration: 0.3,
        ease: "power2.inOut",
      })
      gsap.to(bottomLineRef.current, {
        rotation: 0,
        bottom: "30%",
        left: "calc(50% + 5px)",
        width: "0.75rem",
        duration: 0.3,
        ease: "power2.inOut",
      })
    }
  }, { scope: buttonRef, dependencies: [isOpen] })

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      className="relative h-10 w-10 flex items-center justify-center md:hidden"
      aria-label="Toggle menu"
    >
      <span
        ref={topLineRef}
        className="absolute block h-0.5 w-5 bg-white rounded-full"
        style={{ 
          top: "30%",
          left: "50%", 
          transform: "translate(-50%, -50%)",
        }}
      />
      <span
        ref={middleLineRef}
        className="absolute block h-0.5 w-5 bg-white rounded-full"
        style={{ 
          left: "50%", 
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <span
        ref={bottomLineRef}
        className="absolute block h-0.5 w-3 bg-white rounded-full"
        style={{ 
          bottom: "30%",
          left: "calc(50% + 5px)",
          transform: "translate(-50%, 50%)",
        }}
      />
    </button>
  )
}

// Mobile menu overlay (portaled)
export function MobileMenuOverlay({ 
  isOpen, 
  onClose,
  onOpenBudget,
  onOpenCalendar 
}: { 
  isOpen: boolean
  onClose: () => void
  onOpenBudget: () => void
  onOpenCalendar: () => void
}) {
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const iconsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Single useGSAP for all menu animations
  useGSAP(() => {
    if (!mounted) return

    if (isOpen) {
      // Open animation timeline
      const tl = gsap.timeline()
      
      tl.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      })
      .to(menuRef.current, {
        x: 0,
        duration: 0.4,
        ease: "power3.out",
      }, 0)
      .fromTo(logoRef.current, 
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0.2
      )
      .fromTo(linksRef.current?.children || [],
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" },
        0.3
      )
      .fromTo(iconsRef.current?.children || [],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" },
        0.5
      )
    } else {
      // Close animation
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      })
      gsap.to(menuRef.current, {
        x: "100%",
        duration: 0.4,
        ease: "power3.in",
      })
    }
  }, { scope: containerRef, dependencies: [isOpen, mounted] })

  const handleLinkClick = () => {
    onClose()
  }

  const handleActionClick = (action: () => void) => {
    onClose()
    setTimeout(action, 300)
  }

  if (!mounted) return null

  const content = (
    <div 
      ref={containerRef}
      className={`fixed inset-0 z-50 md:hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/50"
        style={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div
        ref={menuRef}
        className="absolute top-0 right-0 h-full w-full bg-gradient-to-br from-[#004D40] to-[#00695C] shadow-2xl"
        style={{ transform: 'translateX(100%)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div ref={logoRef} className="opacity-0">
            <Image src={logo} alt="logo" width={160} height={24} className="object-contain" />
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Navigation Links */}
        <div ref={linksRef} className="py-4">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.title}
                href={link.href}
                onClick={handleLinkClick}
                className={`flex items-center gap-3 px-6 py-4 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-[#E0F2F1] text-[#004D40]"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                <link.icon 
                  className="w-5 h-5" 
                  variant={isActive ? "solid" : "outline"}
                />
                {link.title}
              </Link>
            )
          })}
        </div>

        {/* Action Icons */}
        <div ref={iconsRef} className="absolute bottom-8 left-0 right-0 px-6">
          <p className="text-white/50 text-sm mb-4">Quick Actions</p>
          <div className="flex items-center gap-3 flex-wrap">
            <button 
              onClick={() => handleActionClick(onOpenBudget)}
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <BudgetIcon />
            </button>
            <button 
              onClick={() => handleActionClick(onOpenCalendar)}
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <CalendarIcon />
            </button>
            <button className="p-3 rounded-xl bg-white/10 cursor-not-allowed opacity-50">
              <SearchIcon />
            </button>
            <button className="p-3 rounded-xl bg-white/10 cursor-not-allowed opacity-50">
              <PayoutIcon />
            </button>
            <button className="p-3 rounded-xl bg-white/10 cursor-not-allowed opacity-50">
              <MarketPlaceIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  return createPortal(content, document.body)
}
