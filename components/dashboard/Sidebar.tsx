"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Leaf,
  LayoutDashboard,
  CalendarDays,
  Recycle,
  Users,
  BarChart3,
  MapPin,
  X,
  LogOut,
  ShoppingBag,
  MessageCircle,
  Stethoscope,
  Pill,
  Apple,
} from "lucide-react"
import { useAuth } from "@/context/AuthContext"

interface SidebarProps {
  role: "patient" | "doctor" | "admin"
  onClose: () => void
}

type NavItem = {
  label: string
  href: string
  sectionId: string
  icon: React.ComponentType<{ className?: string }>
  isPage?: boolean
}

const navItems: Record<string, NavItem[]> = {
  patient: [
    { label: "Dashboard", href: "/patient", sectionId: "", icon: LayoutDashboard },
    { label: "Appointments", href: "/patient", sectionId: "appointments", icon: CalendarDays },
    { label: "Specialists", href: "/patient", sectionId: "specialists", icon: Stethoscope },
    { label: "Medicine History", href: "/patient", sectionId: "medicine-history", icon: Pill },
    { label: "Diet Guide", href: "/patient", sectionId: "diet", icon: Apple },
    { label: "Nearby Hospitals", href: "/patient", sectionId: "nearby-hospitals", icon: MapPin },
    { label: "Medicine Store", href: "/store", sectionId: "", icon: ShoppingBag, isPage: true },
    { label: "AI Assistant", href: "/patient", sectionId: "chatbot-trigger", icon: MessageCircle },
  ],
  doctor: [
    { label: "Dashboard", href: "/doctor", sectionId: "", icon: LayoutDashboard },
    { label: "Today's Appts", href: "/doctor", sectionId: "appointments", icon: CalendarDays },
    { label: "All Patients", href: "/doctor", sectionId: "patients", icon: Stethoscope },
    { label: "Medicine Store", href: "/store", sectionId: "", icon: ShoppingBag, isPage: true },
    { label: "AI Assistant", href: "/doctor", sectionId: "chatbot-trigger", icon: MessageCircle },
  ],
  admin: [
    { label: "Dashboard", href: "/admin", sectionId: "", icon: LayoutDashboard },
    { label: "Users & Doctors", href: "/admin", sectionId: "users", icon: Users },
    { label: "Analytics", href: "/admin", sectionId: "analytics", icon: BarChart3 },
    { label: "Sustainability", href: "/admin", sectionId: "co2-calculator", icon: Recycle },
    { label: "Medicine Store", href: "/store", sectionId: "", icon: ShoppingBag, isPage: true },
  ],
}

export function Sidebar({ role, onClose }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { logout, user } = useAuth()
  const [activeSection, setActiveSection] = React.useState("")
  const items = navItems[role]

  // Track hash changes
  React.useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(window.location.hash.replace("#", ""))
    }

    handleHashChange() // Initial check
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  const handleNavClick = (item: NavItem) => {
    onClose()

    // "AI Assistant" trigger
    if (item.sectionId === "chatbot-trigger") {
      window.dispatchEvent(new CustomEvent("open-chatbot"))
      return
    }

    // Full page navigation (e.g. /store)
    if (item.isPage) {
      router.push(item.href)
      return
    }

    // Already on this page -- scroll instantly
    if (pathname === item.href) {
      if (!item.sectionId) {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
        setActiveSection("")
        window.history.pushState(null, "", pathname) // Clear hash
      } else {
        const el = document.getElementById(item.sectionId)
        if (el) el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" })
        setActiveSection(item.sectionId)
        window.location.hash = item.sectionId
      }
    } else {
      // Cross-page navigation
      if (item.sectionId) {
        router.push(`${item.href}#${item.sectionId}`)
      } else {
        router.push(item.href)
      }
    }
  }

  return (
    <div className="flex h-full flex-col bg-emerald-700 text-white">
      {/* Logo */}
      <div className="flex items-center justify-between p-5">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-7 w-7 text-emerald-200" />
          <span className="text-xl font-bold tracking-tight">Eco Care</span>
        </Link>
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-emerald-200 transition-colors hover:bg-emerald-600 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Role badge */}
      <div className="mx-4 mb-4">
        <span className="inline-block rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-100">
          {role}
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 space-y-1 px-3">
        {items.map((item) => {
          const isActive =
            (item.isPage && pathname === item.href) ||
            (!item.isPage && pathname === item.href && activeSection === item.sectionId)
          const Icon = item.icon
          return (
            <button
              key={item.label}
              onClick={() => handleNavClick(item)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-100 active:scale-[0.97] ${isActive
                ? "bg-white/20 text-white shadow-sm"
                : "text-emerald-100 hover:bg-emerald-600 hover:text-white"
                }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-emerald-600 p-4">
        {user && (
          <div className="mb-3">
            <p className="truncate text-sm font-medium text-white">{user.name}</p>
            <p className="truncate text-xs text-emerald-200">{user.email}</p>
          </div>
        )}
        <button
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-emerald-100 transition-all duration-200 hover:bg-emerald-600 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  )
}
