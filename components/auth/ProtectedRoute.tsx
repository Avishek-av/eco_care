"use client"

import React from "react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth, type Role } from "@/context/AuthContext"
import { Leaf } from "lucide-react"

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles: Role[]
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
    if (!loading && user && !allowedRoles.includes(user.role)) {
      // Redirect to their correct dashboard
      switch (user.role) {
        case "patient":
          router.push("/patient")
          break
        case "doctor":
          router.push("/doctor")
          break
        case "admin":
          router.push("/admin")
          break
        default:
          router.push("/")
      }
    }
  }, [user, loading, allowedRoles, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-emerald-600 text-white">
            <Leaf className="h-7 w-7" />
          </div>
          <p className="text-sm font-medium text-gray-500">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}
