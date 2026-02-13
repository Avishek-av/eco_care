"use client"

import React, { useEffect, useState, useCallback } from "react"
import { DashboardLayout } from "@/components/layouts/DashboardLayout"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { StatCard } from "@/components/dashboard/StatCard"
import { AppointmentCard, type Appointment } from "@/components/dashboard/AppointmentCard"
import { NearbyHospitals } from "@/components/dashboard/NearbyHospitals"
import { CalendarDays, CheckCircle2, Hospital, Pill, Clock, User, Apple, ChevronDown, Check, Save, Trash2 } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"

export default function PatientDashboard() {
  const { token, logout } = useAuth()
  const [appointments, setAppointments] = useState<any[]>([])
  const [doctors, setDoctors] = useState<any[]>([])
  const [medicineHistory, setMedicineHistory] = useState<any[]>([])
  const [bookingDoctor, setBookingDoctor] = useState("")
  const [bookingDate, setBookingDate] = useState("")
  const [bookingTime, setBookingTime] = useState("10:00 AM")
  const [loading, setLoading] = useState(true)
  const [expandedFood, setExpandedFood] = useState<string | null>(null)
  const [selectedFoods, setSelectedFoods] = useState<Set<string>>(new Set())
  const [mealPlans, setMealPlans] = useState({ breakfast: [], lunch: [], dinner: [] })
  const [showMealPlanner, setShowMealPlanner] = useState(false)
  const [isSavingDiet, setIsSavingDiet] = useState(false)
  const [dietPreferences, setDietPreferences] = useState<any>(null)

  const fetchData = useCallback(async () => {
    if (!token) return
    try {
      setLoading(true)
      // Fetch appointments - patient's own appointments
      const apptRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/appointments/my`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (!apptRes.ok) {
        if (apptRes.status === 401) return logout()
      } else {
        const apptData = await apptRes.json()
        if (apptData.success) {
          setAppointments(apptData.data)
        }
      }

      // Fetch doctors
      const docRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/auth/doctors`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (docRes.ok) {
        const docData = await docRes.json()
        if (docData.success) {
          setDoctors(docData.data)
        }
      } else {
        if (docRes.status === 401) return logout()
        const docErrorText = await docRes.text()
        console.error("Doctors API error:", docErrorText)
      }

      // Fetch medicine history
      const medRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/medicine-history`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (medRes.ok) {
        const medData = await medRes.json()
        if (medData.success) {
          setMedicineHistory(medData.data)
        }
      } else {
        console.error("Medicine history API error")
      }

      // Fetch diet preferences
      const dietRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/diet-preferences`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (dietRes.ok) {
        const dietData = await dietRes.json()
        if (dietData.success && dietData.data) {
          setDietPreferences(dietData.data)
          const selected = new Set(dietData.data.selectedFoods.filter((f: any) => f.selected).map((f: any) => f.foodId))
          setSelectedFoods(selected)
          setMealPlans(dietData.data.mealPlans)
        }
      } else {
        console.error("Diet preferences API error")
      }
    } catch (error) {
      console.error("Fetch error:", error)
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleCancel = async (id: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/appointments/${id}/status`, {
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
      }
    } catch (error) {
      toast.error("Failed to cancel appointment")
    }
  }

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!bookingDoctor || !bookingDate) {
      toast.error("Please select a doctor and date")
      return
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          doctor: bookingDoctor,
          date: bookingDate,
          time: bookingTime,
          reason: "General Consultation"
        })
      })

      if (res.ok) {
        toast.success("Appointment booked successfully!")
        setBookingDoctor("")
        setBookingDate("")
        fetchData()
      } else {
        const error = await res.json()
        toast.error(error.message || "Failed to book appointment")
      }
    } catch (error) {
      toast.error("Error booking appointment")
    }
  }

  const upcomingCount = appointments.filter((a) => a.status === "upcoming").length
  const completedCount = appointments.filter((a) => a.status === "completed").length

  // Diet data - All Organic & Sustainable
  const allFoods = [
    {
      id: "rice",
      foodItem: "Organic Brown Rice (Cooked)",
      servingSize: "1 cup (158g)",
      calories: 206,
      protein: 4.3,
      carbs: 45,
      fats: 0.3,
      vitamins: "Thiamine, Niacin, Iron",
      benefits: "Certified organic, pesticide-free grain. Higher fiber than white rice for better digestion. Sustainably farmed with minimal environmental impact. No synthetic fertilizers reduce soil pollution. Perfect for eco-conscious healthy living."
    },
    {
      id: "lentils",
      foodItem: "Organic Lentils (Cooked)",
      servingSize: "1 cup (198g)",
      calories: 230,
      protein: 18,
      carbs: 40,
      fats: 0.8,
      vitamins: "Iron, Folate, Magnesium",
      benefits: "100% organic, nitrogen-fixing legume that enriches soil naturally. No pesticides or GMOs. Reduces carbon footprint through local cultivation. Excellent plant-based protein source for sustainable vegetarian diets. Supports both personal and planetary health."
    },
    {
      id: "chicken",
      foodItem: "Organic Free-Range Chicken Breast (Cooked)",
      servingSize: "100g",
      calories: 165,
      protein: 31,
      carbs: 0,
      fats: 3.6,
      vitamins: "B6, Selenium, Phosphorus",
      benefits: "Ethically raised, hormone-free, antibiotic-free poultry from certified organic farms. Free-range birds are healthier with better omega-3 content. Supports sustainable animal farming practices. Lower environmental impact through humane, eco-friendly farming methods."
    },
    {
      id: "eggs",
      foodItem: "Organic Free-Range Eggs (2 large)",
      servingSize: "100g",
      calories: 155,
      protein: 13,
      carbs: 1.1,
      fats: 11,
      vitamins: "Choline, Lutein, Vitamin D",
      benefits: "Laid by pastured hens fed organic, non-GMO feed. No synthetic hormones or antibiotics. Hens raised in humane conditions outdoors. Higher nutritional content than conventionally raised eggs. Supports sustainable, ethical farming and animal welfare."
    },
    {
      id: "spinach",
      foodItem: "Organic Fresh Spinach (Raw)",
      servingSize: "1 cup (30g)",
      calories: 7,
      protein: 0.9,
      carbs: 1.1,
      fats: 0.1,
      vitamins: "Iron, Calcium, Vitamins K & A",
      benefits: "Certified organic, pesticide-free leafy green. Zero synthetic chemicals or harmful residues. Sourced from sustainable farms using water-conservation techniques. Highest nutrient density available. Supports local farming and reduces environmental toxins."
    },
    {
      id: "almonds",
      foodItem: "Organic Fair-Trade Almonds",
      servingSize: "1 oz (28g)",
      calories: 164,
      protein: 6,
      carbs: 6,
      fats: 14,
      vitamins: "Vitamin E, Magnesium, Manganese",
      benefits: "Fair-trade certified organic nuts from sustainable orchards. No pesticides, GMOs, or chemical processing. Water-efficient farming practices in drought-resistant cultivation. Direct support to local farming communities. Minimal carbon footprint compared to imported nuts."
    },
    {
      id: "banana",
      foodItem: "Organic Fair-Trade Banana (Medium)",
      servingSize: "118g",
      calories: 105,
      protein: 1.3,
      carbs: 27,
      fats: 0.3,
      vitamins: "Potassium, Vitamin B6, Vitamin C",
      benefits: "Fair-trade certified organic bananas from sustainable tropical farms. No chemical pesticides or artificial ripening agents. Direct economic benefits to farming communities. Biodiversity-friendly cultivation reduces deforestation. Supports ethical, sustainable agriculture practices."
    },
    {
      id: "tomatoes",
      foodItem: "Organic Heirloom Tomatoes (Raw)",
      servingSize: "1 medium (123g)",
      calories: 22,
      protein: 1.1,
      carbs: 4.8,
      fats: 0.2,
      vitamins: "Lycopene, Vitamin C, Potassium",
      benefits: "Certified organic, non-GMO heirloom varieties. No synthetic fertilizers, pesticides, or fungicides. Locally grown to reduce transportation carbon footprint. Higher lycopene content due to proper ripening. Supports seed diversity and sustainable farming heritage."
    }
  ]

  const toggleFoodSelection = (foodId: string) => {
    const newSelected = new Set(selectedFoods)
    if (newSelected.has(foodId)) {
      newSelected.delete(foodId)
    } else {
      newSelected.add(foodId)
    }
    setSelectedFoods(newSelected)
  }

  const generateMealPlan = () => {
    if (selectedFoods.size === 0) {
      toast.error("Please select at least one food item")
      return
    }

    const selectedItems = allFoods.filter(f => selectedFoods.has(f.id))
    
    // Simple meal distribution: breakfast (3), lunch (3), dinner (2)
    const breakfast = selectedItems.slice(0, Math.ceil(selectedItems.length / 3))
    const lunch = selectedItems.slice(Math.ceil(selectedItems.length / 3), Math.ceil(selectedItems.length * 2 / 3))
    const dinner = selectedItems.slice(Math.ceil(selectedItems.length * 2 / 3))

    const formatMeal = (items: typeof allFoods) => 
      items.map(item => ({
        foodId: item.id,
        foodName: item.foodItem,
        servingSize: item.servingSize,
        quantity: 1,
        calories: item.calories,
        protein: item.protein,
        carbs: item.carbs,
        fats: item.fats,
      }))

    setMealPlans({
      breakfast: formatMeal(breakfast),
      lunch: formatMeal(lunch),
      dinner: formatMeal(dinner),
    })
    setShowMealPlanner(true)
    toast.success("Meal plan generated!")
  }

  const saveDietPreferences = async () => {
    if (selectedFoods.size === 0) {
      toast.error("Please select at least one food item")
      return
    }

    try {
      setIsSavingDiet(true)
      const selectedFoodsData = allFoods
        .filter(f => selectedFoods.has(f.id))
        .map(f => ({
          foodId: f.id,
          foodName: f.foodItem,
          selected: true,
        }))

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/diet-preferences`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          selectedFoods: selectedFoodsData,
          mealPlans,
          dailyTargets: {
            calories: 2000,
            protein: 50,
            carbs: 300,
            fats: 65,
          },
        }),
      })

      if (res.ok) {
        const data = await res.json()
        setDietPreferences(data.data)
        toast.success("Diet preferences saved successfully!")
      } else {
        toast.error("Failed to save diet preferences")
      }
    } catch (error) {
      console.error("Error saving diet:", error)
      toast.error("Error saving diet preferences")
    } finally {
      setIsSavingDiet(false)
    }
  }

  const calculateTotalNutrients = (meal: any[]) => {
    return meal.reduce(
      (acc, item) => ({
        calories: acc.calories + (item.calories * (item.quantity || 1)),
        protein: acc.protein + (item.protein * (item.quantity || 1)),
        carbs: acc.carbs + (item.carbs * (item.quantity || 1)),
        fats: acc.fats + (item.fats * (item.quantity || 1)),
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    )
  }

  const dayTotalNutrients = {
    calories:
      calculateTotalNutrients(mealPlans.breakfast).calories +
      calculateTotalNutrients(mealPlans.lunch).calories +
      calculateTotalNutrients(mealPlans.dinner).calories,
    protein:
      calculateTotalNutrients(mealPlans.breakfast).protein +
      calculateTotalNutrients(mealPlans.lunch).protein +
      calculateTotalNutrients(mealPlans.dinner).protein,
    carbs:
      calculateTotalNutrients(mealPlans.breakfast).carbs +
      calculateTotalNutrients(mealPlans.lunch).carbs +
      calculateTotalNutrients(mealPlans.dinner).carbs,
    fats:
      calculateTotalNutrients(mealPlans.breakfast).fats +
      calculateTotalNutrients(mealPlans.lunch).fats +
      calculateTotalNutrients(mealPlans.dinner).fats,
  }

  return (
    <ProtectedRoute allowedRoles={["patient"]}>
      <DashboardLayout role="patient">
        {/* Stats */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard title="Upcoming Appointments" value={upcomingCount} icon={CalendarDays} color="blue" change={`${upcomingCount} scheduled`} />
          <StatCard title="Completed" value={completedCount} icon={CheckCircle2} color="emerald" />
          <StatCard title="Specialists Tool" value={doctors.length} icon={Hospital} color="teal" change={`${doctors.length} available`} />
        </div>

        {/* Booking Section */}
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-md border border-emerald-50">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">Book an Appointment</h2>
          <form onSubmit={handleBook} className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label htmlFor="doctor-select" className="mb-1.5 block text-sm font-medium text-gray-700">
                Select Doctor
              </label>
              <select
                id="doctor-select"
                value={bookingDoctor}
                onChange={(e) => setBookingDoctor(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Choose a doctor...</option>
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id} disabled={!doc.isAvailable}>
                    {doc.name} (Specialist) - {doc.isAvailable ? "Available" : "Away"}
                  </option>
                ))}

              </select>
            </div>
            <div className="flex-1">
              <label htmlFor="date-select" className="mb-1.5 block text-sm font-medium text-gray-700">
                Select Date
              </label>
              <input
                id="date-select"
                type="date"
                value={bookingDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="w-full md:w-32">
              <label htmlFor="time-select" className="mb-1.5 block text-sm font-medium text-gray-700">
                Time
              </label>
              <select
                id="time-select"
                value={bookingTime}
                onChange={(e) => setBookingTime(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="9:00 AM">9:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="1:00 PM">1:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
              </select>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] md:mb-0.5"
            >
              Book Now
            </button>
          </form>
        </div>

        {/* Appointments */}
        <div id="appointments" className="mb-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">Your Appointments</h2>
          <div className="space-y-3">
            {appointments.length > 0 ? (
              appointments.map((apt) => (
                <AppointmentCard
                  key={apt._id}
                  appointment={{
                    id: apt._id,
                    doctor: apt.doctor?.name || "Unknown Doctor",
                    doctorSpecialty: apt.doctor?.specialization,
                    date: new Date(apt.date).toLocaleDateString(),
                    time: apt.time,
                    status: apt.status,
                    type: apt.reason
                  }}
                  role="patient"
                  onCancel={() => handleCancel(apt._id)}
                />
              ))
            ) : (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm border border-gray-50">
                <CalendarDays className="mx-auto mb-3 h-10 w-10 text-gray-300" />
                <p className="text-gray-500 font-medium">No appointments booked yet</p>
                <p className="text-sm text-gray-400">Book your first consultation above</p>
              </div>
            )}
          </div>
        </div>

        {/* Available Specialists */}
        <div id="specialists" className="mb-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">Available Specialists</h2>
          {doctors.length > 0 ? (
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-4 min-w-min">
                {doctors.map((doc) => (
                  <div
                    key={doc._id}
                    className="flex-shrink-0 w-64 rounded-2xl bg-white p-5 shadow-md border border-emerald-50 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-600 font-semibold text-lg">
                        {doc.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 truncate">{doc.name}</p>
                        <p className="text-xs text-gray-500 truncate">{doc.specialization}</p>
                      </div>
                    </div>
                    <div className="mb-4 space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">{doc.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex h-2 w-2 rounded-full ${doc.isAvailable ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                        <span className={`text-xs font-medium ${doc.isAvailable ? 'text-emerald-600' : 'text-gray-500'}`}>
                          {doc.isAvailable ? 'Available' : 'Away'}
                        </span>
                      </div>
                    </div>
                    {doc.isTopRated && (
                      <div className="mb-3 inline-block rounded-full bg-amber-100 px-2 py-1 text-[10px] font-semibold text-amber-700">
                        ⭐ Top Rated
                      </div>
                    )}
                    <button
                      onClick={() => {
                        setBookingDoctor(doc._id)
                        document.getElementById('appointments')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="w-full rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98]"
                    >
                      Book Appointment
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm border border-gray-50">
              <Hospital className="mx-auto mb-3 h-10 w-10 text-gray-300" />
              <p className="text-gray-500 font-medium">No specialists available</p>
            </div>
          )}
        </div>

        {/* Medicine History */}
        <div id="medicine-history" className="mb-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">Your Medicine History</h2>
          {medicineHistory.length > 0 ? (
            <div className="space-y-3">
              {medicineHistory.map((med) => (
                <div
                  key={med._id}
                  className="rounded-2xl bg-white p-5 shadow-md border border-emerald-50 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Pill className="h-5 w-5 text-emerald-600" />
                        <h3 className="font-semibold text-gray-800">{med.medicineName}</h3>
                        <span className={`ml-auto inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          med.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                          med.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {med.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                        <div>
                          <p className="text-xs text-gray-500">Dosage</p>
                          <p className="font-medium">{med.dosage}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Frequency</p>
                          <p className="font-medium">{med.frequency}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Start Date</p>
                          <p className="font-medium">{new Date(med.startDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">End Date</p>
                          <p className="font-medium">{new Date(med.endDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      {med.doctor && (
                        <div className="mt-3 flex items-center gap-2 rounded-lg bg-gray-50 p-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <span className="text-xs text-gray-600">
                            Prescribed by <span className="font-semibold">{med.doctor.name}</span> ({med.doctor.specialization})
                          </span>
                        </div>
                      )}
                      {med.reason && (
                        <p className="mt-2 text-xs text-gray-500">Reason: <span className="font-medium">{med.reason}</span></p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm border border-gray-50">
              <Pill className="mx-auto mb-3 h-10 w-10 text-gray-300" />
              <p className="text-gray-500 font-medium">No medicine history yet</p>
              <p className="text-sm text-gray-400">Your medicine records will appear here</p>
            </div>
          )}
        </div>

        {/* Balanced Diet Recommendations */}
        <div id="diet" className="mb-6">
          <h2 className="mb-2 text-lg font-semibold text-gray-800">🌱 Organic & Sustainable Personalized Diet Plan</h2>
          <p className="mb-6 text-sm text-gray-600">
            Build your personalized meal plan using certified organic, sustainably-sourced foods. All items are pesticide-free, ethically produced, and support local farming communities. Create balanced meal plans across breakfast, lunch, and dinner while promoting eco-friendly healthcare solutions that benefit both you and the planet.
          </p>

          {!showMealPlanner ? (
            <div>
              {/* Food Selection Cards */}
              <div className="mb-6">
                <h3 className="mb-4 font-semibold text-gray-700">Step 1: Select Your Preferred Foods</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {allFoods.map((food) => (
                    <div
                      key={food.id}
                      onClick={() => toggleFoodSelection(food.id)}
                      className={`relative rounded-2xl border-2 p-5 cursor-pointer transition-all ${
                        selectedFoods.has(food.id)
                          ? "border-emerald-600 bg-emerald-50 shadow-lg"
                          : "border-gray-200 bg-white hover:border-emerald-300 shadow-md"
                      }`}
                    >
                      {selectedFoods.has(food.id) && (
                        <div className="absolute right-3 top-3 rounded-full bg-emerald-600 p-1 text-white">
                          <Check className="h-4 w-4" />
                        </div>
                      )}
                      <div className="mb-3 flex items-start gap-2">
                        <Apple className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{food.foodItem}</h4>
                          <p className="text-xs text-gray-500">{food.servingSize}</p>
                        </div>
                      </div>

                      <div className="mb-3 space-y-1 text-xs text-gray-600">
                        <div className="flex justify-between">
                          <span>Calories:</span>
                          <span className="font-semibold">{food.calories}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Protein:</span>
                          <span className="font-semibold text-emerald-600">{food.protein}g</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Carbs:</span>
                          <span className="font-semibold text-blue-600">{food.carbs}g</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fats:</span>
                          <span className="font-semibold text-amber-600">{food.fats}g</span>
                        </div>
                      </div>

                      <p className="text-[10px] text-gray-500 leading-relaxed italic">{food.benefits}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Generate Meal Plan Button */}
              <div className="flex gap-3">
                <button
                  onClick={generateMealPlan}
                  disabled={selectedFoods.size === 0}
                  className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Step 2: Generate Meal Plan
                </button>
                <span className="flex items-center text-sm text-gray-500">
                  {selectedFoods.size} food(s) selected
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Meal Plan Display */}
              {Object.entries(mealPlans).map(([mealType, items]: [string, any]) => {
                const mealNutrients = calculateTotalNutrients(items)
                return (
                  <div key={mealType} className="rounded-2xl border border-emerald-50 bg-white p-6 shadow-md">
                    <h3 className="mb-4 text-lg font-semibold text-gray-800 capitalize">{mealType}</h3>
                    
                    {items.length > 0 ? (
                      <>
                        <div className="mb-4 space-y-2">
                          {items.map((item: any, idx: number) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between rounded-lg bg-gray-50 p-3 hover:bg-emerald-50 transition-colors"
                            >
                              <div>
                                <p className="font-medium text-gray-800">{item.foodName}</p>
                                <p className="text-xs text-gray-500">{item.servingSize}</p>
                              </div>
                              <div className="text-right text-sm">
                                <p className="font-semibold text-gray-800">{item.calories} cal</p>
                                <p className="text-xs text-gray-500">
                                  P: {item.protein}g | C: {item.carbs}g | F: {item.fats}g
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-gray-200 pt-3">
                          <div className="grid grid-cols-4 gap-2 text-center">
                            <div>
                              <p className="text-xs text-gray-500">Calories</p>
                              <p className="font-bold text-gray-800">{Math.round(mealNutrients.calories)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Protein</p>
                              <p className="font-bold text-emerald-600">{Math.round(mealNutrients.protein)}g</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Carbs</p>
                              <p className="font-bold text-blue-600">{Math.round(mealNutrients.carbs)}g</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Fats</p>
                              <p className="font-bold text-amber-600">{Math.round(mealNutrients.fats)}g</p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <p className="text-gray-500">No items for this meal</p>
                    )}
                  </div>
                )
              })}

              {/* Daily Totals */}
              <div className="rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-6">
                <h4 className="mb-4 font-semibold text-gray-800">Daily Total Nutrition</h4>
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Total Calories</p>
                    <p className="text-3xl font-bold text-gray-800">{Math.round(dayTotalNutrients.calories)}</p>
                    <p className="text-xs text-gray-500">Target: 2000</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Protein</p>
                    <p className="text-3xl font-bold text-emerald-600">{Math.round(dayTotalNutrients.protein)}g</p>
                    <p className="text-xs text-gray-500">Target: 50g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Carbs</p>
                    <p className="text-3xl font-bold text-blue-600">{Math.round(dayTotalNutrients.carbs)}g</p>
                    <p className="text-xs text-gray-500">Target: 300g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Fats</p>
                    <p className="text-3xl font-bold text-amber-600">{Math.round(dayTotalNutrients.fats)}g</p>
                    <p className="text-xs text-gray-500">Target: 65g</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowMealPlanner(false)}
                  className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-50"
                >
                  Back to Selection
                </button>
                <button
                  onClick={saveDietPreferences}
                  disabled={isSavingDiet}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  {isSavingDiet ? "Saving..." : "Save Diet Plan"}
                </button>
              </div>

              {dietPreferences && (
                <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
                  <p className="text-sm text-blue-800">
                    ✅ Your diet preferences have been saved! You can update them anytime by going through the selection process again.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Nearby Hospitals */}
        <div id="nearby-hospitals" className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">Find Nearby Hospitals</h2>
          <NearbyHospitals />
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

