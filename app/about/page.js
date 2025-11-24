'use client'

import { motion } from 'framer-motion'
import { Award, Users, Heart, Scale } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Client-Centered',
      description: 'We prioritize your needs and provide personalized attention to every client'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of professionalism and quality in all our work'
    },
    {
      icon: Users,
      title: 'Experience',
      description: 'Decades of combined experience in property law and conveyancing'
    },
    {
      icon: Scale,
      title: 'Integrity',
      description: 'We uphold the highest ethical standards and transparency in all our dealings'
    }
  ]

  return (
    <div className="pt-24">
      {/* Hero */}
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
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-serif font-bold text-fluid-5xl text-cb_black mb-6">
                About Cornel Bouwer Inc.
              </h1>
              <p className="text-fluid-lg text-gray-700 leading-relaxed mb-6">
                With decades of experience in conveyancing and property law, Cornel Bouwer Inc. has established itself as a trusted name in legal services throughout South Africa.
              </p>
              <p className="text-fluid-lg text-gray-700 leading-relaxed mb-6">
                Based in both Paarl and Silver Lakes, Pretoria, we specialize in property transfers, providing comprehensive legal services to individuals, families, and businesses across the Western Cape and Gauteng regions.
              </p>
              <p className="text-fluid-lg text-gray-700 leading-relaxed">
                Our commitment to excellence, attention to detail, and personalized service has earned us the trust and loyalty of hundreds of satisfied clients over the years.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-soft-lg">
                <img
                  src="/cornel-portrait.jpg"
                  alt="Cornel Bouwer - Attorney & Conveyancer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cb_accent/20 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gradient-to-b from-white via-cb-teal-50/20 to-white relative overflow-hidden">
        {/* Subtle radial accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cb_accent/5 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              Our Values
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-cb_primary to-cb_accent rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-cb_black mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-12 bg-gradient-to-b from-white via-section-cream/30 to-white relative overflow-hidden">
        {/* Depth accents */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cb_primary/4 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-cb_accent/6 rounded-full blur-3xl" />
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              Meet Our Team
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
              Dedicated professionals committed to providing exceptional legal services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Cornel Bouwer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-soft border-2 border-cb_accent/30 transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/cornel-portrait.jpg"
                  alt="Cornel Bouwer - Attorney & Conveyancer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif font-bold text-2xl text-cb_primary mb-2">
                  Cornel Bouwer
                </h3>
                <p className="text-sm font-semibold text-cb_accent mb-3">
                  Attorney & Conveyancer
                </p>
                <p className="text-gray-600 leading-relaxed">
                  With over 30 years of experience in property law and conveyancing, Cornel leads our practice with dedication and expertise.
                </p>
              </div>
            </motion.div>

            {/* Maryke - Team Member */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-soft border-2 border-cb_accent/30 transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1"
            >
              <div className="aspect-[4/5] overflow-hidden bg-gradient-to-br from-section-teal to-cb_accent/20">
                <img
                  src="/maryke-professional.jpg"
                  alt="Maryke - Conveyancing Assistant"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif font-bold text-2xl text-cb_primary mb-2">
                  Maryke
                </h3>
                <p className="text-sm font-semibold text-cb_accent mb-3">
                  Conveyancing Assistant & Client Liaison
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Maryke provides essential support in our conveyancing process and serves as a dedicated point of contact for our clients.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-cb_primary to-cb_accent text-white">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif font-bold text-fluid-4xl mb-6">
              Experience the Difference
            </h2>
            <p className="text-fluid-lg text-white/90 mb-8">
              Let us help you with your legal and property transfer needs
            </p>
            <a
              href="/contact"
              className="inline-flex items-center bg-white text-cb_primary px-10 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-glow-lg hover:-translate-y-0.5"
            >
              Contact Us Today
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
