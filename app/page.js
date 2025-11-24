'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Scale, FileText, Home as HomeIcon, Shield, ChevronDown, Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import DataImpactSection from '@/components/DataImpactSection'

const services = [
  {
    icon: HomeIcon,
    title: 'Property Transfers',
    description: 'Full title and sectional title transfers, including farm transfers and embassy transfers with DIRCO compliance',
  },
  {
    icon: Scale,
    title: 'Bond Services',
    description: 'Registration of private mortgage bonds, cancellations, and bond substitution services',
  },
  {
    icon: FileText,
    title: 'Title Deed Services',
    description: 'Lost title deed applications, rectification of errors, and removal of title conditions',
  },
  {
    icon: Shield,
    title: 'Notarial Work',
    description: 'Antenuptial contracts, registration of trusts, and notarial agreements and certifications',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'We discuss your property transaction needs with personalized attention and provide a comprehensive overview of timelines and costs',
    image: '/transferdeed1.webp',
  },
  {
    number: '02',
    title: 'Documentation & FICA',
    description: 'Our meticulous approach ensures all documentation is collected and FICA compliance is handled with precision',
    image: '/transfersign.webp',
  },
  {
    number: '03',
    title: 'Registration Process',
    description: 'We navigate the complexities of property law with ease, providing frequent progress reports so you\'re always informed',
    image: '/transfertitle.webp',
  },
  {
    number: '04',
    title: 'Final Transfer',
    description: 'Complete registration at the Deeds Office and delivery of your title deed with peace of mind',
    image: '/transferdone.webp',
  },
]

const featuredTestimonials = [
  {
    text: "Oh wow!! Thank you so very much!!! It has been an absolute pleasure doing business with you. Your patience and kindness towards me, has been amazing. Thank you again to your law firm, I am now a proud owner of a beautiful house.",
    date: "May 2023",
    rating: 5
  },
  {
    text: "As daar een ligstraaltjie in die hele proses was dan is dit julle twee – so professioneel, so ondersteunend, so 'n absolute plesier om mee saam te werk. Ons sê baie baie dankie!",
    date: "November 2023",
    rating: 5
  },
  {
    text: "Maryke and Cornel you are the best conveyancing team in this country. Your turnround times are spectacular. I am very impressed.",
    date: "May 2022",
    rating: 5
  },
]

const topFAQs = [
  {
    question: "How long does a property transfer take?",
    answer: "A typical property transfer takes between 2-3 months from the date of sale, depending on factors such as bond approval times, obtaining necessary clearance certificates, and Deeds Office workload. We provide frequent progress reports so you're always informed."
  },
  {
    question: "What areas do you serve?",
    answer: "We proudly serve clients across Gauteng (North and South), Cape (North, West and East), Limpopo, KwaZulu-Natal, Mpumalanga, and Free State. Our extensive geographic reach enables us to handle property transactions efficiently across multiple jurisdictions."
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes! We offer a no-cost advisory service to prospective buyers or sellers to review offers before acceptance to ensure our clients are protected and informed."
  },
  {
    question: "What types of transfers do you handle?",
    answer: "We handle full title and sectional title transfers, farm transfers, embassy transfers with DIRCO compliance, estate transfers with Master of the High Court approval, and registration of Child Bonds."
  },
]

