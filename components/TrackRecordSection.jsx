'use client'

import { useEffect, useState } from 'react'
import NationalTotalsPanel from './NationalTotalsPanel'
import SouthAfricaMap from './SouthAfricaMap'
import TopAreasServed from './TopAreasServed'

export default function TrackRecordSection() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load stats data
    fetch('/data/stats.json')
      .then(res => res.json())
      .then(data => {
        setStats(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading stats data:', error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="py-section-lg bg-section-cream">
        <div className="section-container">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-cb_primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-cb_primary font-semibold">Loading track record data...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Section 1: National Totals - White Background */}
      <section className="py-section-lg bg-section-white">
        <div className="section-container">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_primary mb-4">
              Our Track Record Across South Africa
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto font-sans">
              Decades of expertise, hundreds of successful property transfers, and a reputation built on trust and excellence.
            </p>
          </div>

          {/* National Totals Panel */}
          <NationalTotalsPanel stats={stats} />
        </div>
      </section>

      {/* Section 2: South Africa Map - Teal Background */}
      <section className="py-section-md bg-section-teal">
        <div className="section-container">
          <SouthAfricaMap stats={stats} />
        </div>
      </section>

      {/* Section 3: Top Areas Served - White Background */}
      <section className="py-section-lg bg-section-white">
        <div className="section-container">
          <TopAreasServed stats={stats} />

          {/* Footer Note */}
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-600 font-sans">
              Our reach extends across South Africa, with concentrated expertise in Gauteng and the Western Cape.
              <br className="hidden sm:block" />
              Data reflects property transfers successfully completed through our practice.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
