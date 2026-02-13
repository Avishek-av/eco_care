"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Menu,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Calendar,
  Leaf,
  ShieldCheck,
  CheckCheck,
  Package,
  X,
} from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { AvailabilityToggle } from "./AvailabilityToggle"

interface TopbarProps {
  role: "patient" | "doctor" | "admin"
  onMenuClick: () => void
}

const roleNames = {
  patient: "Patient Dashboard",
  doctor: "Doctor Dashboard",
  admin: "Admin Dashboard",
}

const roleBadgeColors = {
  patient: "bg-emerald-100 text-emerald-700",
  doctor: "bg-teal-100 text-teal-700",
  admin: "bg-blue-100 text-blue-700",
}

const notificationsByRole = {
  patient: [
    { id: 1, title: "Appointment Confirmed", message: "Your appointment with Dr. Priya on Feb 15 is confirmed.", time: "2 min ago", read: false, icon: Calendar },
    { id: 2, title: "Sustainability Score Updated", message: "Your eco score improved to 82!", time: "1 hr ago", read: false, icon: Leaf },
    { id: 3, title: "Appointment Reminder", message: "Upcoming appointment tomorrow at 10:00 AM.", time: "3 hr ago", read: true, icon: Calendar },
  ],
  doctor: [
    { id: 1, title: "New Appointment Request", message: "Ravi Kumar booked for Feb 16.", time: "5 min ago", read: false, icon: Calendar },
    { id: 2, title: "Patient Completed Visit", message: "Sneha Verma's visit marked complete.", time: "30 min ago", read: false, icon: CheckCheck },
    { id: 3, title: "Schedule Updated", message: "Your Thursday schedule was updated.", time: "2 hr ago", read: true, icon: Calendar },
  ],
  admin: [
    { id: 1, title: "New User Registration", message: "Dr. Amit Patel registered.", time: "10 min ago", read: false, icon: User },
    { id: 2, title: "System Alert", message: "Monthly sustainability report ready.", time: "1 hr ago", read: false, icon: ShieldCheck },
    { id: 3, title: "Appointment Spike", message: "25% more bookings this week.", time: "4 hr ago", read: true, icon: Calendar },
  ],
}

