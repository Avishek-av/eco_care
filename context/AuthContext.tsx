"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"

export type Role = "patient" | "doctor" | "admin"

export interface User {
  _id: string
  name: string
  email: string
  role: Role
  specialization?: string
  isAvailable?: boolean
}

interface AuthContextType {
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, role: Role) => Promise<void>
  googleSignInRequest: (email: string) => Promise<void>
  googleSignInVerify: (email: string, code: string) => Promise<void>
  logout: () => void
  clearError: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Set NEXT_PUBLIC_API_URL env var to switch to real backend
// e.g. NEXT_PUBLIC_API_URL=http://localhost:5001/api
const API_BASE = process.env.NEXT_PUBLIC_API_URL || ""
const USE_MOCK = !API_BASE

// ── Mock users for demo (no backend needed) ──────────────────────────
const MOCK_USERS: (User & { password: string })[] = [
  {
    _id: "mock-admin-1",
    name: "Admin User",
    email: "admin@ecocare.com",
    password: "admin123",
    role: "admin",
  },
  {
    _id: "mock-doctor-1",
    name: "Dr. Priya Sharma",
    email: "priya@ecocare.com",
    password: "doctor123",
    role: "doctor",
    specialization: "General Medicine",
  },
  {
    _id: "mock-patient-1",
    name: "Ravi Kumar",
    email: "ravi@ecocare.com",
    password: "patient123",
    role: "patient",
  },
]

// Simple storage for newly registered mock users (session only)
let registeredMockUsers: (User & { password: string })[] = []

function getAllMockUsers() {
  return [...MOCK_USERS, ...registeredMockUsers]
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  // Load user from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("eco_care_token")
    const storedUser = localStorage.getItem("eco_care_user")
    if (storedToken && storedUser) {
      try {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem("eco_care_token")
        localStorage.removeItem("eco_care_user")
      }
    }
    setLoading(false)
  }, [])

  const redirectByRole = useCallback(
    (role: Role) => {
      switch (role) {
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
    },
    [router]
  )

  // Helper to save auth state
  const saveAuth = useCallback(
    (userData: User, tokenStr: string) => {
      setToken(tokenStr)
      setUser(userData)
      localStorage.setItem("eco_care_token", tokenStr)
      localStorage.setItem("eco_care_user", JSON.stringify(userData))
      redirectByRole(userData.role)
    },
    [redirectByRole]
  )

  // ── Mock login ──────────────────────────────────────────────
  const mockLogin = async (email: string, password: string) => {
    const found = getAllMockUsers().find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      throw new Error("Invalid email or password")
    }
    const { password: _, ...userData } = found
    return { user: userData as User, token: `mock-jwt-${found._id}-${Date.now()}` }
  }

  // ── Mock register ───────────────────────────────────────────
  const mockRegister = async (name: string, email: string, password: string, role: Role) => {
    const exists = getAllMockUsers().find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    )
    if (exists) {
      throw new Error("User with this email already exists")
    }
    const newUser: User & { password: string } = {
      _id: `mock-${role}-${Date.now()}`,
      name,
      email,
      password,
      role,
    }
    registeredMockUsers.push(newUser)
    const { password: _, ...userData } = newUser
    return { user: userData as User, token: `mock-jwt-${newUser._id}-${Date.now()}` }
  }

  // ── Login (mock or real backend) ────────────────────────────
  const login = async (email: string, password: string) => {
    setLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        const data = await mockLogin(email, password)
        saveAuth(data.user, data.token)
      } else {
        const res = await fetch(`${API_BASE}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        })
        const result = await res.json()
        if (!res.ok) {
          throw new Error(result.message || "Login failed")
        }
        // Backend returns { success: true, data: { _id, name, email, role, token } }
        const { token: authToken, ...userData } = result.data
        saveAuth(userData as User, authToken)
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed"
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  // ── Register (mock or real backend) ─────────────────────────
  const register = async (name: string, email: string, password: string, role: Role) => {
    setLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        const data = await mockRegister(name, email, password, role)
        saveAuth(data.user, data.token)
      } else {
        const res = await fetch(`${API_BASE}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, role }),
        })
        const result = await res.json()
        if (!res.ok) {
          throw new Error(result.message || "Registration failed")
        }
        // Backend returns { success: true, data: { _id, name, email, role, token } }
        const { token: authToken, ...userData } = result.data
        saveAuth(userData as User, authToken)
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Registration failed"
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  // ── Google Sign-In: Request verification code ──────────────
  const googleSignInRequest = async (email: string) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}/auth/google/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || "Failed to send verification code")
      }
      // Success - code sent to email
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to send verification code"
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // ── Google Sign-In: Verify code and login ──────────────────
  const googleSignInVerify = async (email: string, code: string) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}/auth/google/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      })
      const result = await res.json()
      if (!res.ok) {
        throw new Error(result.message || "Verification failed")
      }
      // Backend returns { success: true, data: { _id, name, email, role, token } }
      const { token: authToken, ...userData } = result.data
      saveAuth(userData as User, authToken)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Verification failed"
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("eco_care_token")
    localStorage.removeItem("eco_care_user")
    router.push("/login")
  }

  const clearError = () => setError(null)

  return (
    <AuthContext.Provider
      value={{ user, token, loading, error, login, register, googleSignInRequest, googleSignInVerify, logout, clearError }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

