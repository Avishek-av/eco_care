import React from "react"
import Link from "next/link"
import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-gray-900">Eco Care</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Sustainable healthcare management platform. Combining patient care with
              environmental responsibility.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-900">
              Platform
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/login" className="text-sm text-gray-500 transition-colors hover:text-emerald-600">
                  Patient Dashboard
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-gray-500 transition-colors hover:text-emerald-600">
                  Doctor Portal
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-gray-500 transition-colors hover:text-emerald-600">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-900">
              Resources
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="text-sm text-gray-500 transition-colors hover:text-emerald-600">
                  Features
                </a>
              </li>
              <li>
                <a href="#impact" className="text-sm text-gray-500 transition-colors hover:text-emerald-600">
                  Impact Report
                </a>
              </li>
              <li>
                <a href="#cta" className="text-sm text-gray-500 transition-colors hover:text-emerald-600">
                  Get Started
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-900">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="text-sm text-gray-500">support@ecocare.com</li>
              <li className="text-sm text-gray-500">+91 98765 43210</li>
              <li className="text-sm text-gray-500">Nepal</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Eco Care. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-400 transition-colors hover:text-emerald-600">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-400 transition-colors hover:text-emerald-600">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