export function Topbar({ role, onMenuClick }: TopbarProps) {
  const { user, token, logout } = useAuth()
  const router = useRouter()

  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState<any[]>([])

  const notifRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const fetchNotifications = async () => {
    if (!token) return
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/notifications`, {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (!res.ok) {
        if (res.status === 401) {
          logout()
          return
        }
        const errorText = await res.text()
        console.error(`Notification API error (${res.status}):`, errorText)
        return
      }

      const data = await res.json()
      if (data.success) {
        setNotifications(data.data)
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err)
    }
  }

  useEffect(() => {
    fetchNotifications()
    // Optional: Poll for new notifications
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [token])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Lock body scroll when any dropdown is open on mobile
  useEffect(() => {
    if (notifOpen || profileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [notifOpen, profileOpen])

  const markAllRead = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/notifications/read-all`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` }
      })
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
    } catch (err) {
      console.error("Failed to mark all as read:", err)
    }
  }

  const markAsRead = async (id: string) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/notifications/${id}/read`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` }
      })
      setNotifications((prev) => prev.map((n) => n._id === id ? { ...n, isRead: true } : n))
    } catch (err) {
      console.error("Failed to mark as read:", err)
    }
  }

  const dismissNotif = (id: string) => {
    // Just local UI update for dismiss if we don't have a delete API, otherwise call API
    setNotifications((prev) => prev.filter((n) => n._id !== id))
  }


  const displayName = user?.name || (role === "patient" ? "John Doe" : role === "doctor" ? "Dr. Smith" : "Admin")
  const displayEmail = user?.email || `${role}@ecocare.com`
  const initials = displayName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <header className="relative flex items-center justify-between border-b border-border bg-white px-3 py-3 sm:px-4 lg:px-6">
      {/* Left side */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-gray-800 sm:text-lg">{roleNames[role]}</h1>
          <p className="hidden text-xs text-gray-400 sm:block">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1 sm:gap-2">
        {role === "doctor" && <AvailabilityToggle />}

        {/* Notification Bell */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => {
              setNotifOpen(!notifOpen)
              setProfileOpen(false)
            }}
            className="relative rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown -- fullscreen on mobile, positioned on desktop */}
          {notifOpen && (
            <>
              {/* Mobile backdrop */}
              <div
                className="fixed inset-0 z-40 bg-black/30 sm:hidden"
                onClick={() => setNotifOpen(false)}
              />
              <div className="fixed inset-x-3 top-16 z-50 max-h-[80vh] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:absolute sm:inset-auto sm:right-0 sm:top-12 sm:w-96">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                  <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700"
                      >
                        Mark all read
                      </button>
                    )}
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 sm:hidden"
                      aria-label="Close notifications"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Notification list */}
                <div className="max-h-[60vh] overflow-y-auto sm:max-h-80">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center">
                      <Bell className="mx-auto mb-2 h-8 w-8 text-gray-300" />
                      <p className="text-sm text-gray-400">No notifications</p>
                    </div>
                  ) : (
                    notifications.map((notif) => {
                      const Icon = notif.type === "appointment_booked" ? Calendar :
                        notif.type === "order_placed" ? Package :
                          notif.type === "message_received" ? CheckCheck : ShieldCheck

                      return (
                        <div
                          key={notif._id}
                          onClick={() => !notif.isRead && markAsRead(notif._id)}
                          className={`group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-gray-50 cursor-pointer ${!notif.isRead ? "bg-emerald-50/50" : ""
                            }`}
                        >
                          <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${!notif.isRead ? "bg-emerald-100 text-emerald-600" : "bg-gray-100 text-gray-400"}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className={`text-sm leading-snug ${!notif.isRead ? "font-semibold text-gray-800" : "font-medium text-gray-600"}`}>
                                {notif.type.replace(/_/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase())}
                              </p>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  dismissNotif(notif._id)
                                }}
                                className="shrink-0 rounded-lg p-0.5 text-gray-300 transition-opacity hover:text-gray-500 sm:opacity-0 sm:group-hover:opacity-100"
                                aria-label="Dismiss"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-gray-400">{notif.message}</p>
                            <p className="mt-1 text-[11px] text-gray-300">{new Date(notif.createdAt).toLocaleString()}</p>
                          </div>
                          {!notif.isRead && (
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                          )}
                        </div>
                      )
                    })
                  )}
                </div>

                {notifications.length > 0 && (
                  <div className="border-t border-gray-100 px-4 py-2.5 text-center">
                    <button className="text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700">
                      View all notifications
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Divider */}
        <div className="mx-0.5 hidden h-8 w-px bg-gray-200 sm:mx-1 sm:block" />

        {/* User Profile */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => {
              setProfileOpen(!profileOpen)
              setNotifOpen(false)
            }}
            className="flex items-center gap-1.5 rounded-xl px-1.5 py-1.5 transition-colors hover:bg-gray-100 sm:gap-2.5 sm:px-2"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-[11px] font-bold text-white sm:h-9 sm:w-9 sm:text-xs">
              {initials}
            </div>
            <div className="hidden text-left sm:block">
              <p className="max-w-[120px] truncate text-sm font-semibold leading-tight text-gray-800">{displayName}</p>
              <span className={`mt-0.5 inline-block rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${roleBadgeColors[role]}`}>
                {role}
              </span>
            </div>
            <ChevronDown className={`hidden h-4 w-4 text-gray-400 transition-transform sm:block ${profileOpen ? "rotate-180" : ""}`} />
          </button>

          {/* Profile Dropdown -- fullscreen on mobile, positioned on desktop */}
          {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/30 sm:hidden"
                onClick={() => setProfileOpen(false)}
              />
              <div className="fixed inset-x-3 top-16 z-50 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:absolute sm:inset-auto sm:right-0 sm:top-14 sm:w-72">
                {/* User info card */}
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-5 py-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-lg font-bold text-white">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">{displayName}</p>
                        <p className="truncate text-xs text-emerald-100">{displayEmail}</p>
                        <span className="mt-1 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                          {role}{user?.specialization ? ` - ${user.specialization}` : ""}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setProfileOpen(false)}
                      className="rounded-lg p-1 text-emerald-200 hover:text-white sm:hidden"
                      aria-label="Close profile"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Menu items */}
                <div className="p-2">
                  <button
                    onClick={() => {
                      setProfileOpen(false)
                      router.push(`/${role}`)
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-50 sm:py-2.5"
                  >
                    <User className="h-4 w-4 text-gray-400" />
                    My Dashboard
                  </button>
                  <button
                    onClick={() => setProfileOpen(false)}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-50 sm:py-2.5"
                  >
                    <Settings className="h-4 w-4 text-gray-400" />
                    Account Settings
                  </button>
                </div>

                {/* Logout */}
                <div className="border-t border-gray-100 p-2">
                  <button
                    onClick={() => {
                      setProfileOpen(false)
                      logout()
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 sm:py-2.5"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

