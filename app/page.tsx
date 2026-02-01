"use client"

import { useRef } from "react"
import { SalesOverview } from "@/components/sales-overview"
import { PropertyCard } from "@/components/property-card"
import { ListingsOverview, UsersOverview } from "@/components/overview-widgets"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP)

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Single useGSAP for page load animations
  useGSAP(() => {
    gsap.from('.animate-fade-in', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out"
    })
  }, { scope: containerRef })

  return (
    <main>
      <div ref={containerRef} className="container py-3 px-4 md:px-8">
        <h1 className="text-lg md:text-xl font-bold text-gray-900 animate-fade-in mb-4">Welcome, Ahmed</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          {/* Main Content Column */}
          <div className="lg:col-span-8">
            <div className="animate-fade-in">
              <SalesOverview />
            </div>
          </div>

          {/* Right Sidebar Column */}
          <div className="lg:col-span-4 animate-fade-in space-y-4 md:h-full md:flex md:flex-col md:justify-between">
            <ListingsOverview />
            <UsersOverview />
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 pb-12 mt-4 md:mt-8 animate-fade-in">
          <PropertyCard 
            badge="MOST CLICKED" 
            title="Urban Prime Plaza Premiere" 
            images={[
              "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1565182999561-18d7dc61c393?q=80&w=800&auto=format&fit=crop",
            ]} 
          />
          <PropertyCard 
            badge="MOST WATCHLISTED" 
            title="Urban Prime Plaza Premiere" 
            images={[
              "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
            ]} 
          />
          <PropertyCard 
            badge="HOTTEST LISTING" 
            title="Urban Prime Plaza Premiere" 
            images={[
              "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
            ]} 
          />
        </div>
      </div>
    </main>
  )
}
