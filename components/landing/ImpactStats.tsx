"use client"

import React, { useEffect, useState, useRef } from "react"

interface StatItem {
  label: string
  value: number
  suffix: string
  color: string
}

const stats: StatItem[] = [
  { label: "Tons of CO2 Reduced", value: 45, suffix: "+", color: "text-emerald-600" },
  { label: "Sustainable Appointments", value: 12500, suffix: "+", color: "text-teal-600" },
  { label: "Eco Score Average", value: 82, suffix: "/100", color: "text-blue-600" },
]

function AnimatedCounter({ target, suffix, color }: { target: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    const node = ref.current
    return () => {
      if (node) observer.unobserve(node)
    }
  }, [target])

  return (
    <div ref={ref} className={`text-4xl font-bold tabular-nums sm:text-5xl ${color}`}>
      {count.toLocaleString()}{suffix}
    </div>
  )
}

export function ImpactStats() {
  return (
    <section id="impact" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Environmental Impact
          </h2>
          <p className="mt-3 text-lg text-gray-500">
            Real numbers from real sustainable healthcare practices.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-md"
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} color={stat.color} />
              <p className="mt-3 text-sm font-medium text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
