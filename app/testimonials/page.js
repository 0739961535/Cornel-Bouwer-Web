'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import testimonialData from '@/data/testimonials.json'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const featuredTestimonials = testimonialData.testimonials.filter(t => t.featured)
  const allTestimonials = testimonialData.testimonials

  const nextTestimonial = () => {
    setDirection(1)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredTestimonials.length)
  }

  const prevTestimonial = () => {
    setDirection(-1)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + featuredTestimonials.length) % featuredTestimonials.length)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial()
    }, 7000)
    return () => clearInterval(timer)
  }, [currentIndex])

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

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
              Client Testimonials
            </h1>
            <p className="text-fluid-lg text-gray-700 leading-relaxed">
              Hear what our clients have to say about their experience working with us
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Carousel */}
      <section className="py-12 bg-gradient-to-b from-white via-cb-teal-50/15 to-white relative overflow-hidden">
        {/* Subtle depth accent */}
        <div className="absolute top-1/3 right-1/4 w-[700px] h-[700px] bg-cb_accent/6 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="relative min-h-[400px] flex items-center">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  className="absolute inset-0"
                >
                  <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-10 md:p-14 shadow-soft-lg border-2 border-cb_primary/30 hover:border-cb_primary/50 transition-all duration-300">
                    <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic font-light text-center">
                      "{featuredTestimonials[currentIndex].text}"
                    </p>

                    <div className="flex justify-center">
                      <div className="inline-flex items-center bg-cb_accent/10 border border-cb_accent/20 px-4 py-2 rounded-full">
                        <p className="text-sm font-semibold text-cb_primary">
                          {featuredTestimonials[currentIndex].date}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-cb_primary/10 hover:bg-cb_primary hover:text-white text-cb_primary transition-all duration-300 flex items-center justify-center hover:shadow-glow"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-2">
                {featuredTestimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentIndex ? 1 : -1)
                      setCurrentIndex(index)
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'w-8 bg-cb_primary' : 'w-2 bg-gray-300'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-cb_primary/10 hover:bg-cb_primary hover:text-white text-cb_primary transition-all duration-300 flex items-center justify-center hover:shadow-glow"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-12 bg-gradient-to-br from-section-teal via-cb-teal-100/40 to-section-cream/60 relative overflow-hidden">
        {/* Depth accents */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-cb_primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[650px] h-[650px] bg-cb_accent/7 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              More Client Reviews
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {allTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-soft hover:shadow-soft-lg transition-all duration-300 group"
              >
                {/* Elegant gradient border */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cb_primary via-cb_accent to-cb_primary p-[2px] -z-10">
                  <div className="w-full h-full bg-white rounded-xl" />
                </div>

                <p className="text-gray-700 mb-4 italic leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Date badge */}
                <div className="inline-flex items-center bg-gradient-to-r from-cb_primary/10 to-cb_accent/10 border border-cb_primary/20 px-3 py-1.5 rounded-full">
                  <p className="text-xs font-semibold text-cb_primary">{testimonial.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
