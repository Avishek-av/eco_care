(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/eco-care-dashboard/components/dashboard/MapView.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MapView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/eco-care-dashboard/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/eco-care-dashboard/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/eco-care-dashboard/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function createUserIcon() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].divIcon({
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
        iconSize: [
            36,
            36
        ],
        iconAnchor: [
            18,
            18
        ],
        popupAnchor: [
            0,
            -20
        ]
    });
}
function createHospitalIcon(isSelected) {
    const bg = isSelected ? "#dc2626" : "#3b82f6";
    const size = isSelected ? 38 : 30;
    return __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].divIcon({
        className: "",
        html: `<div style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:50%;background:${bg};border:2.5px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.25);transition:all 0.3s ease;">
      <svg width="${size * 0.45}" height="${size * 0.45}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2v8"/>
        <path d="M8 6h8"/>
        <rect x="4" y="10" width="16" height="12" rx="2"/>
      </svg>
    </div>`,
        iconSize: [
            size,
            size
        ],
        iconAnchor: [
            size / 2,
            size / 2
        ],
        popupAnchor: [
            0,
            -(size / 2 + 4)
        ]
    });
}
function MapView({ userLat, userLng, hospitals, selectedId, onSelect }) {
    _s();
    const mapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const markersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Initialize map
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapView.useEffect": ()=>{
            if (!containerRef.current || mapRef.current) return;
            const map = __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map(containerRef.current, {
                center: [
                    userLat,
                    userLng
                ],
                zoom: 14,
                zoomControl: true,
                attributionControl: true
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);
            // User marker
            __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].marker([
                userLat,
                userLng
            ], {
                icon: createUserIcon()
            }).addTo(map).bindPopup(`<div style="text-align:center;font-family:system-ui;padding:4px;"><b style="color:#059669;font-size:13px;">Your Location</b></div>`);
            mapRef.current = map;
            return ({
                "MapView.useEffect": ()=>{
                    map.remove();
                    mapRef.current = null;
                }
            })["MapView.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["MapView.useEffect"], []);
    // Update center when user location changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapView.useEffect": ()=>{
            if (mapRef.current) {
                mapRef.current.setView([
                    userLat,
                    userLng
                ], 14, {
                    animate: true
                });
            }
        }
    }["MapView.useEffect"], [
        userLat,
        userLng
    ]);
    // Update hospital markers
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapView.useEffect": ()=>{
            const map = mapRef.current;
            if (!map) return;
            markersRef.current.forEach({
                "MapView.useEffect": (m)=>m.remove()
            }["MapView.useEffect"]);
            markersRef.current = [];
            hospitals.forEach({
                "MapView.useEffect": (h)=>{
                    const isSelected = h.id === selectedId;
                    const marker = __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].marker([
                        h.lat,
                        h.lng
                    ], {
                        icon: createHospitalIcon(isSelected)
                    }).addTo(map).bindPopup(`<div style="font-family:system-ui;min-width:180px;padding:2px;">
            <b style="font-size:13px;color:#1f2937;">${h.name}</b><br/>
            <span style="font-size:11px;color:#6b7280;">${h.type} &middot; ${h.distance}</span><br/>
            ${h.address ? `<span style="font-size:11px;color:#9ca3af;">${h.address}</span><br/>` : ""}
            <span style="font-size:11px;color:${h.openNow ? "#059669" : "#ef4444"};font-weight:600;">${h.openNow ? "Open Now" : "Closed"}</span><br/>
            <span style="font-size:11px;color:#6b7280;">Rating: ${h.rating}/5</span><br/>
            ${h.phone !== "--" ? `<span style="font-size:11px;color:#6b7280;">${h.phone}</span><br/>` : ""}
            ${h.website ? `<a href="${h.website}" target="_blank" rel="noreferrer" style="font-size:11px;color:#3b82f6;">Visit Website</a>` : ""}
          </div>`, {
                        closeButton: false,
                        maxWidth: 250
                    }).on("click", {
                        "MapView.useEffect.marker": ()=>{
                            onSelect(h.id);
                        }
                    }["MapView.useEffect.marker"]);
                    if (isSelected) {
                        marker.openPopup();
                        map.setView([
                            h.lat,
                            h.lng
                        ], 15, {
                            animate: true
                        });
                    }
                    markersRef.current.push(marker);
                }
            }["MapView.useEffect"]);
        }
    }["MapView.useEffect"], [
        hospitals,
        selectedId,
        onSelect
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$eco$2d$care$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "h-[440px] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-md",
        style: {
            zIndex: 0
        }
    }, void 0, false, {
        fileName: "[project]/eco-care-dashboard/components/dashboard/MapView.tsx",
        lineNumber: 158,
        columnNumber: 5
    }, this);
}
_s(MapView, "PBVSOL3TdW0fAD6vhm5DyQxtH5A=");
_c = MapView;
var _c;
__turbopack_context__.k.register(_c, "MapView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/eco-care-dashboard/components/dashboard/MapView.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/eco-care-dashboard/components/dashboard/MapView.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=eco-care-dashboard_components_dashboard_MapView_tsx_da40fb00._.js.map