import React from "react"
import Link from "next/link"
import { Leaf } from "lucide-react"

interface AuthCardProps {
  title: string
  subtitle: string
  children: React.ReactNode
  footerText: string
  footerLinkText: string
  footerLinkHref: string
}

export function AuthCard({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLinkHref,
}: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <Leaf className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              Eco Care
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-100">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            <p className="mt-1.5 text-sm text-gray-500">{subtitle}</p>
          </div>

          {children}
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-sm text-gray-500">
          {footerText}{" "}
          <Link
            href={footerLinkHref}
            className="font-semibold text-emerald-600 transition-colors hover:text-emerald-700"
          >
            {footerLinkText}
          </Link>
        </p>
      </div>
    </div>
  )
}
