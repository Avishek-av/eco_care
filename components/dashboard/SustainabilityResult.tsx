"use client"

import { Leaf, TrendingDown, Lightbulb, AlertTriangle, CheckCircle2 } from "lucide-react"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import type { SustainabilityData } from "./SustainabilityForm"

interface SustainabilityResultProps {
  data: SustainabilityData
}

const BREAKDOWN_COLORS = ["#059669", "#3b82f6", "#d97706", "#0d9488", "#f43f5e", "#8b5cf6"]

function calculateFootprint(data: SustainabilityData) {
  // Carbon footprint calculation (kg CO2) with real emission factors
  const energyCarbon = data.energyUsage * 0.42       // kg CO2 per kWh
  const waterCarbon = data.waterUsage * 0.0003 * 30   // per liter per month
  const wasteCarbon = data.waste * 0.5 * 4             // per kg per month
  const travelCarbon = data.travelDistance * 0.21 * 30 // per km per month (car)
  const foodWasteCarbon = data.foodWaste * 0.5         // 0.5 kgCO2/kg food waste
  const otherWasteCarbon = data.otherWaste * 0.3       // 0.3 kgCO2/kg other waste

  const totalCarbon = energyCarbon + waterCarbon + wasteCarbon + travelCarbon + foodWasteCarbon + otherWasteCarbon

  let rating: "Excellent" | "Good" | "Average" | "Poor"
  let ratingColor: string
  let scoreValue: number

  if (totalCarbon < 100) {
    rating = "Excellent"
    ratingColor = "text-emerald-600"
    scoreValue = 95
  } else if (totalCarbon < 300) {
    rating = "Good"
    ratingColor = "text-teal-600"
    scoreValue = 75
  } else if (totalCarbon < 600) {
    rating = "Average"
    ratingColor = "text-amber-600"
    scoreValue = 50
  } else {
    rating = "Poor"
    ratingColor = "text-red-600"
    scoreValue = 25
  }

  const suggestions: string[] = []
  if (data.energyUsage > 300)
    suggestions.push("Switch to LED lighting and energy-efficient appliances to reduce energy consumption.")
  if (data.waterUsage > 100)
    suggestions.push("Install low-flow fixtures and fix leaks to reduce water usage.")
  if (data.waste > 3)
    suggestions.push("Start composting and practice the 3Rs: Reduce, Reuse, Recycle.")
  if (data.travelDistance > 15)
    suggestions.push("Consider carpooling, public transit, or cycling for shorter commutes.")
  if (data.foodWaste > 1)
    suggestions.push("Reduce food waste by planning meals, using leftovers, and composting organic scraps.")
  if (data.otherWaste > 2)
    suggestions.push("Minimize disposable materials; opt for reusable containers and digitize paper records.")
  if (suggestions.length === 0)
    suggestions.push("Great job! Keep maintaining your eco-friendly habits.")

  return {
    totalCarbon: totalCarbon.toFixed(1),
    rating,
    ratingColor,
    scoreValue,
    suggestions,
    breakdown: {
      energy: energyCarbon.toFixed(1),
      water: waterCarbon.toFixed(1),
      waste: wasteCarbon.toFixed(1),
      travel: travelCarbon.toFixed(1),
      foodWaste: foodWasteCarbon.toFixed(1),
      otherWaste: otherWasteCarbon.toFixed(1),
    },
  }
}

