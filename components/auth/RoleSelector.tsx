"use client"

import React from "react"
import { User, Stethoscope, ShieldCheck } from "lucide-react"
import type { Role } from "@/context/AuthContext"

interface RoleSelectorProps {
  value: Role
  onChange: (role: Role) => void
}

const roles: { value: Role; label: string; icon: typeof User; description: string }[] = [
  {
    value: "patient",
    label: "Patient",
    icon: User,
    description: "Book appointments & track sustainability",
  },
  {
    value: "doctor",
    label: "Doctor",
    icon: Stethoscope,
    description: "Manage patients & view schedules",
  },
  {
    value: "admin",
    label: "Admin",
    icon: ShieldCheck,
    description: "System-wide management & analytics",
  },
]

export function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Select Your Role
      </label>
      <div className="grid grid-cols-3 gap-3">
        {roles.map((role) => {
          const isActive = value === role.value
          const Icon = role.icon
          return (
            <button
              key={role.value}
              type="button"
              onClick={() => onChange(role.value)}
              className={`flex flex-col items-center rounded-xl border-2 p-3 text-center transition-all ${
                isActive
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <Icon className={`mb-1.5 h-5 w-5 ${isActive ? "text-emerald-600" : "text-gray-400"}`} />
              <span className="text-xs font-semibold">{role.label}</span>
              <span className="mt-0.5 text-[10px] leading-tight text-gray-400">
                {role.description}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
