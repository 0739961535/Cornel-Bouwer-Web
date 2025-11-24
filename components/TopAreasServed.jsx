'use client'

import { MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function TopAreasServed({ stats }) {
  const [topAreas, setTopAreas] = useState([])

  useEffect(() => {
    if (stats?.propertiesPerCity) {
      // Convert object to array and sort by count
      const areasArray = Object.entries(stats.propertiesPerCity)
        .map(([city, count]) => ({ city, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10) // Get top 10

      setTopAreas(areasArray)
    }
  }, [stats])

  if (topAreas.length === 0) return null

  return (
    <div className="py-12">
      <div className="text-center mb-8">
        <h3 className="font-serif font-bold text-3xl text-cb_primary mb-3">
          Top Areas Served
        </h3>
        <p className="text-gray-600 font-sans">
          Our most active property transfer locations across South Africa
        </p>
      </div>

      {/* Desktop Grid */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-4">
        {topAreas.map((area, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-white to-section-teal rounded-xl p-5 shadow-soft border border-cb_accent/20 transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1 hover:border-cb_accent/40"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-teal-gradient rounded-lg flex items-center justify-center">
                <MapPin size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-serif font-bold text-sm text-cb_primary mb-1 leading-tight">
                  {formatCityName(area.city)}
                </h4>
                <p className="text-xs font-semibold text-gray-600">
                  {area.count} {area.count === 1 ? 'Transfer' : 'Transfers'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="md:hidden overflow-x-auto pb-4 -mx-4 px-4">
        <div className="flex gap-4" style={{ width: 'max-content' }}>
          {topAreas.map((area, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-section-teal rounded-xl p-5 shadow-soft border border-cb_accent/20"
              style={{ width: '260px' }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-teal-gradient rounded-lg flex items-center justify-center">
                  <MapPin size={18} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-bold text-sm text-cb_primary mb-1 leading-tight">
                    {formatCityName(area.city)}
                  </h4>
                  <p className="text-xs font-semibold text-gray-600">
                    {area.count} {area.count === 1 ? 'Transfer' : 'Transfers'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator for mobile */}
      <div className="md:hidden text-center mt-4">
        <p className="text-xs text-gray-500">
          ← Scroll to see more areas →
        </p>
      </div>
    </div>
  )
}

/**
 * Format city names for better display
 * Converts "SILVER LAKES" to "Silver Lakes", etc.
 */
function formatCityName(city) {
  if (!city || city === 'Unknown') return 'Unknown Location'

  // Handle special cases
  const specialCases = {
    'OF ERF': 'Various Erfs',
    'OUT OF BOUNDS': 'Out of Bounds Estate',
    'OF FARM RIETFONTEIN': 'Rietfontein Farm',
    'OF THE FARM BOSPOORT': 'Bospoort Farm',
    'OF FARM THE WILLOWS': 'The Willows Farm',
    'OF FARM TIEGERPOORT': 'Tiegerpoort Farm',
    'OF FARM MOOIPLAATS': 'Mooiplaats Farm',
    'OF FARM GROOTFONTEIN': 'Grootfontein Farm',
    'OF THE FARM HARTEBEESTHOEK': 'Hartebeesthoek Farm',
    'AND REMAINING EXTENT OF ERF': 'Various Erfs'
  }

  if (specialCases[city.toUpperCase()]) {
    return specialCases[city.toUpperCase()]
  }

  // Title case conversion
  return city
    .toLowerCase()
    .split(' ')
    .map(word => {
      // Keep certain words lowercase
      if (['ext', 'x', 'of', 'the'].includes(word)) {
        return word
      }
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(' ')
    .replace(/\bExt\b/g, 'Extension')
    .replace(/\bX\b/g, 'Extension')
}
