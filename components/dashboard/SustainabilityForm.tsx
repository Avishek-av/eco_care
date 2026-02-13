"use client"

import React, { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"
import { Zap, Droplets, Trash2, Car, Calculator, UtensilsCrossed, Recycle } from "lucide-react"

export interface SustainabilityData {
  energyUsage: number
  waterUsage: number
  waste: number
  travelDistance: number
  foodWaste: number
  otherWaste: number
  // Computed results from backend
  score?: number
  carbonFootprint?: {
    energy: number
    water: number
    waste: number
    travel: number
    foodWaste: number
    otherWaste: number
    total: number
  }
  rating?: string
  suggestions?: string[]
}

interface SustainabilityFormProps {
  onCalculate: (data: SustainabilityData) => void
}

export function SustainabilityForm({ onCalculate }: SustainabilityFormProps) {
  const { token } = useAuth()
  const [formData, setFormData] = useState<SustainabilityData>({
    energyUsage: 0,
    waterUsage: 0,
    waste: 0,
    travelDistance: 0,
    foodWaste: 0,
    otherWaste: 0,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    onCalculate(formData)

    if (!token) {
      toast.error("Please login to save your data")
      return
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/sustainability`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          energyUsage: formData.energyUsage,
          waterUsage: formData.waterUsage,
          wasteGenerated: formData.waste,
          travelDistance: formData.travelDistance,
          foodWaste: formData.foodWaste,
          otherWaste: formData.otherWaste
        })
      })

      if (res.ok) {
        toast.success("Sustainability data saved!")
      } else {
        toast.error("Failed to save data")
      }
    } catch (error) {
      console.error(error)
      toast.error("Error saving sustainability data")
    }
  }

  const handleChange = (field: keyof SustainabilityData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: Number.parseFloat(value) || 0,
    }))
  }

  const fields = [
    {
      key: "energyUsage" as const,
      label: "Energy Usage",
      unit: "kWh/month",
      icon: Zap,
      placeholder: "e.g., 350",
    },
    {
      key: "waterUsage" as const,
      label: "Water Usage",
      unit: "liters/day",
      icon: Droplets,
      placeholder: "e.g., 150",
    },
    {
      key: "waste" as const,
      label: "Waste Generated",
      unit: "kg/week",
      icon: Trash2,
      placeholder: "e.g., 5",
    },
    {
      key: "travelDistance" as const,
      label: "Travel Distance",
      unit: "km/day",
      icon: Car,
      placeholder: "e.g., 20",
    },
    {
      key: "foodWaste" as const,
      label: "Food Waste",
      unit: "kg/visit",
      icon: UtensilsCrossed,
      placeholder: "e.g., 1.5",
    },
    {
      key: "otherWaste" as const,
      label: "Other Waste",
      unit: "kg/visit",
      icon: Recycle,
      placeholder: "e.g., 2",
    },
  ]

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-md">
      <h3 className="mb-1 text-lg font-semibold text-gray-800">
        Sustainability Tracker
      </h3>
      <p className="mb-5 text-sm text-gray-500">
        Enter your usage data to calculate your carbon footprint
      </p>

      {/* Resource Usage */}
      <div className="mb-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Resource Usage
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.slice(0, 2).map((field) => {
            const Icon = field.icon
            return (
              <div key={field.key} className="rounded-xl border border-gray-100 bg-gray-50/60 p-3">
                <label
                  htmlFor={field.key}
                  className="mb-2 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100">
                      <Icon className="h-3.5 w-3.5 text-emerald-600" />
                    </span>
                    {field.label}
                  </span>
                  <span className="rounded-md bg-gray-200/70 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                    {field.unit}
                  </span>
                </label>
                <input
                  id={field.key}
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder={field.placeholder}
                  value={formData[field.key] || ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Waste Metrics */}
      <div className="mb-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Waste Metrics
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {fields.slice(2, 5).map((field) => {
            const Icon = field.icon
            return (
              <div key={field.key} className="rounded-xl border border-gray-100 bg-gray-50/60 p-3">
                <label
                  htmlFor={field.key}
                  className="mb-2 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100">
                      <Icon className="h-3.5 w-3.5 text-amber-600" />
                    </span>
                    {field.label}
                  </span>
                  <span className="rounded-md bg-gray-200/70 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                    {field.unit}
                  </span>
                </label>
                <input
                  id={field.key}
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder={field.placeholder}
                  value={formData[field.key] || ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Travel & Other */}
      <div className="mb-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Travel & Other
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[fields[3], fields[5]].map((field) => {
            const Icon = field.icon
            return (
              <div key={field.key} className="rounded-xl border border-gray-100 bg-gray-50/60 p-3">
                <label
                  htmlFor={`other-${field.key}`}
                  className="mb-2 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-100">
                      <Icon className="h-3.5 w-3.5 text-teal-600" />
                    </span>
                    {field.label}
                  </span>
                  <span className="rounded-md bg-gray-200/70 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                    {field.unit}
                  </span>
                </label>
                <input
                  id={`other-${field.key}`}
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder={field.placeholder}
                  value={formData[field.key] || ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            )
          })}
        </div>
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 active:scale-[0.98]"
      >
        <Calculator className="h-4 w-4" />
        Calculate Footprint
      </button>
    </form>
  )
}

