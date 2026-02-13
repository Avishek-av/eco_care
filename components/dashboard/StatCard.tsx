import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  color: "emerald" | "teal" | "blue" | "amber" | "rose" | "purple"
  change?: string
  onClick?: () => void
}

const colorMap = {
  emerald: {
    bg: "bg-emerald-50 border-emerald-100",
    icon: "bg-emerald-100 text-emerald-600",
    text: "text-emerald-600",
  },
  teal: {
    bg: "bg-teal-50 border-teal-100",
    icon: "bg-teal-100 text-teal-600",
    text: "text-teal-600",
  },
  blue: {
    bg: "bg-blue-50 border-blue-100",
    icon: "bg-blue-100 text-blue-600",
    text: "text-blue-600",
  },
  amber: {
    bg: "bg-amber-50 border-amber-100",
    icon: "bg-amber-100 text-amber-600",
    text: "text-amber-600",
  },
  rose: {
    bg: "bg-rose-50 border-rose-100",
    icon: "bg-rose-100 text-rose-600",
    text: "text-rose-600",
  },
  purple: {
    bg: "bg-purple-50 border-purple-100",
    icon: "bg-purple-100 text-purple-600",
    text: "text-purple-600",
  },
}

export function StatCard({ title, value, icon: Icon, color = "blue", change, onClick }: StatCardProps) {
  const colors = colorMap[color] || colorMap.blue

  return (
    <div
      className={`rounded-2xl border p-6 shadow-md transition-all hover:shadow-lg bg-white ${onClick ? 'cursor-pointer active:scale-[0.98] border-opacity-50 hover:border-emerald-300' : 'border-gray-50'
        }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-3xl font-bold text-gray-800">{value}</p>
          {change && (
            <p className={`mt-1 text-xs font-medium ${colors.text}`}>{change}</p>
          )}
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${colors.icon}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  )
}