export function SustainabilityResult({ data }: SustainabilityResultProps) {
  const result = calculateFootprint(data)

  const RatingIcon = result.rating === "Excellent" || result.rating === "Good" ? CheckCircle2 : AlertTriangle

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">
      <h3 className="mb-4 text-lg font-semibold text-gray-800">
        Your Sustainability Report
      </h3>

      {/* Score Circle */}
      <div className="mb-6 flex items-center justify-center">
        <div className="relative flex h-32 w-32 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={result.rating === "Excellent" ? "#059669" : result.rating === "Good" ? "#0d9488" : result.rating === "Average" ? "#d97706" : "#dc2626"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${(result.scoreValue / 100) * 314} 314`}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-2xl font-bold text-gray-800">{result.scoreValue}</span>
            <span className="text-xs text-gray-500">Score</span>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="mb-5 flex items-center justify-center gap-2">
        <RatingIcon className={`h-5 w-5 ${result.ratingColor}`} />
        <span className={`text-lg font-bold ${result.ratingColor}`}>{result.rating}</span>
      </div>

      {/* Carbon Footprint */}
      <div className="mb-5 rounded-xl bg-gray-50 p-4">
        <div className="mb-2 flex items-center gap-2">
          <TrendingDown className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-semibold text-gray-700">Carbon Footprint</span>
        </div>
        <p className="text-2xl font-bold text-gray-800">
          {result.totalCarbon} <span className="text-sm font-normal text-gray-500">kg CO2/month</span>
        </p>
      </div>

      {/* Breakdown Grid */}
      <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { label: "Energy", value: result.breakdown.energy, color: "bg-emerald-100 text-emerald-700", icon: "bolt" },
          { label: "Water", value: result.breakdown.water, color: "bg-blue-100 text-blue-700", icon: "droplet" },
          { label: "Waste", value: result.breakdown.waste, color: "bg-amber-100 text-amber-700", icon: "trash" },
          { label: "Travel", value: result.breakdown.travel, color: "bg-teal-100 text-teal-700", icon: "car" },
          { label: "Food", value: result.breakdown.foodWaste, color: "bg-rose-100 text-rose-700", icon: "utensils" },
          { label: "Other", value: result.breakdown.otherWaste, color: "bg-violet-100 text-violet-700", icon: "recycle" },
        ].map((item) => (
          <div key={item.label} className={`rounded-xl px-2.5 py-2.5 sm:p-3 text-center ${item.color}`}>
            <p className="text-[10px] sm:text-xs font-medium opacity-80">{item.label}</p>
            <p className="text-sm sm:text-lg font-bold leading-tight">{item.value}</p>
            <p className="text-[9px] sm:text-[10px] opacity-60">{'kg CO2'}</p>
          </div>
        ))}
      </div>

      {/* Contribution Pie Chart */}
      {Number(result.totalCarbon) > 0 && (() => {
        const pieData = [
          { name: "Energy", value: Number(result.breakdown.energy) },
          { name: "Water", value: Number(result.breakdown.water) },
          { name: "Waste", value: Number(result.breakdown.waste) },
          { name: "Travel", value: Number(result.breakdown.travel) },
          { name: "Food", value: Number(result.breakdown.foodWaste) },
          { name: "Other", value: Number(result.breakdown.otherWaste) },
        ].filter((d) => d.value > 0)
        return (
          <div className="mb-5 rounded-xl bg-gray-50 p-3 sm:p-4">
            <p className="mb-2 text-sm font-semibold text-gray-700">Carbon Contribution</p>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={BREAKDOWN_COLORS[index % BREAKDOWN_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => [`${value.toFixed(1)} kg CO2`, name]}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    fontSize: "11px",
                    padding: "6px 10px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend below chart */}
            <div className="mt-1 flex flex-wrap justify-center gap-x-3 gap-y-1">
              {pieData.map((d, i) => (
                <span key={d.name} className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-600">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: BREAKDOWN_COLORS[i % BREAKDOWN_COLORS.length] }}
                  />
                  {d.name}
                </span>
              ))}
            </div>
          </div>
        )
      })()}

      {/* Suggestions */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-500" />
          <span className="text-sm font-semibold text-gray-700">Suggestions</span>
        </div>
        <ul className="space-y-2">
          {result.suggestions.map((suggestion) => (
            <li key={suggestion} className="flex items-start gap-2 text-sm text-gray-600">
              <Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
              {suggestion}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
