import React from "react"
import Link from "next/link"
import { CalendarCheck, Recycle, Activity, BarChart3 } from "lucide-react"
import { Navbar } from "@/components/landing/Navbar"
import { HeroSection } from "@/components/landing/HeroSection"
import { FeatureCard } from "@/components/landing/FeatureCard"
import { ImpactStats } from "@/components/landing/ImpactStats"
import { Footer } from "@/components/landing/Footer"

const features = [
  {
    title: "Smart Appointments",
    description:
      "Book, manage, and track your healthcare appointments with intelligent scheduling that minimizes travel and wait times.",
    icon: CalendarCheck,
    color: "emerald" as const,
  },
  {
    title: "Sustainability Tracking",
    description:
      "Monitor your environmental impact with detailed sustainability scores, energy usage tracking, and waste reduction insights.",
    icon: Recycle,
    color: "teal" as const,
  },
  {
    title: "Carbon Monitoring",
    description:
      "Track your carbon footprint per appointment with real-time calculations covering travel, energy, water, and waste metrics.",
    icon: Activity,
    color: "blue" as const,
  },
  {
    title: "Analytics Dashboard",
    description:
      "Comprehensive charts and reports for patients, doctors, and admins to visualize health and sustainability metrics.",
    icon: BarChart3,
    color: "amber" as const,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* Features */}
      <section id="features" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything You Need for Sustainable Healthcare
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-500">
              A comprehensive platform that puts both patient care and environmental
              responsibility at the center.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                color={feature.color}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <ImpactStats />

      {/* CTA Section */}
      <section id="cta" className="bg-emerald-700 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Start Building Sustainable Healthcare Today
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-emerald-100">
            Join thousands of healthcare professionals and patients who are making a
            difference. Track your impact, manage appointments, and contribute to a
            greener future.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="rounded-2xl bg-white px-8 py-4 text-base font-semibold text-emerald-700 shadow-lg transition-all hover:bg-emerald-50 hover:shadow-xl"
            >
              Create Free Account
            </Link>
            <Link
              href="/login"
              className="rounded-2xl border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/20"
            >
              Login to Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
