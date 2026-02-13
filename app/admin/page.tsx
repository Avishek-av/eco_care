"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/layouts/DashboardLayout"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { StatCard } from "@/components/dashboard/StatCard"
import { AnalyticsChart } from "@/components/dashboard/AnalyticsChart"
import { Users, Stethoscope, CalendarDays, Leaf, AlertCircle, Trash2, Star, ShieldCheck, UserMinus, Search, Calculator, Zap, Droplets, Truck, Trash, Save, History, TrendingDown } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts"

const PIE_COLORS = ["#059669", "#3b82f6", "#d97706", "#0d9488", "#f43f5e", "#8b5cf6"]

export default function AdminDashboard() {
  const { token, logout } = useAuth()
  const [data, setData] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])
  const [medicines, setMedicines] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [medicineSearchTerm, setMedicineSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [activeTab, setActiveTab] = useState<"analytics" | "users" | "calculator" | "medicines">("analytics")
  const [orgEntries, setOrgEntries] = useState<any[]>([])
  const [calcInputs, setCalcInputs] = useState({
    energy: 0,
    water: 0,
    waste: 0,
    travel: 0,
    foodWaste: 0,
    otherWaste: 0
  })
  const [isSavingCalc, setIsSavingCalc] = useState(false)
  const [showAddMedicine, setShowAddMedicine] = useState(false)
  const [newMedicine, setNewMedicine] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    prescriptionRequired: false,
    category: "Medicine",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
  })
  const [isSavingMedicine, setIsSavingMedicine] = useState(false)


  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true)
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
        const res = await fetch(`${apiUrl}/admin/analytics`, {
          headers: { Authorization: `Bearer ${token}` }
        })

        if (res.ok) {
          const result = await res.json()
          if (result.success) {
            setData(result.data)
          }
        } else {
          if (res.status === 401) return logout()
          const errorText = await res.text()
          console.error(`Admin analytics API error (${res.status}):`, errorText)
        }
      } catch (error) {
        console.error("Failed to fetch analytics:", error)
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchAnalytics()
      fetchUsers()
      fetchMedicines()
      fetchOrgEntries()
    }
  }, [token])

  const fetchOrgEntries = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/sustainability/org-entries`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        const result = await res.json()
        if (result.success) {
          setOrgEntries(result.data)
        }
      }
    } catch (error) {
      console.error("Failed to fetch org entries:", error)
    }
  }

  const fetchUsers = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/admin/users`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        const result = await res.json()
        if (result.success) {
          setUsers(result.data)
        }
      } else {
        if (res.status === 401) return logout()
      }
    } catch (error) {
      console.error("Failed to fetch users:", error)
    }
  }

  const fetchMedicines = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/products`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        const data = await res.json()
        // Filter only medicines
        const meds = Array.isArray(data) ? data.filter((p) => p.category === "Medicine") : []
        setMedicines(meds)
      }
    } catch (error) {
      console.error("Failed to fetch medicines:", error)
    }
  }

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to permanently remove this user?")) return
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/admin/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        toast.success("User removed successfully")
        setUsers(prev => prev.filter(u => u._id !== id))
      } else {
        const err = await res.json()
        toast.error(err.message || "Failed to delete user")
      }
    } catch (error) {
      toast.error("Error deleting user")
    }
  }

  const handleToggleTopRated = async (id: string) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/admin/users/${id}/top-rated`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        const result = await res.json()
        toast.success(`Doctor ${result.data.isTopRated ? "is now" : "is no longer"} top rated`)
        setUsers(prev => prev.map(u => u._id === id ? { ...u, isTopRated: result.data.isTopRated } : u))
      }
    } catch (error) {
      toast.error("Error updating top rated status")
    }
  }

  const handleUpdateRole = async (id: string, newRole: string) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/admin/users/${id}/role`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ role: newRole })
      })
      if (res.ok) {
        toast.success(`Role updated to ${newRole}`)
        setUsers(prev => prev.map(u => u._id === id ? { ...u, role: newRole } : u))
      }
    } catch (error) {
      toast.error("Error updating role")
    }
  }

  const handleAddMedicine = async () => {
    if (!newMedicine.name || !newMedicine.description || newMedicine.price <= 0) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      setIsSavingMedicine(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newMedicine)
      })

      if (res.ok) {
        const result = await res.json()
        toast.success("Medicine added successfully")
        setMedicines(prev => [result.data, ...prev])
        setShowAddMedicine(false)
        setNewMedicine({
          name: "",
          description: "",
          price: 0,
          stock: 0,
          prescriptionRequired: false,
          category: "Medicine",
          image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
        })
      } else {
        const err = await res.json()
        toast.error(err.message || "Failed to add medicine")
      }
    } catch (error) {
      toast.error("Error adding medicine")
    } finally {
      setIsSavingMedicine(false)
    }
  }

  const handleDeleteMedicine = async (id: string) => {
    if (!confirm("Are you sure you want to delete this medicine?")) return
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        toast.success("Medicine deleted successfully")
        setMedicines(prev => prev.filter(m => m._id !== id))
      } else {
        const err = await res.json()
        toast.error(err.message || "Failed to delete medicine")
      }
    } catch (error) {
      toast.error("Error deleting medicine")
    }
  }

  const handleUpdateMedicineStock = async (id: string, newStock: number) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ stock: newStock })
      })
      if (res.ok) {
        const result = await res.json()
        toast.success("Stock updated successfully")
        setMedicines(prev => prev.map(m => m._id === id ? result.data : m))
      }
    } catch (error) {
      toast.error("Error updating stock")
    }
  }
  const handleSaveCalculation = async () => {
    if (Object.values(calcInputs).every(v => v === 0)) {
      toast.error("Please enter some usage values first")
      return
    }

    try {
      setIsSavingCalc(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/sustainability`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          energyUsage: calcInputs.energy,
          waterUsage: calcInputs.water,
          wasteGenerated: calcInputs.waste,
          travelDistance: calcInputs.travel,
          foodWaste: calcInputs.foodWaste,
          otherWaste: calcInputs.otherWaste,
          isOrganization: true
        })
      })

      if (res.ok) {
        toast.success("Organization sustainability record saved!")
        fetchOrgEntries()
        // Reset inputs
        setCalcInputs({ energy: 0, water: 0, waste: 0, travel: 0, foodWaste: 0, otherWaste: 0 })
      } else {
        const err = await res.json()
        toast.error(err.message || "Failed to save record")
      }
    } catch (error) {
      toast.error("Error saving calculation")
    } finally {
      setIsSavingCalc(false)
    }
  }

  // Emission Factors (kg CO2)
  const factors = { energy: 0.42, water: 0.0003, waste: 0.5, travel: 0.21, food: 0.5, other: 0.3 }
  const realTimeCO2 = {
    energy: +(calcInputs.energy * factors.energy).toFixed(2),
    water: +(calcInputs.water * factors.water).toFixed(2),
    waste: +(calcInputs.waste * factors.waste).toFixed(2),
    travel: +(calcInputs.travel * factors.travel).toFixed(2),
    food: +(calcInputs.foodWaste * factors.food).toFixed(2),
    other: +(calcInputs.otherWaste * factors.other).toFixed(2),
  }
  const totalCO2 = +(Object.values(realTimeCO2).reduce((a, b) => a + b, 0)).toFixed(2)

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = roleFilter === "all" || u.role === roleFilter
    return matchesSearch && matchesFilter
  })

  const filteredMedicines = medicines.filter(m =>
    m.name.toLowerCase().includes(medicineSearchTerm.toLowerCase()) ||
    m.description.toLowerCase().includes(medicineSearchTerm.toLowerCase())
  )


  if (loading) {
    return (
      <DashboardLayout role="admin">
        <div className="flex h-[60vh] items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
        </div>
      </DashboardLayout>
    )
  }

  const counts = data?.counts || {}
  const sustainabilityAvg = data?.sustainabilityAvg || {}

  const pieData = [
    { name: "Energy", value: sustainabilityAvg.avgEnergy || 0 },
    { name: "Water", value: sustainabilityAvg.avgWater || 0 },
    { name: "Waste", value: sustainabilityAvg.avgWaste || 0 },
    { name: "Travel", value: sustainabilityAvg.avgTravel || 0 },
  ].filter(d => d.value > 0)

  // Fallback for pie chart if no data
  const displayPieData = pieData.length > 0 ? pieData : [{ name: "No Data", value: 1 }]
  const pieColors = pieData.length > 0 ? PIE_COLORS : ["#e5e7eb"]

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <DashboardLayout role="admin">
        {/* Stats */}
        <div id="users-stats" className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Users" value={counts.totalUsers || 0} icon={Users} color="emerald" change={`${counts.totalUsers || 0} active`}
            onClick={() => { setActiveTab("users"); setRoleFilter("all"); }}
          />
          <StatCard title="Total Doctors" value={counts.totalDoctors || 0} icon={Stethoscope} color="teal" change="8 verified"
            onClick={() => { setActiveTab("users"); setRoleFilter("doctor"); }}
          />
          <StatCard title="Total Patients" value={counts.totalPatients || 0} icon={Users} color="blue"
            onClick={() => { setActiveTab("users"); setRoleFilter("patient"); }}
          />
          <StatCard title="Sustainability Index" value={`${counts.avgSustainabilityIndex || 0}/100`} icon={Leaf} color="amber"
            onClick={() => setActiveTab("analytics")}
          />
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 border-b border-gray-100">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-2 text-sm font-semibold transition-colors ${activeTab === "analytics" ? "border-b-2 border-emerald-500 text-emerald-600" : "text-gray-500 hover:text-gray-700"}`}
          >
            Analytics Overview
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2 text-sm font-semibold transition-colors ${activeTab === "users" ? "border-b-2 border-emerald-500 text-emerald-600" : "text-gray-500 hover:text-gray-700"}`}
          >
            User Management
          </button>
          <button
            onClick={() => setActiveTab("calculator")}
            className={`px-4 py-2 text-sm font-semibold transition-colors ${activeTab === "calculator" ? "border-b-2 border-emerald-500 text-emerald-600" : "text-gray-500 hover:text-gray-700"}`}
          >
            Sustainability
          </button>
        </div>

        {activeTab === "analytics" ? (
          <div id="analytics" className="grid gap-6 lg:grid-cols-2">

            <AnalyticsChart
              title="Monthly Appointments"
              data={data?.monthlyAppointments?.length ? data.monthlyAppointments.map((m: any) => ({
                name: m.month,
                Appointments: m.total,
                Completed: m.completed
              })) : [{ name: "No Data", Appointments: 0, Completed: 0 }]}
              type="line"
              dataKey="Appointments"
              color="#059669"
              secondaryDataKey="Completed"
              secondaryColor="#0d9488"
            />

            <AnalyticsChart
              title="Carbon Emission Trend (kg CO2)"
              data={data?.carbonTrend?.length ? data.carbonTrend.map((m: any) => ({
                name: m.month,
                Carbon: m.carbon,
                Score: m.score
              })) : [{ name: "No Data", Carbon: 0, Score: 0 }]}
              type="line"
              dataKey="Carbon"
              color="#059669"
              secondaryDataKey="Score"
              secondaryColor="#3b82f6"
            />

            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="mb-4 text-base font-semibold text-gray-800">
                Average Resource Usage
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Avg. Energy Usage</span>
                  <span className="font-bold text-emerald-600">{sustainabilityAvg.avgEnergy?.toFixed(1) || 0} kWh</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Avg. Water Usage</span>
                  <span className="font-bold text-blue-600">{sustainabilityAvg.avgWater?.toFixed(1) || 0} L</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Avg. Waste Generated</span>
                  <span className="font-bold text-amber-600">{sustainabilityAvg.avgWaste?.toFixed(1) || 0} kg</span>
                </div>
              </div>
            </div>

            {/* Sustainability Resource Breakdown */}
            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="mb-4 text-base font-semibold text-gray-800">
                Sustainability Resource Breakdown
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={displayPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={110}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {displayPieData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={pieColors[index % pieColors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [
                      `${value.toFixed(1)} unit`,
                      "",
                    ]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      fontSize: "12px",
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                    formatter={(value: string) => (
                      <span className="text-sm text-gray-600">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        ) : activeTab === "users" ? (
          <div id="user-management" className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold text-gray-800">Hospital Staff & Patients</h2>
              <div className="flex gap-4 items-center">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-emerald-400"
                >
                  <option value="all">All Roles</option>
                  <option value="doctor">Doctors</option>
                  <option value="patient">Patients</option>
                  <option value="admin">Admins</option>
                </select>
                <div className="relative max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-md border border-gray-50">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-100">
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Name</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Role</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Status</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((u) => (
                        <tr key={u._id} className="group hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-800">{u.name}</span>
                              <span className="text-xs text-gray-400">{u.email}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <select
                              value={u.role}
                              onChange={(e) => handleUpdateRole(u._id, e.target.value)}
                              className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize border-none outline-none cursor-pointer ${u.role === 'doctor' ? 'bg-teal-100 text-teal-700' :
                                u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                }`}
                            >
                              <option value="patient">Patient</option>
                              <option value="doctor">Doctor</option>
                              <option value="admin">Admin</option>
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${u.isActive ? 'text-emerald-600' : 'text-gray-400'}`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${u.isActive ? 'bg-emerald-600' : 'bg-gray-300'}`} />
                              {u.isActive ? 'Active' : 'Deactivated'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {u.role === "doctor" && (
                                <button
                                  onClick={() => handleToggleTopRated(u._id)}
                                  className={`rounded-lg p-1.5 transition-colors ${u.isTopRated ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-400 hover:text-amber-500'}`}
                                  title={u.isTopRated ? "Remove from Top Rated" : "Mark as Top Rated"}
                                >
                                  <Star className={`h-4 w-4 ${u.isTopRated ? 'fill-current' : ''}`} />
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteUser(u._id)}
                                className="rounded-lg p-1.5 bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-600 transition-colors"
                                title="Delete User"
                                disabled={u._id === data?.user?._id}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                          <UserMinus className="mx-auto mb-2 h-8 w-8 text-gray-200" />
                          No users found matching your search
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div id="co2-calculator" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Calculator Form */}
              <div className="flex-1 rounded-2xl bg-white p-6 shadow-md border border-gray-50">
                <div className="flex items-center gap-2 mb-6 text-emerald-600 font-semibold uppercase tracking-wider text-xs">
                  <Calculator className="h-4 w-4" />
                  Direct Organization Impact Calculator
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Zap className="h-4 w-4 text-amber-500" /> Energy Usage (kWh)
                    </label>
                    <input
                      type="number"
                      value={calcInputs.energy || ''}
                      onChange={(e) => setCalcInputs({ ...calcInputs, energy: Number(e.target.value) })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      placeholder="Enter kWh..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-blue-500" /> Water Usage (L)
                    </label>
                    <input
                      type="number"
                      value={calcInputs.water || ''}
                      onChange={(e) => setCalcInputs({ ...calcInputs, water: Number(e.target.value) })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      placeholder="Enter liters..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Trash className="h-4 w-4 text-rose-500" /> General Waste (kg)
                    </label>
                    <input
                      type="number"
                      value={calcInputs.waste || ''}
                      onChange={(e) => setCalcInputs({ ...calcInputs, waste: Number(e.target.value) })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      placeholder="Enter kg..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Truck className="h-4 w-4 text-emerald-500" /> Logistics/Travel (km)
                    </label>
                    <input
                      type="number"
                      value={calcInputs.travel || ''}
                      onChange={(e) => setCalcInputs({ ...calcInputs, travel: Number(e.target.value) })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      placeholder="Enter distance..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700">Food Waste (kg)</label>
                    <input
                      type="number"
                      value={calcInputs.foodWaste || ''}
                      onChange={(e) => setCalcInputs({ ...calcInputs, foodWaste: Number(e.target.value) })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700">Other Waste (kg)</label>
                    <input
                      type="number"
                      value={calcInputs.otherWaste || ''}
                      onChange={(e) => setCalcInputs({ ...calcInputs, otherWaste: Number(e.target.value) })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSaveCalculation}
                  disabled={isSavingCalc}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50"
                >
                  {isSavingCalc ? "Saving..." : <><Save className="h-4 w-4" /> Save Monthly Audit</>}
                </button>
              </div>

              {/* Live Preview */}
              <div className="w-full md:w-80 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white shadow-lg">
                <h3 className="mb-4 text-sm font-medium opacity-80 uppercase tracking-widest">Live Result</h3>
                <div className="mb-6">
                  <p className="text-4xl font-bold">{totalCO2}</p>
                  <p className="text-xs opacity-70 mt-1 uppercase">Total kg CO2 Estimated</p>
                </div>

                <div className="space-y-4 border-t border-white/10 pt-4">
                  <div className="flex justify-between text-xs">
                    <span>Energy</span>
                    <span className="font-semibold">{realTimeCO2.energy} kg</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Water</span>
                    <span className="font-semibold">{realTimeCO2.water} kg</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Waste (incl. Food/Other)</span>
                    <span className="font-semibold">{+(realTimeCO2.waste + realTimeCO2.food + realTimeCO2.other).toFixed(2)} kg</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Travel</span>
                    <span className="font-semibold">{realTimeCO2.travel} kg</span>
                  </div>
                </div>

                <div className="mt-8 rounded-xl bg-white/10 p-4 border border-white/10">
                  <p className="text-[10px] leading-relaxed opacity-80 italic italic">
                    Note: Calculations use standard hospital-grade emission factors.
                    Factors: Energy (0.42), Water (0.0003), Waste (0.5), Travel (0.21).
                  </p>
                </div>
              </div>
            </div>

            {/* Audit History */}
            <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-50">
              <div className="flex items-center justify-between mb-6">
                <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                  <History className="h-5 w-5 text-gray-400" />
                  Organization Audit History
                </h3>
                <TrendingDown className="h-5 w-5 text-emerald-500" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      <th className="pb-3 px-2">Date</th>
                      <th className="pb-3 px-2">Total CO2</th>
                      <th className="pb-3 px-2">Energy (kWh)</th>
                      <th className="pb-3 px-2">Waste (kg)</th>
                      <th className="pb-3 px-2">Eco Score</th>
                      <th className="pb-3 px-2 text-right">Auditor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orgEntries.length > 0 ? orgEntries.map(entry => (
                      <tr key={entry._id} className="border-b border-gray-50 text-sm hover:bg-gray-50/50">
                        <td className="py-3 px-2 font-medium text-gray-600">
                          {new Date(entry.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-2 font-bold text-emerald-600">
                          {entry.carbonFootprint.total}
                        </td>
                        <td className="py-3 px-2 text-gray-500">{entry.energyUsage}</td>
                        <td className="py-3 px-2 text-gray-500">{entry.wasteGenerated}</td>
                        <td className="py-3 px-2 uppercase text-[10px] font-bold">
                          <span className={`px-2 py-0.5 rounded-full ${entry.score >= 80 ? 'bg-emerald-100 text-emerald-700' :
                              entry.score >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                            }`}>
                            {entry.score}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right text-xs text-gray-400 italic">
                          {entry.user?.name || "System"}
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-gray-400 italic">
                          No audit history available yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  )
}

