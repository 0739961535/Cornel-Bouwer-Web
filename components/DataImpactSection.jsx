'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { TrendingUp, MapPin, Building2, Award } from 'lucide-react'

export default function DataImpactSection() {
  const [count, setCount] = useState({ transfers: 0, offices: 0, provinces: 0, years: 0 })
  const [inView, setInView] = useState(false)

  // Animated counter effect
  useEffect(() => {
    if (!inView) return

    const duration = 2000
    const steps = 60
    const transferTarget = 1000
    const officesTarget = 8
    const provincesTarget = 6
    const yearsTarget = 30

    let step = 0
    const interval = setInterval(() => {
      step++
      setCount({
        transfers: Math.min(Math.floor((transferTarget / steps) * step), transferTarget),
        offices: Math.min(Math.floor((officesTarget / steps) * step), officesTarget),
        provinces: Math.min(Math.floor((provincesTarget / steps) * step), provincesTarget),
        years: Math.min(Math.floor((yearsTarget / steps) * step), yearsTarget)
      })
      if (step >= steps) clearInterval(interval)
    }, duration / steps)

    return () => clearInterval(interval)
  }, [inView])

  const stats = [
    {
      icon: TrendingUp,
      number: count.transfers,
      suffix: '+',
      label: 'Properties Transferred',
      description: 'Successfully completed property transactions across South Africa',
      percentage: 100,
      color: 'from-cb_primary to-cb_accent'
    },
    {
      icon: Building2,
      number: count.offices,
      suffix: '',
      label: 'Deeds Offices',
      description: 'Nationwide coverage across major deeds registry locations',
      percentage: 85,
      color: 'from-cb_accent to-cb_primary'
    },
    {
      icon: MapPin,
      number: count.provinces,
      suffix: '',
      label: 'Provinces Served',
      description: 'Multi-provincial reach from Gauteng to Western Cape and beyond',
      percentage: 75,
      color: 'from-cb_primary/90 to-cb_accent/90'
    },
    {
      icon: Award,
      number: count.years,
      suffix: '+',
      label: 'Years Experience',
      description: 'Decades of proven expertise in property law and conveyancing',
      percentage: 95,
      color: 'from-cb_accent/80 to-cb_primary/80'
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-white via-cb-teal-50/10 to-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23326766' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onViewportEnter={() => setInView(true)}
          className="text-center mb-12"
        >
          <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
            <span className="gradient-text-vibrant">Proven Track Record</span>
          </h2>
          <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
            Trusted expertise with quantifiable results across South Africa
          </p>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative bg-gradient-to-br from-white to-cb-teal-50/30 border-2 border-cb_accent/20 rounded-2xl p-6 hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>

                {/* Animated Number */}
                <div className="mb-3">
                  <motion.div className="font-serif font-bold text-5xl text-cb_primary">
                    {stat.number}
                    <span className="text-3xl">{stat.suffix}</span>
                  </motion.div>
                  <h3 className="font-semibold text-base text-cb_black mt-1">
                    {stat.label}
                  </h3>
                </div>

                {/* Progress bar */}
                <div className="mb-3">
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {stat.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-cb_accent/10 to-transparent rounded-bl-3xl rounded-tr-2xl" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
