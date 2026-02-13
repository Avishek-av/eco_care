"use client"

import { useEffect, useState, useCallback } from "react"
import { DashboardLayout } from "@/components/layouts/DashboardLayout"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { StatCard } from "@/components/dashboard/StatCard"
import { AppointmentCard, type Appointment } from "@/components/dashboard/AppointmentCard"
import { Users, CalendarDays, CheckCircle2, Clock, Bell, BellRing, Leaf, Gauge, Droplets, Zap, Trash2, ChevronDown, ChevronUp, PieChart as PieChartIcon, TrendingUp } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"
import { AnalyticsChart } from "@/components/dashboard/AnalyticsChart"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts"

const PIE_COLORS = ["#059669", "#3b82f6", "#d97706", "#0d9488"]

export default function DoctorDashboard() {
  const { token, user, logout } = useAuth()
  const [appointments, setAppointments] = useState<any[]>([])
  const [notifications, setNotifications] = useState<any[]>([])
  const [orgStats, setOrgStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showEcoDetails, setShowEcoDetails] = useState(false)

  const fetchData = useCallback(async () => {
    if (!token) return
    try {
      setLoading(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"

      const res = await fetch(`${apiUrl}/appointments/doctor`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        const data = await res.json()
        if (data.success) {
          setAppointments(data.data)
        }
      } else {
        if (res.status === 401) return logout()
        const errorText = await res.text()
        console.error(`Doctor appointments API error (${res.status}):`, errorText)
      }

      const notifRes = await fetch(`${apiUrl}/notifications`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (notifRes.ok) {
        const notifData = await notifRes.json()
        if (notifData.success) {
          setNotifications(notifData.data)
        }
      } else {
        if (notifRes.status === 401) return logout()
        const notifErrorText = await notifRes.text()
        console.error(`Doctor notifications API error (${notifRes.status}):`, notifErrorText)
      }

      // Fetch organization sustainability
      const orgRes = await fetch(`${apiUrl}/sustainability/organization`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (orgRes.ok) {
        const orgData = await orgRes.json()
        if (orgData.success) {
          setOrgStats(orgData.data)
        }
      } else {
        if (orgRes.status === 401) return logout()
      }
    } catch (error) {
      console.error("Fetch error:", error)
      toast.error("Failed to fetch dashboard data")
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleCancel = async (id: string) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/appointments/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: "cancelled" })
      })
      if (res.ok) {
        toast.success("Appointment cancelled")
        fetchData()
      } else {
        const errorText = await res.text()
        console.error(`Cancel appointment API error (${res.status}):`, errorText)
        toast.error("Failed to cancel appointment")
      }
    } catch (error) {
      toast.error("Failed to cancel appointment")
    }
  }

  const handleComplete = async (id: string) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/appointments/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: "completed" })
      })
      if (res.ok) {
        toast.success("Appointment completed")
        fetchData()
      } else {
        const errorText = await res.text()
        console.error(`Complete appointment API error (${res.status}):`, errorText)
        toast.error("Failed to complete appointment")
      }
    } catch (error) {
      toast.error("Failed to complete appointment")
    }
  }

  const markNotificationRead = async (id: string) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/notifications/${id}/read`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` }
      })
      setNotifications(prev => prev.filter(n => n._id !== id))
    } catch (error) {
      console.error(error)
    }
  }

  const totalPatients = new Set(appointments.map((a) => a.patient?._id)).size
  const upcomingCount = appointments.filter((a) => a.status === "upcoming").length
  const completedCount = appointments.filter((a) => a.status === "completed").length
  const pendingCount = appointments.filter((a) => a.status === "pending").length
  const unreadNotifs = notifications.filter(n => !n.isRead).length

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <DashboardLayout role="doctor">
        {/* Notifications Header */}
        {unreadNotifs > 0 && (
          <div className="mb-6 flex items-center justify-between rounded-2xl bg-emerald-50 p-4 border border-emerald-100">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 animate-pulse">
                <BellRing className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-900">New Booking Alerts</p>
                <p className="text-xs text-emerald-700">You have {unreadNotifs} new appointment notifications</p>
              </div>
            </div>
            <button
              onClick={() => fetchData()}
              className="text-xs font-bold text-emerald-600 hover:underline"
            >
              Refresh
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Patients" value={totalPatients} icon={Users} color="emerald" change={`${totalPatients} recorded`} />
          <StatCard title="Upcoming" value={upcomingCount} icon={CalendarDays} color="blue" />
          <StatCard title="Completed" value={completedCount} icon={CheckCircle2} color="teal" />
          <StatCard title="Pending" value={pendingCount} icon={Clock} color="amber" />
        </div>

        {/* Today's Appointments */}
        <div id="appointments" className="mb-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Recent Appointments
          </h2>
          {appointments.length > 0 ? (
            <div className="space-y-3">
              {appointments.map((apt) => (
                <AppointmentCard
                  key={apt._id}
                  appointment={{
                    id: apt._id,
                    patient: apt.patient?.name || "Unknown",
                    patientEmail: apt.patient?.email,
                    patientPhone: apt.patient?.phone,
                    date: new Date(apt.date).toLocaleDateString(),
                    time: apt.time,
                    status: apt.status,
                    type: apt.reason || "Consultation"
                  }}
                  role="doctor"
                  onCancel={() => handleCancel(apt._id)}
                  onComplete={() => handleComplete(apt._id)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-8 text-center shadow-md">
              <CalendarDays className="mx-auto mb-3 h-10 w-10 text-gray-300" />
              <p className="text-gray-500">No appointments found</p>
            </div>
          )}
        </div>

        {/* Notification List */}
        {notifications.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-4 text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </h2>
            <div className="space-y-2">
              {notifications.map(n => (
                <div
                  key={n._id}
                  className={`flex items-center justify-between p-3 rounded-xl border ${n.isRead ? 'bg-white border-gray-100' : 'bg-blue-50 border-blue-100'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${n.isRead ? 'bg-gray-300' : 'bg-blue-500'}`} />
                    <p className="text-sm text-gray-700">{n.message}</p>
                  </div>
                  {!n.isRead && (
                    <button
                      onClick={() => markNotificationRead(n._id)}
                      className="text-[10px] font-bold text-blue-600 uppercase hover:underline"
                    >
                      Dismiss
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Organization Eco-Impact */}
        <div id="organization-eco" className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Leaf className="h-5 w-5 text-emerald-600" />
              Organization Eco-Impact
            </h2>
            <button
              onClick={() => setShowEcoDetails(!showEcoDetails)}
              className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              {showEcoDetails ? (
                <>Hide Details <ChevronUp className="h-4 w-4" /></>
              ) : (
                <>Show Detailed Analytics <ChevronDown className="h-4 w-4" /></>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Avg. Energy"
              value={`${orgStats?.avgEnergy?.toFixed(1) || 0} kWh`}
              icon={Zap}
              color="emerald"
              onClick={() => setShowEcoDetails(true)}
            />
            <StatCard
              title="Avg. Water"
              value={`${orgStats?.avgWater?.toFixed(1) || 0} L`}
              icon={Droplets}
              color="blue"
              onClick={() => setShowEcoDetails(true)}
            />
            <StatCard
              title="Avg. Waste"
              value={`${orgStats?.avgWaste?.toFixed(1) || 0} kg`}
              icon={Trash2}
              color="amber"
              onClick={() => setShowEcoDetails(true)}
            />
            <StatCard
              title="Eco Score"
              value={`${Math.round(orgStats?.avgScore || 0)}/100`}
              icon={Gauge}
              color="emerald"
              onClick={() => setShowEcoDetails(true)}
            />
          </div>

          {showEcoDetails && (
            <div className="mt-6 grid gap-6 lg:grid-cols-2 animate-in fade-in slide-in-from-top-4 duration-500">
              <AnalyticsChart
                title="Historical Carbon Trend (kg CO2)"
                data={orgStats?.trend?.length ? orgStats.trend : [{ month: "No Data", carbon: 0, score: 0 }]}
                type="line"
                dataKey="carbon"
                color="#059669"
                secondaryDataKey="score"
                secondaryColor="#3b82f6"
              />

              <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-50 text-center">
                <h3 className="mb-4 text-base font-semibold text-gray-800 flex items-center gap-2">
                  <PieChartIcon className="h-4 w-4 text-emerald-500" />
                  Resource Breakdown
                </h3>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={orgStats?.breakdown || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {(orgStats?.breakdown || []).map((_: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className="mt-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
            <p className="text-xs text-gray-500 leading-relaxed">
              These metrics represent the collective sustainability efforts of our hospital community.
              Values are calculated based on anonymized data from participating patients.
            </p>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

