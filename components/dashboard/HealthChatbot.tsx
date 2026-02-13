"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { useAuth } from "@/context/AuthContext"
import {
  MessageCircle,
  Send,
  X,
  Bot,
  User,
  Sparkles,
  Trash2,
  Minimize2,
  Maximize2,
} from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

// Knowledge bases moved to backend - this component now calls the API
// Keeping suggestions for UI only
const PATIENT_SUGGESTIONS = [
  "I have a headache",
  "How to manage stress?",
  "Book an appointment",
  "Diet recommendations",
  "Find nearby hospitals",
  "Buy medicines",
]

const DOCTOR_SUGGESTIONS = [
  "Manage my schedule",
  "Treatment guidelines",
  "Prescribe medicines",
  "Patient management",
  "Clinical protocols",
  "Drug interactions",
]

// =========================================================================
export function HealthChatbot() {
  const { user } = useAuth()
  const role = user?.role || "patient"
  const [isOpen, setIsOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Listen for sidebar "AI Assistant" click
  useEffect(() => {
    const handler = () => setIsOpen(true)
    window.addEventListener("open-chatbot", handler)
    return () => window.removeEventListener("open-chatbot", handler)
  }, [])

  // Lock body scroll when chatbot is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus()
  }, [isOpen])

  // Welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const name = user?.name?.split(" ")[0] || "there"
      const welcomeMsg =
        role === "doctor"
          ? `Hello Dr. ${user?.name?.split(" ").pop() || ""}! I'm your clinical assistant. I can help with patient management, scheduling, treatment guidelines, and prescriptions.`
          : `Hello ${name}! I'm the Eco Care Health Assistant. I can help with health questions, symptoms, appointments, medicines, sustainability tips, and finding nearby hospitals.`

      setMessages([
        { id: "welcome", role: "assistant", content: welcomeMsg, timestamp: new Date() },
      ])
    }
  }, [isOpen, messages.length, role, user?.name])

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim()) return
      setMessages((prev) => [
        ...prev,
        { id: `user-${Date.now()}`, role: "user", content: text.trim(), timestamp: new Date() },
      ])
      setInput("")
      setIsTyping(true)

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: text.trim(),
            role: role,
          }),
        })

        if (!res.ok) throw new Error("Failed to get response")

        const data = await res.json()

        setMessages((prev) => [
          ...prev,
          { id: `bot-${Date.now()}`, role: "assistant", content: data.response, timestamp: new Date() },
        ])
      } catch (error) {
        console.error("Chat error:", error)
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: "assistant",
            content: "I'm having trouble connecting right now. Please try again in a moment.",
            timestamp: new Date()
          },
        ])
      } finally {
        setIsTyping(false)
      }
    },
    [role]
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const clearChat = () => setMessages([])
  const suggestions = role === "doctor" ? DOCTOR_SUGGESTIONS : PATIENT_SUGGESTIONS

  // Floating button when closed
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-all duration-300 hover:bg-emerald-700 hover:shadow-xl hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        aria-label="Open health chatbot"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
          1
        </span>
      </button>
    )
  }

  return (
    <>
      {/* Fullscreen backdrop on mobile */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm sm:hidden"
        onClick={() => setIsOpen(false)}
      />

      {/* Chat panel -- fullscreen on mobile, floating on desktop */}
      <div
        className={`fixed z-50 flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 ${isExpanded
          ? "bottom-4 right-4 h-[600px] w-[600px] max-h-[85vh] max-w-[calc(100vw-2rem)]"
          : "sm:bottom-6 sm:right-6 sm:h-[500px] sm:w-[380px]"
          } ${
          /* Mobile fullscreen */
          isExpanded
            ? ""
            : "inset-0 rounded-none border-0 sm:inset-auto sm:rounded-2xl sm:border"
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 sm:py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Eco Care Health Assistant</h3>
              <p className="text-[11px] text-emerald-100">
                {role === "doctor" ? "Clinical Support" : "Health Guidance"} -- Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={clearChat}
              className="rounded-lg p-1.5 text-emerald-100 transition-colors hover:bg-emerald-500 hover:text-white"
              aria-label="Clear chat"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="hidden rounded-lg p-1.5 text-emerald-100 transition-colors hover:bg-emerald-500 hover:text-white sm:block"
              aria-label="Toggle size"
            >
              {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-emerald-100 transition-colors hover:bg-emerald-500 hover:text-white"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-3 sm:px-4">
          <div className="space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2 sm:gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${msg.role === "assistant" ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
                    }`}
                >
                  {msg.role === "assistant" ? <Sparkles className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2.5 text-sm leading-relaxed sm:max-w-[80%] sm:px-3.5 ${msg.role === "assistant" ? "bg-gray-100 text-gray-700" : "bg-emerald-600 text-white"
                    }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="rounded-2xl bg-gray-100 px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          {messages.length <= 1 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-gray-400">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-gray-100 px-3 py-2.5 pb-[env(safe-area-inset-bottom,0.625rem)]"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={role === "doctor" ? "Ask about patients, protocols..." : "Ask about health, symptoms..."}
              className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition-all hover:bg-emerald-700 disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 text-center text-[10px] text-gray-300">
            For informational guidance only. Always consult a healthcare professional.
          </p>
        </form>
      </div>
    </>
  )
}

