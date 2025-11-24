'use client'

import { motion } from 'framer-motion'
import { Check, Shield } from 'lucide-react'
import ficaData from '@/data/ficadata.json'

export default function FICA() {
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
            <div className="w-16 h-16 bg-gradient-to-br from-cb_primary to-cb_accent rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-colored">
              <Shield size={32} className="text-white" />
            </div>
            <h1 className="font-serif font-bold text-fluid-5xl text-cb_black mb-6">
              {ficaData.title}
            </h1>
            <p className="text-fluid-lg text-gray-700 leading-relaxed">
              {ficaData.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-12 bg-white relative">

        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto space-y-12">
            {ficaData.sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={section.highlight ? 'card bg-gradient-to-br from-cb_primary to-cb_accent text-white shadow-colored' : 'card bg-white/90 backdrop-blur-sm'}
              >
                <h2 className={`font-serif font-bold text-2xl mb-4 ${section.highlight ? 'text-white' : 'text-cb_primary'}`}>
                  {section.heading}
                </h2>
                <p className={`text-lg leading-relaxed ${section.highlight ? 'text-white/90' : 'text-gray-700'}`}>
                  {section.content}
                </p>
                {section.list && (
                  <ul className="mt-6 space-y-3">
                    {section.list.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <Check size={20} className={`flex-shrink-0 mt-0.5 ${section.highlight ? 'text-white' : 'text-cb_accent'}`} />
                        <span className={section.highlight ? 'text-white/90' : 'text-gray-700'}>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-section-md bg-white relative">

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-6">
              Need Help with FICA Compliance?
            </h2>
            <p className="text-fluid-lg text-gray-600 mb-8">
              We make the FICA process as simple as possible. Our team provides clear guidance through every requirement.
            </p>
            <a href="/contact" className="btn-primary">
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
