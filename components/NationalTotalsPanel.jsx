'use client'

import { Award, MapPin, TrendingUp, Clock } from 'lucide-react'

export default function NationalTotalsPanel({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {/* Stat Card 1: Total Transfers */}
      <div className="bg-white rounded-xl p-6 shadow-soft text-center transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-gradient rounded-xl mb-4">
          <Award size={20} className="text-white" />
        </div>
        <div className="font-serif font-bold text-4xl text-cb_primary mb-2">
          {stats?.totalTransfers || 500}+
        </div>
        <div className="font-sans text-sm font-semibold text-gray-600">
          Successful Transfers
        </div>
      </div>

      {/* Stat Card 2: Provinces */}
      <div className="bg-white rounded-xl p-6 shadow-soft text-center transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-gradient rounded-xl mb-4">
          <MapPin size={20} className="text-white" />
        </div>
        <div className="font-serif font-bold text-4xl text-cb_primary mb-2">
          {stats?.totalProvinces || 2}
        </div>
        <div className="font-sans text-sm font-semibold text-gray-600">
          Provinces Served
        </div>
      </div>

      {/* Stat Card 3: Cities & Areas */}
      <div className="bg-white rounded-xl p-6 shadow-soft text-center transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-gradient rounded-xl mb-4">
          <TrendingUp size={20} className="text-white" />
        </div>
        <div className="font-serif font-bold text-4xl text-cb_primary mb-2">
          {stats?.totalCities || 190}+
        </div>
        <div className="font-sans text-sm font-semibold text-gray-600">
          Cities & Areas
        </div>
      </div>

      {/* Stat Card 4: Years Experience */}
      <div className="bg-white rounded-xl p-6 shadow-soft text-center transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-gradient rounded-xl mb-4">
          <Clock size={20} className="text-white" />
        </div>
        <div className="font-serif font-bold text-4xl text-cb_primary mb-2">
          30+
        </div>
        <div className="font-sans text-sm font-semibold text-gray-600">
          Years Combined Expertise
        </div>
      </div>
    </div>
  )
}
