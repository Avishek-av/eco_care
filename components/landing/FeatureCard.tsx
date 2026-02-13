import React from "react"
import type { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
  color: "emerald" | "teal" | "blue" | "amber"
}

const colorMap = {
  emerald: {
    bg: "bg-emerald-100",
    text: "text-emerald-600",
    ring: "ring-emerald-50",
  },
  teal: {
    bg: "bg-teal-100",
    text: "text-teal-600",
    ring: "ring-teal-50",
  },
  blue: {
    bg: "bg-blue-100",
    text: "text-blue-600",
    ring: "ring-blue-50",
  },
  amber: {
    bg: "bg-amber-100",
    text: "text-amber-600",
    ring: "ring-amber-50",
  },
}

export function FeatureCard({ title, description, icon: Icon, color }: FeatureCardProps) {
  const c = colorMap[color]

  return (
    <div className="group rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-100 transition-all hover:shadow-lg hover:ring-2 hover:ring-emerald-100">
      <div className={`mb-5 inline-flex rounded-2xl ${c.bg} p-3 ring-4 ${c.ring}`}>
        <Icon className={`h-6 w-6 ${c.text}`} />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-500">{description}</p>
    </div>
  )
}
