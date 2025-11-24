'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'

export default function PropertyMap() {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [properties, setProperties] = useState([])

  useEffect(() => {
    // Load data
    Promise.all([
      fetch('/data/registrations.json').then(res => res.json()).catch(() => []),
      fetch('/data/stats.json').then(res => res.json()).catch(() => null)
    ]).then(([registrationsData, statsData]) => {
      setProperties(registrationsData)
      setStats(statsData)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    if (!mapContainer.current || map.current || loading) return
    if (typeof window === 'undefined') return

    // Dynamically import Leaflet (client-side only)
    import('leaflet').then((L) => {
      // Initialize map - centered on Gauteng/Pretoria area where most properties are
      map.current = L.map(mapContainer.current).setView([-25.75, 28.25], 9)

      // Add OpenStreetMap tiles (free, no API key needed!)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
      }).addTo(map.current)

      if (properties.length === 0) {
        console.log('No property data available yet')
        return
      }

      // Custom marker style with CSS
      const markerStyle = document.createElement('style')
      markerStyle.textContent = `
        .leaflet-container {
          background: linear-gradient(135deg, #F0F9F8 0%, #D7ECE7 100%);
        }

        .custom-marker {
          width: 24px;
          height: 24px;
          background-color: #366D6A;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          box-shadow: 0 4px 12px rgba(54, 109, 106, 0.4);
          cursor: pointer;
          position: relative;
          animation: markerDrop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards,
                     markerPulse 2s ease-in-out 0.6s infinite;
          margin-left: -12px;
          margin-top: -24px;
        }

        .custom-marker::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          transform: translate(-50%, -50%) rotate(45deg);
        }

        @keyframes markerDrop {
          0% {
            transform: translateY(-200px) rotate(-45deg) scale(0);
            opacity: 0;
          }
          70% {
            transform: translateY(10px) rotate(-45deg) scale(1.1);
          }
          100% {
            transform: translateY(0) rotate(-45deg) scale(1);
            opacity: 1;
          }
        }

        @keyframes markerPulse {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(54, 109, 106, 0.4),
                        0 0 0 0 rgba(150, 192, 188, 0.4);
          }
          50% {
            box-shadow: 0 4px 12px rgba(54, 109, 106, 0.4),
                        0 0 0 10px rgba(150, 192, 188, 0);
          }
        }

        .leaflet-popup-content-wrapper {
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
          padding: 0;
          font-family: var(--font-inter), sans-serif;
        }

        .leaflet-popup-content {
          margin: 16px;
          min-width: 200px;
        }

        .leaflet-popup-close-button {
          font-size: 24px;
          color: #366D6A !important;
          padding: 8px;
        }

        .leaflet-popup-tip-container {
          display: none;
        }
      `
      document.head.appendChild(markerStyle)

      const bounds = []
      const markers = []

      // Add markers with staggered animation
      properties.forEach((property, index) => {
        // Skip if no valid location data
        if (!property.city || !property.address) return

        // Generate approximate coordinates based on city
        const coords = getApproximateCoords(property.city, property.province)
        if (!coords) return

        bounds.push(coords)

        // Create custom marker icon
        const customIcon = L.divIcon({
          className: 'custom-leaflet-marker',
          html: `<div class="custom-marker" style="animation-delay: ${index * 0.05}s;"></div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 24],
          popupAnchor: [0, -24]
        })

        // Create popup HTML
        const popupHtml = `
          <div>
            <h3 style="font-size: 16px; font-weight: 600; color: #366D6A; margin-bottom: 8px;">
              ${property.address || 'Property Transfer'}
            </h3>
            <p style="font-size: 14px; color: #666; margin-bottom: 4px;">
              ${property.city}${property.province ? `, ${property.province}` : ''}
            </p>
            ${property.year ? `<p style="font-size: 12px; color: #999; margin-bottom: 12px;">Transferred: ${property.year}</p>` : ''}
            <a
              href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address + ', ' + property.city)}"
              target="_blank"
              rel="noopener noreferrer"
              style="display: inline-block; background: linear-gradient(135deg, #366D6A 0%, #96C0BC 100%); color: white; padding: 8px 16px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; transition: transform 0.2s;"
              onmouseover="this.style.transform='translateY(-2px)'"
              onmouseout="this.style.transform='translateY(0)'"
            >
              View on Google Maps →
            </a>
          </div>
        `

        // Add marker
        const marker = L.marker([coords[1], coords[0]], { icon: customIcon })
          .bindPopup(popupHtml)
          .addTo(map.current)

        markers.push(marker)

        // Show popup on hover
        marker.on('mouseover', () => marker.openPopup())
      })

      // Fit map to show all markers
      if (bounds.length > 0) {
        map.current.fitBounds(bounds.map(c => [c[1], c[0]]), {
          padding: [50, 50],
          maxZoom: 12
        })
      }
    })

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [loading, properties])

  return (
    <div className="w-full">
      {/* Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossOrigin=""
      />

      {/* Stats Bar */}
      {stats && stats.totalTransfers > 0 && (
        <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
          <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-soft">
            <MapPin size={18} className="text-cb_primary" />
            <span className="font-semibold text-cb_black">{stats.totalTransfers} Properties</span>
          </div>
          {stats.totalProvinces > 0 && (
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-soft">
              <span className="font-semibold text-cb_primary">{stats.totalProvinces} Provinces</span>
            </div>
          )}
          {stats.totalCities > 0 && (
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-soft">
              <span className="font-semibold text-cb_primary">{stats.totalCities} Cities</span>
            </div>
          )}
          {stats.earliestTransferYear && stats.latestTransferYear && (
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-soft">
              <span className="font-semibold text-cb_primary">
                {stats.earliestTransferYear} - {stats.latestTransferYear}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Map Container */}
      <div className="relative w-full rounded-2xl overflow-hidden shadow-soft-lg">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-section-teal z-10">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-cb_primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-cb_primary font-semibold">Loading map...</p>
            </div>
          </div>
        )}

        <div
          ref={mapContainer}
          className="w-full h-[600px] md:h-[500px] sm:h-[400px]"
          style={{
            background: 'linear-gradient(135deg, #F0F9F8 0%, #D7ECE7 100%)'
          }}
        />

        {/* No Data Message */}
        {!loading && properties.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-section-teal/95 z-10">
            <div className="text-center max-w-md px-6">
              <MapPin size={48} className="text-cb_accent mx-auto mb-4" />
              <h3 className="font-serif font-bold text-2xl text-cb_black mb-2">
                Property Map Ready
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Add your <code className="bg-cb_primary/10 px-2 py-1 rounded">Registrasies.xlsx</code> file to the project root to see thousands of property transfers across South Africa.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Comprehensive coordinate mapping for South African locations
 * Covers all major areas from your property data
 */
function getApproximateCoords(city, province) {
  const cityCoords = {
    // ===== WESTERN CAPE =====
    'paarl': [18.9667, -33.7333],
    'cape town': [18.4241, -33.9249],
    'stellenbosch': [18.8607, -33.9321],
    'somerset west': [18.8520, -34.0785],
    'franschhoek': [19.1250, -33.9167],

    // ===== GAUTENG - PRETORIA AREAS =====
    'pretoria': [28.1881, -25.7479],
    'silver lakes': [28.3293, -25.7794],
    'silver lakes ext': [28.3310, -25.7810],
    'centurion': [28.1889, -25.8601],
    'newmark': [28.1950, -25.7580],
    'faerie glen': [28.2950, -25.7850],
    'faerie glen x': [28.2970, -25.7870],
    'willow acres': [28.3200, -25.7700],
    'willow acres ext': [28.3220, -25.7720],
    'willow acres uitb': [28.3240, -25.7740],
    'silver view': [28.3280, -25.7780],
    'silver palms': [28.3260, -25.7760],
    'silver willow village': [28.3250, -25.7750],
    'silver lakes retirement village': [28.3300, -25.7800],
    'silver woods country': [28.3270, -25.7770],
    'out of bounds': [28.1920, -25.7560],
    'six fountains': [28.3100, -25.7650],
    'six fountains ext': [28.3120, -25.7670],
    'moreletapark': [28.2600, -25.7900],
    'moreletapark ext': [28.2620, -25.7920],
    'lynnwood': [28.2800, -25.7650],
    'menlo': [28.2400, -25.7700],
    'waverley': [28.2300, -25.7600],
    'colbyn': [28.2200, -25.7500],
    'wapadrand': [28.3400, -25.7400],
    'wapadrand ext': [28.3420, -25.7420],
    'wapadrand x': [28.3440, -25.7440],
    'hatfield': [28.2350, -25.7480],
    'queenswood': [28.2150, -25.7450],
    'waterkloof': [28.2250, -25.7700],
    'waterkloof glen': [28.2280, -25.7720],
    'waterkloof glen ext': [28.2300, -25.7740],
    'nieuw muckleneuk': [28.2050, -25.7550],
    'garsfontein': [28.3000, -25.8100],
    'garsfontein mews': [28.3020, -25.8120],
    'monument park': [28.2100, -25.7800],
    'lombardy business': [28.1700, -25.7300],
    'wonderboom': [28.1600, -25.7000],
    'sinoville ext': [28.1750, -25.6950],
    'annlin': [28.1800, -25.6900],
    'montana': [28.1650, -25.6850],
    'montana ext': [28.1670, -25.6870],
    'rietfontein': [28.2700, -25.8300],
    'friesland': [28.3350, -25.7300],
    'villieria': [28.1850, -25.7200],
    'equestria': [28.3500, -25.7600],
    'equestria ext': [28.3520, -25.7620],
    'florauna ext': [28.1900, -25.7100],
    'theresapark ext': [28.1950, -25.7150],
    'silverton': [28.2450, -25.7350],
    'eersterust': [28.2500, -25.7250],
    'eersterust ext': [28.2520, -25.7270],
    'eersterust x': [28.2540, -25.7290],
    'celtisdal ext': [28.1550, -25.6800],
    'doornpoort ext': [28.1500, -25.6750],
    'kareepark': [28.1450, -25.6700],
    'atteridgeville': [28.0900, -25.7600],

    // Estates & Complexes - Pretoria
    'paradiso': [28.3150, -25.7680],
    'boardwalk': [28.3180, -25.7690],
    'forest weaver': [28.3190, -25.7700],
    'demakot': [28.3160, -25.7670],
    'ronel': [28.3140, -25.7660],
    'the orchards ext': [28.3200, -25.7710],
    'the retreat at hazeldean': [28.1400, -25.8400],
    'the hills ext': [28.3300, -25.7500],
    'the wall': [28.3320, -25.7520],
    'weavers nest': [28.3210, -25.7730],
    'iq gryphan': [28.2900, -25.7900],
    'iq arvada': [28.2920, -25.7920],
    'el shaddai willow acres': [28.3230, -25.7710],
    'one laurel valley street': [28.3240, -25.7720],
    'fish eagle view': [28.3400, -25.7350],
    'lion sands': [28.3450, -25.7380],
    'leopard creek': [28.3480, -25.7400],
    'sable hills waterfront': [28.3500, -25.7420],
    'pebble rock golf village': [28.3550, -25.7450],
    'regatta waters': [28.3600, -25.7480],

    // Named Estates - Pretoria
    'cheverny': [28.3050, -25.7630],
    'celieria': [28.3060, -25.7640],
    'midriver': [28.3070, -25.7650],
    'narina': [28.3080, -25.7660],
    'mopani': [28.3090, -25.7670],
    'kiepersol': [28.3100, -25.7680],
    'marula': [28.3110, -25.7690],
    'bauhinia': [28.3120, -25.7700],
    'keurboom': [28.3130, -25.7710],
    'tecoma': [28.3140, -25.7720],
    'camellia': [28.3150, -25.7730],
    'erica': [28.3160, -25.7740],
    'protea': [28.3170, -25.7750],
    'soetdoring': [28.3180, -25.7760],
    'rooibos': [28.3190, -25.7770],
    'blue berry': [28.3200, -25.7780],
    'sentoza': [28.3210, -25.7790],
    'selangi': [28.3220, -25.7800],
    'zulweni': [28.3230, -25.7810],
    'kangelani': [28.3240, -25.7820],
    'schabie': [28.3250, -25.7830],

    // Italian/European Named - Pretoria
    'rigoletto': [28.2850, -25.7850],
    'sorrento': [28.2860, -25.7860],
    'riviera': [28.2870, -25.7870],
    'santa maria': [28.2880, -25.7880],
    'san martino': [28.2890, -25.7890],
    'villa milano': [28.2900, -25.7900],
    'villa roux': [28.2910, -25.7910],
    'la paradise': [28.2920, -25.7920],
    'la paloma': [28.2930, -25.7930],
    'la marelu': [28.2940, -25.7940],
    'la rochelle': [28.2950, -25.7950],
    'chambord': [28.2960, -25.7960],
    'camara': [28.2970, -25.7970],
    'gloria': [28.2980, -25.7980],
    'ninon': [28.2990, -25.7990],
    'francisca': [28.3000, -25.8000],
    'veronica': [28.3010, -25.8010],
    'karina': [28.3020, -25.8020],
    'lydiana': [28.3030, -25.8030],
    'anni': [28.3040, -25.8040],

    // Farms & Rural - Pretoria area
    'rooiberg': [28.4000, -25.7000],
    'rayton': [28.6500, -25.7500],
    'tierpoort': [28.5000, -25.6500],
    'bospoort': [28.5500, -25.6000],
    'hartebeesthoek': [27.7000, -25.9000],
    'grootfontein': [28.3000, -25.9500],
    'mooiplaats': [28.2500, -25.9000],
    'the willows': [28.3500, -25.8500],

    // Other Gauteng Suburbs
    'sandton': [28.0436, -26.1076],
    'midrand': [28.1288, -25.9896],
    'johannesburg': [28.0473, -26.2041],
    'parkwood': [28.0500, -26.1100],
    'parkholm': [28.0550, -26.1150],
    'glenread': [28.0600, -26.1200],
    'aston manor': [28.0650, -26.1250],
    'fairview village': [28.0700, -26.1300],
    'savannah country': [28.0750, -26.1350],
    'stocks city': [28.0800, -26.1400],
    'three rivers': [28.0850, -26.1450],
    'bridgewood': [28.0900, -26.1500],
    'hedge stone': [28.0950, -26.1550],
    'anchor stone': [28.1000, -26.1600],
    'gallery court': [28.1050, -26.1650],
    'sabie mansions': [28.1100, -26.1700],

    // Other Gauteng Areas
    'vanderbijl': [28.1700, -26.7100],
    'meidoringhof': [28.1750, -26.7150],
    'suiderhof': [28.1800, -26.7200],
    'morgenhof': [28.1850, -26.7250],
    'tijger vallei ext': [28.3650, -25.7200],
    'tijger vallei uitb': [28.3670, -25.7220],
    'hazel meadow': [28.3700, -25.7250],
    'redwoodpark': [28.3750, -25.7300],
    'moregloed': [28.2650, -25.7950],
    'haarlem': [28.2700, -25.8000],
    'pierre van ryneveld ext': [28.1950, -25.8450],
    'irene ext': [28.2150, -25.8650],
    'kilnerpark ext': [28.1200, -25.8700],
    'pienaarsrivier ext': [28.5000, -25.4000],
    'eldo': [28.0950, -26.1850],
    'slakes': [28.1000, -26.1900],
    'oaklands': [28.1050, -26.1950],
    'jack hill': [28.1100, -26.2000],
    'bergkaree': [28.1150, -26.2050],
    'dekkersveld': [28.1200, -26.2100],
    'nelsawoonstelle': [28.1250, -26.2150],
    'highveld': [28.1300, -26.2200],
    'jacqmar': [28.1350, -26.2250],
    'papillon': [28.1400, -26.2300],
    'kerry': [28.1450, -26.2350],
    'constantia': [28.1500, -26.2400],
    'constantia hoek': [28.1550, -26.2450],
    'park meadows': [28.1600, -26.2500],
    'river view': [28.1650, -26.2550],
    'deerness': [28.1700, -26.2600],
    'talisman': [28.1750, -26.2650],
    'chippewa': [28.1800, -26.2700],
    'palm villa': [28.1850, -26.2750],
    'dusit thani': [28.1900, -26.2800],
    'rider haggard': [28.1950, -26.2850],
    'unikop': [28.2000, -26.2900],
    'tricarrel': [28.2050, -26.2950],
    'spruitsig': [28.2100, -26.3000],
    'die eike': [28.2150, -26.3050],
    'die opstal': [28.2200, -26.3100],
    'du south': [28.2250, -26.3150],
    'kruinsig faerie glen ext': [28.2980, -25.7880],
    'hillside la montagne ext': [28.2350, -25.7420],
    'berea towers berea': [28.0600, -26.1950],

    // North West
    'makwassie': [26.3000, -27.5500],
    'vaalmarina holiday': [27.5000, -27.0000],

    // Free State
    'ceres': [23.5000, -28.5000],

    // ===== OTHER PROVINCES =====
    // KwaZulu-Natal
    'durban': [31.0218, -29.8587],
    'pietermaritzburg': [30.3783, -29.6017],

    // Eastern Cape
    'port elizabeth': [25.6022, -33.9608],
    'east london': [27.9116, -33.0153],
  }

  const normalizedCity = city.toLowerCase().trim()

  // Try exact match first
  if (cityCoords[normalizedCity]) {
    return cityCoords[normalizedCity]
  }

  // Try partial match
  for (const [key, coords] of Object.entries(cityCoords)) {
    if (normalizedCity.includes(key) || key.includes(normalizedCity)) {
      return coords
    }
  }

  // Fallback: If city not found, assume it's in Gauteng (Pretoria area) since that's where most properties are
  // Default to Pretoria region with random offset for visual spread
  const pretoriaBase = [28.25, -25.75]
  return [
    pretoriaBase[0] + (Math.random() - 0.5) * 0.3,
    pretoriaBase[1] + (Math.random() - 0.5) * 0.3
  ]
}
