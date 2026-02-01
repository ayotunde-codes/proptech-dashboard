import { Card } from "@/components/ui/card"
import { SolarHomeIcon, ProfileBlueIcon } from "@/icons"
import { ChevronRight } from "lucide-react"

export function ListingsOverview() {
  return (
    <Card className="border shadow-none bg-white rounded-2xl md:rounded-3xl">
      <div className="p-4 md:py-3.5 flex justify-between items-center bg-[#F9FAFB] rounded-tl-2xl rounded-tr-2xl md:rounded-t-3xl border-b">
        <div className="flex items-center gap-2">
            <SolarHomeIcon className="size-5 md:size-6 text-[#4545FE]" />
          <h3 className="font-bold text-gray-800 text-sm">Listings Overview</h3>
        </div>
        <button className="text-[#4545FE] text-xs font-medium flex items-center gap-1 hover:underline">
          View all <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-2 md:gap-4 p-4 md:pt-5 md:pb-7">
        <div>
          <p className="text-gray-400 text-[10px] md:text-sm mb-2 font-medium">Total</p>
          <p className="text-xl md:text-2xl font-semibold">1.8k</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] md:text-sm mb-2 font-medium">Active</p>
          <p className="text-xl md:text-2xl font-semibold text-gray-800">80</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] md:text-sm mb-2 font-medium">Archived</p>
          <p className="text-xl md:text-2xl font-semibold text-gray-800">1k</p>
        </div>
      </div>
    </Card>
  )
}

export function UsersOverview() {
  return (
    <Card className="border shadow-none rounded-2xl md:rounded-3xl mt-4 md:mt-6">
      <div className="p-4 md:py-3.5 flex justify-between items-center bg-[#F9FAFB] rounded-tl-2xl rounded-tr-2xl md:rounded-t-3xl border-b">
        <div className="flex items-center gap-2">
            <ProfileBlueIcon className="size-5 md:size-6 text-[#4545FE]" />
          <h3 className="font-bold text-gray-800 text-sm">Users Overview</h3>
        </div>
        <button className="text-[#4545FE] text-xs font-bold flex items-center gap-1 hover:underline">
          View all <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
        </button>
      </div>
      
           
      <div className="grid grid-cols-3 gap-2 md:gap-4 p-4 md:pt-5 md:pb-7">
        <div>
          <p className="text-gray-400 text-[10px] md:text-sm mb-2">Total</p>
          <p className="text-xl md:text-2xl font-semibold">20.7k</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] md:text-sm mb-2">Riders</p>
          <p className="text-xl md:text-2xl font-semibold text-gray-800">8.5k</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] md:text-sm mb-2">Subscribers</p>
          <p className="text-xl md:text-2xl font-semibold text-gray-800">7.5k</p>
        </div>
      </div>
    </Card>
  )
}
