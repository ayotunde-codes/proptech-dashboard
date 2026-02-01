"use client"

import { useRef } from "react"
import { ScrollIcon } from "@/icons"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP)

export default function ApplicationsPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.animate-in', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    })
  }, { scope: containerRef })

  return (
    <main>
      <div ref={containerRef} className="container py-8 px-4 md:px-8">
        <div className="animate-in flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-[#E0F2F1]">
            <ScrollIcon className="size-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
            <p className="text-gray-500 text-sm">Review property applications</p>
          </div>
        </div>

        <div className="animate-in bg-white rounded-2xl p-8 shadow-sm">
          <div className="text-center py-12">
            <ScrollIcon className="size-16 mx-auto mb-4 opacity-30" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No applications</h2>
            <p className="text-gray-500">Property applications will appear here</p>
          </div>
        </div>
      </div>
    </main>
  )
}
