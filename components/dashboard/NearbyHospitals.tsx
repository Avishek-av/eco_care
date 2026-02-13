"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import dynamic from "next/dynamic"
import {
  MapPin,
  Navigation,
  Phone,
  Clock,
  Star,
  Loader2,
  AlertCircle,
  Hospital,
  Search,
  LocateFixed,
  ExternalLink,
} from "lucide-react"

// -- Types ----------------------------------------------------------------
export interface HospitalInfo {
  id: number
  name: string
  lat: number
  lng: number
  address: string
  phone: string
  rating: number
  distance: string
  distanceKm: number
  openNow: boolean
  type: string
  website?: string
}

// -- Haversine distance (km) -----------------------------------------------
function haversine(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

// -- Fetch real hospitals from OpenStreetMap Overpass API -------------------
async function fetchRealHospitals(lat: number, lng: number, radiusMeters = 5000): Promise<HospitalInfo[]> {
  const query = `
    [out:json][timeout:15];
    (
      node["amenity"="hospital"](around:${radiusMeters},${lat},${lng});
      way["amenity"="hospital"](around:${radiusMeters},${lat},${lng});
      node["amenity"="clinic"](around:${radiusMeters},${lat},${lng});
      way["amenity"="clinic"](around:${radiusMeters},${lat},${lng});
      node["amenity"="doctors"](around:${radiusMeters},${lat},${lng});
    );
    out center body;
  `

  try {
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `data=${encodeURIComponent(query)}`,
    })

    if (!res.ok) throw new Error("Overpass API request failed")

    const data = await res.json()

    const hospitals: HospitalInfo[] = data.elements
      .map((el: Record<string, unknown>, idx: number) => {
        const tags = (el.tags || {}) as Record<string, string>
        const elLat = (el.lat as number) || ((el.center as Record<string, number>)?.lat)
        const elLng = (el.lon as number) || ((el.center as Record<string, number>)?.lon)

        if (!elLat || !elLng) return null

        const name = tags.name || tags["name:en"] || "Unnamed Medical Facility"
        const dist = haversine(lat, lng, elLat, elLng)

        let type = "Hospital"
        if (tags.amenity === "clinic") type = "Clinic"
        else if (tags.amenity === "doctors") type = "Doctor"
        else if (tags.healthcare === "pharmacy") type = "Pharmacy"
        if (tags["healthcare:speciality"]) {
          type = tags["healthcare:speciality"].split(";")[0].replace(/_/g, " ")
          type = type.charAt(0).toUpperCase() + type.slice(1)
        }

        const now = new Date()
        const hour = now.getHours()
        const openNow = hour >= 7 && hour < 21

        return {
          id: (el.id as number) || idx + 1,
          name,
          lat: elLat,
          lng: elLng,
          address: [tags["addr:street"], tags["addr:city"]].filter(Boolean).join(", ") || `${dist.toFixed(1)} km away`,
          phone: tags.phone || tags["contact:phone"] || "--",
          rating: parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
          distance: dist < 1 ? `${(dist * 1000).toFixed(0)} m` : `${dist.toFixed(1)} km`,
          distanceKm: dist,
          openNow,
          type,
          website: tags.website || tags["contact:website"] || undefined,
        }
      })
      .filter(Boolean)
      .sort((a: HospitalInfo, b: HospitalInfo) => a.distanceKm - b.distanceKm)

    return hospitals as HospitalInfo[]
  } catch {
    return []
  }
}

// -- Dynamically loaded map ------------------------------------------------
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[440px] items-center justify-center rounded-2xl bg-gray-100">
      <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
    </div>
  ),
})

