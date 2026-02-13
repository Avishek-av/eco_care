"use client"

import React, { useState, useMemo, useCallback } from "react"
import Link from "next/link"
import {
  Leaf,
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  Star,
  Filter,
  Package,
  Shield,
  Truck,
  ChevronDown,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react"

// -- Types ----------------------------------------------------------------
interface Medicine {
  _id: string
  name: string
  generic: string
  category: string
  price: number
  mrp: number
  image: string
  rating: number
  reviews: number
  inStock: boolean
  prescription: boolean
  description: string
  ecoFriendly: boolean
}

interface CartItem {
  medicine: Medicine
  quantity: number
}

// -- Medicine Catalog -------------------------------------------------------
// MEDICINES constant removed in favor of API fetch

const CATEGORIES = ["All", "Pain Relief", "Antibiotics", "Allergy", "Digestive", "Diabetes", "Heart & BP", "Vitamins"]

const categoryColors: Record<string, string> = {
  "Pain Relief": "bg-red-100 text-red-700",
  Antibiotics: "bg-blue-100 text-blue-700",
  Allergy: "bg-violet-100 text-violet-700",
  Digestive: "bg-amber-100 text-amber-700",
  Diabetes: "bg-teal-100 text-teal-700",
  "Heart & BP": "bg-rose-100 text-rose-700",
  Vitamins: "bg-emerald-100 text-emerald-700",
}

const letterColors: Record<string, string> = {
  "Pain Relief": "bg-red-500",
  Antibiotics: "bg-blue-500",
  Allergy: "bg-violet-500",
  Digestive: "bg-amber-500",
  Diabetes: "bg-teal-500",
  "Heart & BP": "bg-rose-500",
  Vitamins: "bg-emerald-500",
}

import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"

// =========================================================================
export default function MedicineStorePage() {
  const { token, user } = useAuth()
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutDone, setIsCheckoutDone] = useState(false)
  const [sortBy, setSortBy] = useState<"price" | "rating" | "name">("rating")

  // Fetch medicines from backend
  const fetchMedicines = useCallback(async () => {
    try {
      setLoading(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
      const res = await fetch(`${apiUrl}/products`)

      if (!res.ok) {
        const errorText = await res.text()
        console.error(`Products API error (${res.status}):`, errorText)
        toast.error("Failed to load medicines")
        return
      }

      const data = await res.json()

      // Map backend data to frontend interface if needed, or use as is
      // Ensure backend returns data matching interface or map it here
      const mappedData = (data.data || data).map((item: any) => ({
        ...item,
        id: item._id, // Map _id to id if component uses id
        _id: item._id,
        mrp: item.price * 1.2, // Mock MRP for display
        reviews: item.numReviews,
        inStock: item.stock > 0,
        prescription: item.prescriptionRequired || false,
        ecoFriendly: true, // Default
        generic: item.category // Fallback
      }))
      setMedicines(mappedData)
    } catch (error) {
      console.error("Error fetching medicines:", error)
      toast.error("Failed to load medicines")
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    fetchMedicines()
  }, [fetchMedicines])

  const filtered = useMemo(() => {
    let result = medicines
    if (activeCategory !== "All") {
      result = result.filter((m) => m.category === activeCategory)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.generic.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
      )
    }
    if (sortBy === "price") result = [...result].sort((a, b) => a.price - b.price)
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating)
    else result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    return result
  }, [searchQuery, activeCategory, sortBy])

  const addToCart = useCallback((medicine: Medicine) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.medicine._id === medicine._id)
      if (existing) {
        return prev.map((c) =>
          c.medicine._id === medicine._id ? { ...c, quantity: c.quantity + 1 } : c
        )
      }
      return [...prev, { medicine, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((c) => c.medicine._id !== id))
  }, [])

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.medicine._id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c
        )
        .filter((c) => c.quantity > 0)
    )
  }, [])

  const cartTotal = useMemo(
    () => cart.reduce((sum, c) => sum + c.medicine.price * c.quantity, 0),
    [cart]
  )
  const cartCount = useMemo(
    () => cart.reduce((sum, c) => sum + c.quantity, 0),
    [cart]
  )
  const cartSavings = useMemo(
    () => cart.reduce((sum, c) => sum + (c.medicine.mrp - c.medicine.price) * c.quantity, 0),
    [cart]
  )

  const handleCheckout = async () => {
    if (!token) {
      toast.error("Please login to place an order")
      return
    }

    try {
      const orderItems = cart.map((item) => ({
        name: item.medicine.name,
        qty: item.quantity,
        image: item.medicine.image,
        price: item.medicine.price,
        product: item.medicine._id,
      }))

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderItems,
          itemsPrice: cartTotal,
          shippingPrice: 0,
          totalPrice: cartTotal,
          shippingAddress: {
            address: "123 Main St",
            city: "Kathmandu",
            postalCode: "44600",
            country: "Nepal",
          },
          paymentMethod: "Cash",
        }),
      })

      if (!res.ok) throw new Error("Failed to place order")

      setIsCheckoutDone(true)
      setCart([])
      toast.success("Order placed successfully!")
      setTimeout(() => {
        setIsCheckoutDone(false)
        setIsCartOpen(false)
      }, 3000)
    } catch (error) {
      console.error("Checkout error:", error)
      toast.error("Failed to place order")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/patient" className="flex items-center gap-1.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden text-sm sm:inline">Dashboard</span>
            </Link>
            <div className="hidden h-6 w-px bg-gray-200 sm:block" />
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Leaf className="h-4 w-4" />
              </div>
              <div>
                <h1 className="text-base font-bold text-gray-900 sm:text-lg">Eco Care Store</h1>
                <p className="hidden text-xs text-gray-400 sm:block">Medicines at your doorstep</p>
              </div>
            </div>
          </div>

          {/* Cart button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Trust badges */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          {[
            { icon: Shield, label: "100% Genuine", desc: "Certified medicines", color: "text-emerald-600 bg-emerald-50" },
            { icon: Truck, label: "Fast Delivery", desc: "Within 24 hours", color: "text-blue-600 bg-blue-50" },
            { icon: Package, label: "Easy Returns", desc: "7-day return policy", color: "text-amber-600 bg-amber-50" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-sm sm:p-4">
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${badge.color}`}>
                <badge.icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-800 sm:text-sm">{badge.label}</p>
                <p className="hidden text-xs text-gray-400 sm:block">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Search + Filters */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search medicines by name, generic, or category..."
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "price" | "rating" | "name")}
                className="appearance-none rounded-xl border border-gray-200 bg-white px-3 py-2.5 pr-8 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="rating">Top Rated</option>
                <option value="price">Price: Low to High</option>
                <option value="name">Name: A-Z</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${activeCategory === cat
                ? "bg-emerald-600 text-white shadow-md"
                : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((med) => {
            const inCart = cart.find((c) => c.medicine._id === med._id)
            const discount = Math.round(((med.mrp - med.price) / med.mrp) * 100)
            return (
              <div
                key={med._id}
                className={`group relative flex flex-col rounded-2xl bg-white p-4 shadow-md transition-all duration-200 hover:shadow-lg ${!med.inStock ? "opacity-60" : ""}`}
              >
                {/* Eco badge */}
                {med.ecoFriendly && (
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <Leaf className="h-3 w-3" /> Eco
                  </span>
                )}

                {/* Medicine icon */}
                <div className={`mb-3 flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold text-white ${letterColors[med.category] || "bg-gray-500"} overflow-hidden`}>
                  {med.image.startsWith("http") ? <img src={med.image} alt={med.name} className="h-full w-full object-cover" /> : med.image}
                </div>

                {/* Info */}
                <div className="mb-3 flex-1">
                  <p className="text-sm font-semibold text-gray-800 leading-snug">{med.name}</p>
                  <p className="mt-0.5 text-xs text-gray-400">{med.generic}</p>
                  <span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${categoryColors[med.category] || "bg-gray-100 text-gray-600"}`}>
                    {med.category}
                  </span>
                  <p className="mt-2 text-xs text-gray-500 line-clamp-2">{med.description}</p>

                  {/* Rating */}
                  <div className="mt-2 flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-medium text-gray-600">{med.rating}</span>
                    <span className="text-xs text-gray-400">({med.reviews.toLocaleString()})</span>
                  </div>

                  {/* Prescription badge */}
                  {med.prescription && (
                    <p className="mt-1.5 text-[10px] font-semibold text-red-500 uppercase">Prescription required</p>
                  )}
                </div>

                {/* Price + Action */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-bold text-gray-900">Rs.{med.price}</span>
                      <span className="text-xs text-gray-400 line-through">Rs.{med.mrp}</span>
                    </div>
                    {discount > 0 && (
                      <span className="text-xs font-semibold text-emerald-600">{discount}% off</span>
                    )}
                  </div>

                  {!med.inStock ? (
                    <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-400">
                      Out of Stock
                    </span>
                  ) : inCart ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQuantity(med._id, -1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold text-gray-800">{inCart.quantity}</span>
                      <button
                        onClick={() => updateQuantity(med._id, 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 transition-colors hover:bg-emerald-200"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(med)}
                      className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-700 active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <Package className="mb-3 h-12 w-12 text-gray-300" />
            <p className="text-lg font-medium text-gray-400">No medicines found</p>
            <p className="text-sm text-gray-300">Try changing your search or filters</p>
          </div>
        )}
      </main>

      {/* Cart Drawer */}
      {isCartOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl">
            {/* Cart header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Shopping Cart</h2>
                <p className="text-xs text-gray-400">{cartCount} items</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Checkout success */}
            {isCheckoutDone ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Order Placed!</h3>
                <p className="text-center text-sm text-gray-500">
                  Your medicines will be delivered within 24 hours. Thank you for choosing Eco Care!
                </p>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6">
                <ShoppingCart className="h-16 w-16 text-gray-200" />
                <p className="text-lg font-medium text-gray-400">Your cart is empty</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  Browse Medicines
                </button>
              </div>
            ) : (
              <>
                {/* Cart items */}
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.medicine._id} className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white ${letterColors[item.medicine.category] || "bg-gray-500"} overflow-hidden`}>
                          {item.medicine.image.startsWith("http") ? <img src={item.medicine.image} alt={item.medicine.name} className="h-full w-full object-cover" /> : item.medicine.image}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-gray-800 truncate">{item.medicine.name}</p>
                          <p className="text-xs text-gray-400">Rs.{item.medicine.price} each</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => updateQuantity(item.medicine._id, -1)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm hover:bg-gray-100">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.medicine._id, 1)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm hover:bg-gray-100">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button onClick={() => removeFromCart(item.medicine._id)} className="ml-1 p-1 text-gray-300 transition-colors hover:text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cart footer */}
                <div className="border-t border-gray-100 p-5">
                  <div className="mb-3 space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="font-medium text-gray-700">Rs.{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Delivery</span>
                      <span className="font-medium text-emerald-600">Free</span>
                    </div>
                    {cartSavings > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">You save</span>
                        <span className="font-medium text-emerald-600">Rs.{cartSavings}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-100 pt-2">
                      <div className="flex justify-between">
                        <span className="font-semibold text-gray-800">Total</span>
                        <span className="text-lg font-bold text-gray-900">Rs.{cartTotal}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98]"
                  >
                    Place Order (Cash on Delivery) - Rs.{cartTotal}
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  )
}

