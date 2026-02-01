"use client"

import { useRef, useMemo } from "react"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { HomeIcon, ToolboxIcon, ProfileIcon, ArticleIcon, ScrollIcon, TaskSquareIcon } from "@/icons"

gsap.registerPlugin(useGSAP)

// Type for custom icons that accept className and variant props
type IconComponent = React.ComponentType<{ 
  className?: string
  variant?: "solid" | "outline"
}>

interface NavItem {
  label: string
  icon: IconComponent
  href: string
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: HomeIcon, href: "/" },
  { label: "Listings", icon: ToolboxIcon, href: "/listings" },
  { label: "Users", icon: ProfileIcon, href: "/users" },
  { label: "Request", icon: ArticleIcon, href: "/request" },
  { label: "Applications", icon: ScrollIcon, href: "/applications" },
  { label: "Tasks", icon: TaskSquareIcon, href: "/tasks" },
]

export function NavigationTabs() {
  const pathname = usePathname()
  const router = useRouter()
  
  // Derive active index from pathname (no useState needed)
  const activeIndex = useMemo(() => {
    const index = navItems.findIndex(item => item.href === pathname)
    return index >= 0 ? index : 0
  }, [pathname])
  
  const containerRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const pillRef = useRef<HTMLDivElement>(null)

  // Single useGSAP hook handles animation and resize
  useGSAP(() => {
    const animatePill = (immediate = false) => {
      const tab = tabRefs.current[activeIndex]
      const pill = pillRef.current
      const container = containerRef.current

      if (!tab || !pill || !container) return

      const containerRect = container.getBoundingClientRect()
      const tabRect = tab.getBoundingClientRect()
      
      const left = tabRect.left - containerRect.left
      const width = tabRect.width

      if (immediate) {
        gsap.set(pill, { left, width, opacity: 1 })
      } else {
        gsap.to(pill, {
          left,
          width,
          opacity: 1,
          duration: 0.5,
          ease: "power4.out",
        })
      }
    }

    // Initial animation
    animatePill()

    // Handle resize
    const handleResize = () => animatePill(true)
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)

  }, { scope: containerRef, dependencies: [activeIndex] })

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    router.push(href)
  }

  return (
    <div className="bg-white border-b py-3.5">
      <nav 
        ref={containerRef}
        className="container relative"
      >
        {/* Animated pill background */}
        <div
          ref={pillRef}
          className="absolute top-1/2 -translate-y-1/2 h-10 bg-[#E0F2F1] rounded-lg pointer-events-none opacity-0"
        />

        {/* Nav items */}
        <div className="flex items-center justify-between">
          {navItems.map((item, index) => {
            const isActive = activeIndex === index
            return (
              <a
                key={item.label}
                ref={(el) => { tabRefs.current[index] = el }}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "relative flex items-center gap-1.5 lg:gap-2 px-3 lg:px-7 py-2 rounded-lg text-sm font-medium transition-colors z-10",
                  isActive
                    ? "text-[#004D40]" 
                    : "text-gray-500 hover:text-[#004D40]"
                )}
              >
                <item.icon 
                  className="size-5 lg:size-6" 
                  variant={isActive ? "solid" : "outline"}
                />
                {/* Hide labels on medium screens, show on lg+ */}
                <span className="hidden lg:inline">{item.label}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
