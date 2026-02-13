"use client"

import { CalendarDays, Clock, User, X, CheckCircle2, Mail, Phone } from "lucide-react"

export interface Appointment {
  id: string
  doctor?: string
  doctorSpecialty?: string
  patient?: string
  patientEmail?: string
  patientPhone?: string
  date: string
  time: string
  status: "upcoming" | "completed" | "cancelled" | "pending"
  type?: string
  reason?: string
}

interface AppointmentCardProps {
  appointment: Appointment
  role: "patient" | "doctor"
  onCancel?: (id: string) => void
  onComplete?: (id: string) => void
}

const statusStyles = {
  upcoming: "bg-blue-100 text-blue-700",
  completed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
  pending: "bg-amber-100 text-amber-700",
}

export function AppointmentCard({ appointment, role, onCancel, onComplete }: AppointmentCardProps) {
  const name = role === "patient" ? appointment.doctor : appointment.patient
  const email = role === "patient" ? undefined : appointment.patientEmail
  const phone = role === "patient" ? undefined : appointment.patientPhone
  const specialty = role === "patient" ? appointment.doctorSpecialty : undefined

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-md transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4 flex-1">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
          <User className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-800">{name}</p>
          {specialty && (
            <p className="text-xs text-emerald-600 font-medium">{specialty}</p>
          )}
          {email && (
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
              <Mail className="h-3 w-3" />
              {email}
            </p>
          )}
          {phone && (
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {phone}
            </p>
          )}
          {appointment.type && (
            <p className="text-sm text-gray-500 mt-1">{appointment.type}</p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" />
              {appointment.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {appointment.time}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:flex-col sm:gap-1">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${statusStyles[appointment.status]}`}>
          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
        </span>

        {appointment.status !== "completed" && appointment.status !== "cancelled" && (
          <div className="flex gap-1">
            {role === "doctor" && onComplete && (
              <button
                onClick={() => onComplete(appointment.id)}
                className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50"
                aria-label="Mark as completed"
                title="Mark as completed"
              >
                <CheckCircle2 className="h-4 w-4" />
              </button>
            )}
            {onCancel && (
              <button
                onClick={() => onCancel(appointment.id)}
                className="rounded-lg p-1.5 text-red-500 hover:bg-red-50"
                aria-label="Cancel appointment"
                title="Cancel appointment"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