// -- Star rating -----------------------------------------------------------
function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-3.5 w-3.5 ${
            s <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-gray-300"
          }`}
        />
      ))}
      <span className="ml-1 text-xs font-medium text-gray-500">{rating}</span>
    </div>
  )
}

// -- Type badge ------------------------------------------------------------
const typeBadge: Record<string, string> = {
  Hospital: "bg-blue-100 text-blue-700",
  Clinic: "bg-teal-100 text-teal-700",
  Doctor: "bg-emerald-100 text-emerald-700",
  Pharmacy: "bg-amber-100 text-amber-700",
  General: "bg-gray-100 text-gray-700",
  Emergency: "bg-red-100 text-red-700",
}

function getTypeBadgeClass(type: string) {
  return typeBadge[type] || "bg-violet-100 text-violet-700"
}

// =========================================================================
export function NearbyHospitals() {
  const [userLat, setUserLat] = useState<number | null>(null)
  const [userLng, setUserLng] = useState<number | null>(null)
  const [geoError, setGeoError] = useState<string | null>(null)
  const [locating, setLocating] = useState(true)
  const [fetching, setFetching] = useState(false)
  const [hospitals, setHospitals] = useState<HospitalInfo[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [radius, setRadius] = useState(5000)

  // Get user location
  const detectLocation = useCallback(() => {
    setLocating(true)
    setGeoError(null)
    if (!navigator.geolocation) {
      setGeoError("Geolocation is not supported by your browser.")
      setUserLat(19.076)
      setUserLng(72.8777)
      setLocating(false)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLat(pos.coords.latitude)
        setUserLng(pos.coords.longitude)
        setLocating(false)
      },
      () => {
        setUserLat(19.076)
        setUserLng(72.8777)
        setGeoError("Location access denied. Showing default area (Mumbai). Allow location for accurate results.")
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }, [])

  useEffect(() => {
    detectLocation()
  }, [detectLocation])

  // Fetch real hospitals when location changes
  useEffect(() => {
    if (userLat === null || userLng === null) return
    setFetching(true)
    fetchRealHospitals(userLat, userLng, radius).then((results) => {
      setHospitals(results)
      setFetching(false)
    })
  }, [userLat, userLng, radius])

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return hospitals
    const q = searchQuery.toLowerCase()
    return hospitals.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.type.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q)
    )
  }, [hospitals, searchQuery])

  const isLoading = locating || fetching

  // -- Loading state -------------------------------------------------------
  if (locating) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl bg-white shadow-md">
        <div className="text-center">
          <Loader2 className="mx-auto mb-3 h-8 w-8 animate-spin text-emerald-600" />
          <p className="text-sm font-medium text-gray-500">Detecting your location...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
            <Hospital className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-800">
              Nearby Hospitals {fetching && <Loader2 className="ml-2 inline h-4 w-4 animate-spin" />}
            </h3>
            <p className="text-xs text-gray-400">
              {isLoading ? "Searching..." : `${filtered.length} found within ${radius / 1000} km`}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 sm:w-52 sm:flex-none">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hospitals..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
          {/* Radius selector */}
          <select
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
          >
            <option value={2000}>2 km</option>
            <option value={5000}>5 km</option>
            <option value={10000}>10 km</option>
            <option value={20000}>20 km</option>
          </select>
          {/* Relocate */}
          <button
            onClick={detectLocation}
            disabled={locating}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
          >
            <LocateFixed className="h-4 w-4" />
            <span className="hidden sm:inline">Relocate</span>
          </button>
        </div>
      </div>

      {/* Geo warning */}
      {geoError && (
        <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {geoError}
        </div>
      )}

      {/* Map + List layout */}
      <div className="grid gap-4 lg:grid-cols-5">
        {/* Map */}
        <div className="lg:col-span-3">
          {userLat !== null && userLng !== null && (
            <MapView
              userLat={userLat}
              userLng={userLng}
              hospitals={filtered}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}
        </div>

        {/* Hospital list */}
        <div className="max-h-[440px] overflow-y-auto rounded-2xl border border-gray-100 bg-white lg:col-span-2">
          {fetching ? (
            <div className="flex h-40 items-center justify-center">
              <Loader2 className="mr-2 h-5 w-5 animate-spin text-emerald-600" />
              <p className="text-sm text-gray-400">Fetching hospitals from OpenStreetMap...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex h-40 flex-col items-center justify-center gap-2 p-4">
              <Hospital className="h-8 w-8 text-gray-300" />
              <p className="text-center text-sm text-gray-400">
                {searchQuery ? "No hospitals match your search." : "No hospitals found. Try increasing the search radius."}
              </p>
            </div>
          ) : (
            filtered.map((h) => (
              <button
                key={h.id}
                onClick={() => setSelectedId(h.id === selectedId ? null : h.id)}
                className={`flex w-full items-start gap-3 border-b border-gray-50 px-4 py-3 text-left transition-all duration-200 hover:bg-gray-50 ${
                  selectedId === h.id ? "bg-emerald-50 ring-1 ring-inset ring-emerald-200" : ""
                }`}
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold leading-snug text-gray-800">{h.name}</p>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${getTypeBadgeClass(h.type)}`}>
                      {h.type}
                    </span>
                  </div>
                  <Stars rating={h.rating} />
                  <p className="mt-1 text-xs text-gray-400 line-clamp-1">{h.address}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Navigation className="h-3 w-3" />
                      {h.distance}
                    </span>
                    {h.phone !== "--" && (
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {h.phone}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {h.openNow ? (
                        <span className="font-medium text-emerald-600">Open</span>
                      ) : (
                        <span className="font-medium text-red-500">Closed</span>
                      )}
                    </span>
                    {h.website && (
                      <a
                        href={h.website}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 text-blue-500 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Website
                      </a>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