export default function Home() {
  const [openFAQ, setOpenFAQ] = useState(null)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % featuredTestimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + featuredTestimonials.length) % featuredTestimonials.length)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Multi-color animated gradient background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, #d4e8e7 0%, #99CCCC 25%, #7eb8b6 50%, #5c9190 75%, #4a7c7b 100%)',
              'linear-gradient(135deg, #99CCCC 0%, #7eb8b6 25%, #5c9190 50%, #4a7c7b 75%, #d4e8e7 100%)',
              'linear-gradient(135deg, #7eb8b6 0%, #5c9190 25%, #4a7c7b 50%, #d4e8e7 75%, #99CCCC 100%)',
              'linear-gradient(135deg, #5c9190 0%, #4a7c7b 25%, #d4e8e7 50%, #99CCCC 75%, #7eb8b6 100%)',
              'linear-gradient(135deg, #d4e8e7 0%, #99CCCC 25%, #7eb8b6 50%, #5c9190 75%, #4a7c7b 100%)',
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Sophisticated overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-white/40" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />

        <div className="section-container relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-teal-gradient text-white px-5 py-2.5 rounded-full mb-8 shadow-glow"
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-sm font-semibold">Professional Legal Services</span>
            </motion.div>

            <h1 className="font-serif font-bold text-fluid-5xl lg:text-7xl text-cb_black mb-6 leading-tight">
              Your Property Transaction
              <span className="block gradient-text-vibrant mt-2">Deserves More</span>
            </h1>

            <p className="text-fluid-lg text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
              Specialist conveyancing and property law firm serving clients across South Africa for nearly three decades with{' '}
              <span className="font-semibold text-cb_primary">personalized attention</span> and{' '}
              <span className="font-semibold text-cb_primary">transparent communication</span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/contact" className="btn-primary">
                Get Started
              </Link>
              <Link href="/services" className="btn-secondary">
                Our Services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-16 flex flex-wrap justify-center gap-6 text-sm"
            >
              <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-colored">
                <div className="w-10 h-10 bg-teal-gradient rounded-full flex items-center justify-center">
                  <Shield size={18} className="text-white" />
                </div>
                <span className="font-semibold text-cb_primary">Since 1995</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-colored">
                <div className="w-10 h-10 bg-teal-gradient rounded-full flex items-center justify-center">
                  <Scale size={18} className="text-white" />
                </div>
                <span className="font-semibold text-cb_primary">Specialist Conveyancing</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-colored">
                <div className="w-10 h-10 bg-teal-gradient rounded-full flex items-center justify-center">
                  <HomeIcon size={18} className="text-white" />
                </div>
                <span className="font-semibold text-cb_primary">Nationwide Service</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Data Impact Stats */}
      <DataImpactSection />

      {/* Our Process - Visual Section */}
      <section className="py-12 bg-gradient-to-b from-white via-section-cream/30 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cb_primary/4 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-cb_accent/6 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              Your Journey With Us
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
              From first contact to holding your title deed, we guide you every step of the way
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto relative">
            {/* Animated Timeline Path */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="w-full bg-gradient-to-b from-cb_primary via-cb_accent to-cb_primary rounded-full"
              />
            </div>

            <div className="space-y-24">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Content Card */}
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-12`}>
                    {/* Image Side */}
                    <div className="flex-1 w-full md:w-auto">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                        className="relative group overflow-hidden rounded-2xl shadow-soft-lg"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-cb_primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Step Number Badge on Mobile */}
                        <div className="md:hidden absolute top-4 left-4 w-14 h-14 rounded-full bg-gradient-to-br from-cb_primary to-cb_accent flex items-center justify-center shadow-glow z-20">
                          <span className="text-white font-serif font-bold text-lg">{step.number}</span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Content Side */}
                    <div className="flex-1 w-full md:w-auto">
                      <motion.div
                        initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                        className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border-2 border-cb_accent/20 hover:border-cb_accent/40 transition-all duration-300 hover:shadow-soft-lg"
                      >
                        {/* Step Indicator */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="h-1 w-12 bg-gradient-to-r from-cb_primary to-cb_accent rounded-full" />
                          <span className="text-sm font-semibold text-cb_accent uppercase tracking-wider">
                            Step {step.number}
                          </span>
                        </div>

                        <h3 className="font-serif font-bold text-3xl text-cb_black mb-4">
                          {step.title}
                        </h3>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                          {step.description}
                        </p>

                        {/* Progress indicator */}
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: '100%' }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                              className="h-full bg-gradient-to-r from-cb_primary to-cb_accent rounded-full"
                            />
                          </div>
                          <span className="text-xs font-semibold text-cb_primary">{index + 1}/{processSteps.length}</span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link href="/process" className="btn-secondary">
              Learn More About Our Process
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 bg-gradient-to-b from-white via-cb-teal-50/15 to-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cb_accent/5 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl mb-4">
              <span className="gradient-text-vibrant">Our Services</span>
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-2xl mx-auto">
              Professional legal services tailored to your specific needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              const colors = ['from-cb_primary to-cb_accent', 'from-cb-primary-light to-cb-accent-light', 'from-cb_accent to-cb-accent-dark', 'from-cb-primary-dark to-cb_primary']
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-vibrant group relative"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${colors[index]} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-colored`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-cb_primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/services" className="btn-secondary">
              View All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-12 bg-gradient-to-b from-white via-cb-teal-50/20 to-white relative overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-[700px] h-[700px] bg-cb_accent/6 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              Meet Our Team
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
              Dedicated professionals committed to your success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Cornel Bouwer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
                  With nearly three decades of experience in property law and conveyancing, Cornel leads our specialist firm with dedication to excellence and personalized attention.
                </p>
              </div>
            </motion.div>

            {/* Maryke */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-soft border-2 border-cb_accent/30 transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1"
            >
              <div className="aspect-[4/5] overflow-hidden bg-gradient-to-br from-section-teal to-cb_accent/20">
                <img
                  src="/maryke-professional.jpg"
                  alt="Maryke - Attorney & Conveyancer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif font-bold text-2xl text-cb_primary mb-2">
                  Maryke
                </h3>
                <p className="text-sm font-semibold text-cb_accent mb-3">
                  Attorney & Conveyancer
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Maryke brings fresh expertise and meticulous attention to every transaction, ensuring seamless communication and keeping clients informed at every stage of their property journey.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/about" className="btn-secondary">
              Learn More About Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-gradient-to-br from-cb_primary/5 via-cb_accent/10 to-cb_primary/5 relative overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-gradient-to-br from-cb_primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[750px] h-[750px] bg-gradient-to-tl from-cb_accent/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-to-r from-cb_accent/5 via-cb_primary/5 to-cb_accent/5 rounded-full blur-3xl" />

        {/* Decorative Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23326766' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              What Our Clients Say
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
              Real feedback from satisfied clients who trusted us with their property transfers
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="relative min-h-[350px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="w-full"
                >
                  {/* Enhanced Card */}
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-10 md:p-14 shadow-soft-lg border-2 border-cb_primary/30 hover:border-cb_primary/50 transition-all duration-300">
                    {/* Decorative Corner Accents */}
                    <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-cb_primary/10 to-transparent rounded-tl-3xl" />
                    <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-cb_accent/10 to-transparent rounded-br-3xl" />

                    {/* Content */}
                    <div className="relative z-10">
                      <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic font-light text-center">
                        "{featuredTestimonials[currentTestimonial].text}"
                      </p>

                      {/* Date Badge */}
                      <div className="flex justify-center">
                        <div className="inline-flex items-center bg-cb_accent/10 border border-cb_accent/20 px-4 py-2 rounded-full">
                          <p className="text-sm font-semibold text-cb_primary">
                            {featuredTestimonials[currentTestimonial].date}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Enhanced Navigation */}
            <div className="flex justify-center items-center gap-6 mt-12">
              <button
                onClick={prevTestimonial}
                className="w-14 h-14 rounded-full bg-white hover:bg-cb_primary text-cb_primary hover:text-white border-2 border-cb_accent/20 hover:border-cb_primary transition-all duration-300 flex items-center justify-center hover:shadow-glow hover:scale-110"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="flex gap-3 bg-white/50 backdrop-blur-sm px-6 py-3 rounded-full border border-cb_accent/20">
                {featuredTestimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === currentTestimonial
                        ? 'w-10 bg-gradient-to-r from-cb_primary to-cb_accent'
                        : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-14 h-14 rounded-full bg-white hover:bg-cb_primary text-cb_primary hover:text-white border-2 border-cb_accent/20 hover:border-cb_primary transition-all duration-300 flex items-center justify-center hover:shadow-glow hover:scale-110"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="text-center mt-14">
              <Link href="/testimonials" className="btn-secondary">
                Read More Reviews
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-12 bg-gradient-to-b from-white via-cb-teal-50/20 to-white relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[650px] h-[650px] bg-cb_accent/5 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {topFAQs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/90 backdrop-blur-sm rounded-xl shadow-soft overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-serif font-bold text-lg text-cb_black pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`text-cb_primary flex-shrink-0 transition-transform duration-300 ${
                      openFAQ === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFAQ === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-8 pb-6"
                  >
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/faq" className="btn-secondary">
              View All FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-br from-cb_primary via-cb_primary/95 to-cb_accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif font-bold text-fluid-4xl mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-fluid-lg text-white/90 mb-8 leading-relaxed">
              Contact us today for a consultation. Our team is ready to assist you with all your legal and conveyancing needs.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-white text-cb_primary px-10 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-glow-lg hover:-translate-y-0.5"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
