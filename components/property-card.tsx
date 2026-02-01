"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface PropertyCardProps {
  badge: string
  title: string
  images: string[]
}

export function PropertyCard({ badge, title, images }: PropertyCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const currentImage = images[currentIndex] || images[0]

  return (
    <div className="relative group overflow-hidden rounded-xl md:rounded-2xl h-[200px] sm:h-[250px] md:h-[300px]">
      {/* Image */}
      <Image 
        src={currentImage} 
        alt={title} 
        fill
        className="object-cover transition-all duration-500 group-hover:scale-110" 
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      
      {/* Content - positioned higher to make room for dots */}
      <div className="absolute bottom-8 md:bottom-10 left-4 md:left-6 text-white space-y-1">
        <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider opacity-80">{badge}</span>
        <h3 className="text-base md:text-xl font-bold">{title}</h3>
      </div>
      
      {/* Navigation dots - centered with 12px from bottom */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-all duration-300",
                currentIndex === index 
                  ? "bg-white" 
                  : "bg-white/40 hover:bg-white/60"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
