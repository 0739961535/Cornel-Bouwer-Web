'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const steps = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Contact us to discuss your property transfer needs. We provide personalized attention from day one, with a comprehensive overview of timelines, costs, and what to expect. Our no-cost advisory service ensures you\'re protected and informed.',
    image: '/transferdeed1.webp',
  },
  {
    number: '02',
    title: 'Documentation & FICA',
    description: 'We collect and prepare all necessary documentation, ensuring FICA compliance and accuracy in all legal paperwork. Our meticulous approach means attention to every detail, with clear guidance through each requirement.',
    image: '/transfersign.webp',
  },
  {
    number: '03',
    title: 'Registration Process',
    description: 'Documents are submitted to the Deeds Office for registration. We provide frequent progress reports so you\'re always in the know. No surprises, no confusion – just transparent communication at every stage.',
    image: '/transfertitle.webp',
  },
  {
    number: '04',
    title: 'Final Transfer',
    description: 'Once registration is complete at the Deeds Office, we facilitate the final transfer. All documentation is finalized and you receive your title deed. Nearly 30 years of experience ensures smooth registrations.',
    image: '/transferdone.webp',
  },
]

export default function Process() {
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
            <h1 className="font-serif font-bold text-fluid-5xl text-cb_black mb-6">
              Our Process
            </h1>
            <p className="text-fluid-lg text-gray-700 leading-relaxed">
              Your property transaction deserves more than a transaction number. We keep you informed at every stage with transparent communication and frequent progress reports.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 bg-gradient-to-b from-white via-section-cream/40 to-white relative overflow-hidden">
        {/* Subtle document-texture feel with warm tones */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cb_accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-cb-cream/30 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <div className="max-w-5xl mx-auto space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}
              >
                {/* Image */}
                <div className="flex-1">
                  <div className="relative group overflow-hidden rounded-2xl shadow-soft-lg">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cb_primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-4">
                    <span className="text-6xl font-serif font-bold text-cb_primary">
                      {step.number}
                    </span>
                  </div>
                  <h2 className="font-serif font-bold text-3xl text-cb_black mb-4">
                    {step.title}
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-section-md bg-gradient-to-br from-cb_primary via-cb_primary/95 to-cb_accent text-white relative overflow-hidden">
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
            <h2 className="font-serif font-bold text-fluid-4xl mb-6">
              Ready to Start Your Property Transfer?
            </h2>
            <p className="text-fluid-lg text-white/90 mb-8">
              Experience personalized attention and transparent communication from a team with nearly 30 years of expertise
            </p>
            <Link href="/contact" className="inline-flex items-center bg-white text-cb_primary px-10 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-glow-lg hover:-translate-y-0.5">
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
