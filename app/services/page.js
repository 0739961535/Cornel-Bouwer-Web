'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Home as HomeIcon, Scale, FileText, Shield, Check } from 'lucide-react'

const services = [
  {
    icon: HomeIcon,
    title: 'Property Transfers',
    description: 'Complete conveyancing services for all types of property transactions',
    features: [
      'Residential property transfers',
      'Commercial property transfers',
      'Sectional title transfers',
      'Farm and agricultural property transfers',
      'Bond registrations and cancellations',
    ],
  },
  {
    icon: Scale,
    title: 'Legal Consulting',
    description: 'Expert legal advice and representation for various matters',
    features: [
      'Contract review and drafting',
      'Legal opinions and advice',
      'Dispute resolution',
      'Property law matters',
      'General legal consulting',
    ],
  },
  {
    icon: FileText,
    title: 'Documentation Services',
    description: 'Comprehensive legal documentation and compliance',
    features: [
      'FICA documentation and compliance',
      'Contract preparation',
      'Legal document verification',
      'Clearance certificates',
      'Rates and taxes clearances',
    ],
  },
  {
    icon: Shield,
    title: 'Estate Planning',
    description: 'Professional estate and succession planning services',
    features: [
      'Wills and testaments',
      'Trust administration',
      'Estate liquidation',
      'Inheritance matters',
      'Executor services',
    ],
  },
]

export default function Services() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-16 relative overflow-hidden">
        {/* Multi-color animated gradient background - Lighter version */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, #e8f4f3 0%, #b3d9d9 25%, #99CCCC 50%, #5c9190 75%, #4a7c7b 100%)',
              'linear-gradient(135deg, #b3d9d9 0%, #99CCCC 25%, #5c9190 50%, #4a7c7b 75%, #e8f4f3 100%)',
              'linear-gradient(135deg, #99CCCC 0%, #5c9190 25%, #4a7c7b 50%, #e8f4f3 75%, #b3d9d9 100%)',
              'linear-gradient(135deg, #5c9190 0%, #4a7c7b 25%, #e8f4f3 50%, #b3d9d9 75%, #99CCCC 100%)',
              'linear-gradient(135deg, #e8f4f3 0%, #b3d9d9 25%, #99CCCC 50%, #5c9190 75%, #4a7c7b 100%)',
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Sophisticated overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="font-serif font-bold text-fluid-5xl text-cb_black mb-4">
              Our Services
            </h1>
            <p className="text-fluid-lg text-gray-700 leading-relaxed">
              Professional legal services tailored to meet your specific needs with expertise,
              efficiency, and personalized attention
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gradient-to-b from-white via-cb-teal-50/20 to-white relative overflow-hidden">
        {/* Subtle decorative blobs for depth */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-cb_primary/4 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-cb_accent/6 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card relative group bg-white/80 backdrop-blur-sm"
                >
                  {/* Subtle gradient border effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cb_accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-cb_primary to-cb_accent rounded-2xl flex items-center justify-center flex-shrink-0 shadow-colored group-hover:scale-110 transition-transform duration-300">
                      <Icon size={30} className="text-white" />
                    </div>
                    <div>
                      <h2 className="font-serif font-bold text-2xl text-cb_black mb-2">
                        {service.title}
                      </h2>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <Check size={20} className="text-cb_accent flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-cb_primary via-cb_primary/95 to-cb_accent text-white relative overflow-hidden">
        {/* Subtle depth overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif font-bold text-fluid-4xl mb-4">
              Need Legal Assistance?
            </h2>
            <p className="text-fluid-lg text-white/90 mb-8">
              Contact us today to discuss your requirements and how we can assist you
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-white text-cb_primary px-10 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-glow-lg hover:-translate-y-1 hover:scale-105"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
