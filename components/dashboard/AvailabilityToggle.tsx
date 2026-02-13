"use client"

import { useState } from "react"
import { Power, PowerOff, Loader2 } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"

export function AvailabilityToggle() {
    const { user, token, logout } = useAuth()
    const [isAvailable, setIsAvailable] = useState(user?.isAvailable ?? true)
    const [loading, setLoading] = useState(false)

    const toggleAvailability = async () => {
        try {
            setLoading(true)
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/auth/availability`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ isAvailable: !isAvailable })
            })

            if (!res.ok) {
                if (res.status === 401) {
                    logout()
                    return
                }
                const errorText = await res.text()
                console.error(`Availability API error (${res.status}):`, errorText)
                toast.error("Failed to update availability")
                return
            }

            const data = await res.json()
            if (data.success) {
                setIsAvailable(data.data.isAvailable)
                toast.success(`You are now ${data.data.isAvailable ? "Available" : "Unavailable"}`)
            } else {
                toast.error(data.message || "Failed to update availability")
            }
        } catch (error) {
            toast.error("Error updating availability")
        } finally {
            setLoading(false)
        }
    }

    if (user?.role !== "doctor") return null

    return (
        <button
            onClick={toggleAvailability}
            disabled={loading}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all active:scale-95 ${isAvailable
                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                : "bg-red-100 text-red-700 hover:bg-red-200"
                }`}
        >
            {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
            ) : isAvailable ? (
                <Power className="h-4 w-4" />
            ) : (
                <PowerOff className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">
                {isAvailable ? "Online" : "Away"}
            </span>
        </button>
    )
}

