import React from "react"
import Link from "next/link"
import { ArrowRight, Leaf, HeartPulse } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 pt-20">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-32 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-teal-100/30 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-20 text-center lg:py-32">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">
          <Leaf className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-medium text-emerald-700">
            Sustainable Healthcare Platform
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-balance text-5xl font-bold leading-tight tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
          Healthcare That Cares for{" "}
          <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
            You & the Planet
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-gray-600 sm:text-xl">
          Eco Care combines smart appointment management with sustainability tracking.
          Monitor your carbon footprint, book eco-friendly consultations, and contribute
          to a greener healthcare ecosystem.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="group flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-200"
          >
            Get Started Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-2xl border-2 border-gray-200 bg-white px-8 py-4 text-base font-semibold text-gray-700 transition-all hover:border-emerald-200 hover:bg-emerald-50"
          >
            <HeartPulse className="h-5 w-5 text-emerald-600" />
            Login to Dashboard
          </Link>
        </div>

        {/* Trust stats mini row */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 border-t border-gray-200/60 pt-8">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">10,000+</p>
            <p className="text-sm text-gray-500">Patients Served</p>
          </div>
          <div className="hidden h-8 w-px bg-gray-200 sm:block" />
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">500+</p>
            <p className="text-sm text-gray-500">Doctors Onboard</p>
          </div>
          <div className="hidden h-8 w-px bg-gray-200 sm:block" />
          <div className="text-center">
            <p className="text-2xl font-bold text-emerald-600">45 Tons</p>
            <p className="text-sm text-gray-500">Carbon Offset</p>
          </div>
        </div>
      </div>
    </section>
  )
}
