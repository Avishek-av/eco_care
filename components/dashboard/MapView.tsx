"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

interface HospitalInfo {
  id: number
  name: string
  lat: number
  lng: number
  type: string
  rating: number
  distance: string
  phone: string
  openNow: boolean
  address?: string
  website?: string
}

interface MapViewProps {
  userLat: number
  userLng: number
  hospitals: HospitalInfo[]
  selectedId: number | null
  onSelect: (id: number | null) => void
}

function createUserIcon() {
  return L.divIcon({
    className: "",
    html: `<div style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:#059669;border:3px solid white;box-shadow:0 2px 10px rgba(0,0,0,0.3);animation:pulse 2s infinite;">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="5"/>
        <path d="M20 21a8 8 0 0 0-16 0"/>
      </svg>
    </div>
    <style>
      @keyframes pulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(5,150,105,0.4); }
        50% { box-shadow: 0 0 0 12px rgba(5,150,105,0); }
      }
    </style>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  })
}

function createHospitalIcon(isSelected: boolean) {
  const bg = isSelected ? "#dc2626" : "#3b82f6"
  const size = isSelected ? 38 : 30
  return L.divIcon({
    className: "",
    html: `<div style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:50%;background:${bg};border:2.5px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.25);transition:all 0.3s ease;">
      <svg width="${size * 0.45}" height="${size * 0.45}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2v8"/>
        <path d="M8 6h8"/>
        <rect x="4" y="10" width="16" height="12" rx="2"/>
      </svg>
    </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
  })
}

export default function MapView({
  userLat,
  userLng,
  hospitals,
  selectedId,
  onSelect,
}: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<L.Marker[]>([])

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [userLat, userLng],
      zoom: 14,
      zoomControl: true,
      attributionControl: true,
    })

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    // User marker
    L.marker([userLat, userLng], { icon: createUserIcon() })
      .addTo(map)
      .bindPopup(
        `<div style="text-align:center;font-family:system-ui;padding:4px;"><b style="color:#059669;font-size:13px;">Your Location</b></div>`
      )

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update center when user location changes
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setView([userLat, userLng], 14, { animate: true })
    }
  }, [userLat, userLng])

  // Update hospital markers
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []

    hospitals.forEach((h) => {
      const isSelected = h.id === selectedId
      const marker = L.marker([h.lat, h.lng], {
        icon: createHospitalIcon(isSelected),
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:system-ui;min-width:180px;padding:2px;">
            <b style="font-size:13px;color:#1f2937;">${h.name}</b><br/>
            <span style="font-size:11px;color:#6b7280;">${h.type} &middot; ${h.distance}</span><br/>
            ${h.address ? `<span style="font-size:11px;color:#9ca3af;">${h.address}</span><br/>` : ""}
            <span style="font-size:11px;color:${h.openNow ? "#059669" : "#ef4444"};font-weight:600;">${h.openNow ? "Open Now" : "Closed"}</span><br/>
            <span style="font-size:11px;color:#6b7280;">Rating: ${h.rating}/5</span><br/>
            ${h.phone !== "--" ? `<span style="font-size:11px;color:#6b7280;">${h.phone}</span><br/>` : ""}
            ${h.website ? `<a href="${h.website}" target="_blank" rel="noreferrer" style="font-size:11px;color:#3b82f6;">Visit Website</a>` : ""}
          </div>`,
          { closeButton: false, maxWidth: 250 }
        )
        .on("click", () => {
          onSelect(h.id)
        })

      if (isSelected) {
        marker.openPopup()
        map.setView([h.lat, h.lng], 15, { animate: true })
      }

      markersRef.current.push(marker)
    })
  }, [hospitals, selectedId, onSelect])

  return (
    <div
      ref={containerRef}
      className="h-[440px] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-md"
      style={{ zIndex: 0 }}
    />
  )
}
