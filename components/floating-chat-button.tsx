"use client"

import { MessageIcon } from "@/icons"

export function FloatingChatButton() {
  return (
    <button
      className="fixed bottom-14 right-6 lg:right-20 z-50 w-14 h-14 bg-[#242526] hover:bg-[#242526] cursor-pointer text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
      aria-label="Open chat"
    >
      <MessageIcon className="size-6 group-hover:scale-110 transition-transform" variant="solid" />
    </button>
  )
}
