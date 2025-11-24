'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react'

export default function Contact() {
  const whatsappNumber = '27832762007'
  const whatsappMessage = encodeURIComponent('Hi! I\'m visiting from your website and would like to know more about your conveyancing services.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const locations = [
    {
      name: 'Silver Lakes Office',
      address: '7 Locke Street, Silver Lakes Estate, Pretoria, Gauteng, 0081',
      mapUrl: 'https://www.google.com/maps?q=7+Locke+Street,+Silver+Lakes+Estate,+Pretoria,+South+Africa&output=embed',
      link: 'https://www.google.com/maps/search/?api=1&query=7+Locke+Street+Silver+Lakes+Estate+Pretoria+South+Africa'
    },
    {
      name: 'Paarl Office',
      address: '265 Main Street, Paarl, Western Cape, 7646',
      mapUrl: 'https://www.google.com/maps?q=265+Main+Street,+Paarl,+South+Africa&output=embed',
      link: 'https://www.google.com/maps/search/?api=1&query=265+Main+Street+Paarl+South+Africa'
    }
  ]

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
              Get in Touch
            </h1>
            <p className="text-fluid-lg text-gray-700 leading-relaxed">
              Contact us today to discuss your legal needs. We have offices in both Silver Lakes and Paarl
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-12 bg-gradient-to-b from-white via-cb-teal-50/15 to-white relative overflow-hidden">
        {/* Subtle depth */}
        <div className="absolute top-1/4 left-1/3 w-[700px] h-[700px] bg-cb_accent/6 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif font-bold text-3xl text-cb_black mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-cb_accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-cb_primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-cb_black mb-2">Our Offices</h3>
                    <p className="text-gray-700 mb-2">7 Locke Street, Silver Lakes Estate, Pretoria, 0081</p>
                    <p className="text-gray-700">265 Main Street, Paarl, 7646</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-cb_accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-cb_primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-cb_black mb-2">Phone</h3>
                    <a href="tel:+27832762007" className="text-gray-700 hover:text-cb_primary transition-colors">
                      083 276 2007
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-cb_accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-cb_primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-cb_black mb-2">Email</h3>
                    <a href="mailto:Cornel@cornellaw.co.za" className="text-gray-700 hover:text-cb_primary transition-colors">
                      Cornel@cornellaw.co.za
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-cb_accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-cb_primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-cb_black mb-2">Office Hours</h3>
                    <p className="text-gray-700">Monday - Friday: 8:00 AM - 5:00 PM</p>
                    <p className="text-gray-700">Saturday - Sunday: Closed</p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-cb_accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Instagram size={24} className="text-cb_primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-cb_black mb-2">Follow Us</h3>
                    <div className="flex space-x-3">
                      <a
                        href="https://www.instagram.com/cornelbouwer_inc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-cb_primary/10 rounded-lg flex items-center justify-center hover:bg-cb_accent transition-colors duration-200 group"
                        aria-label="Follow us on Instagram"
                      >
                        <Instagram size={20} className="text-cb_primary group-hover:text-white" />
                      </a>
                      <a
                        href="https://www.facebook.com/cornelbouwerconveyancing/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-cb_primary/10 rounded-lg flex items-center justify-center hover:bg-cb_accent transition-colors duration-200 group"
                        aria-label="Follow us on Facebook"
                      >
                        <Facebook size={20} className="text-cb_primary group-hover:text-white" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* WhatsApp CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card bg-gradient-to-br from-green-50 to-white relative overflow-hidden group"
            >
              {/* Decorative gradient blob */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-400/10 to-transparent rounded-full blur-3xl" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle size={40} className="text-white" />
                </div>

                <h2 className="font-serif font-bold text-3xl text-cb_black mb-4">
                  Get in Touch via WhatsApp
                </h2>

                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Prefer instant communication? Connect with us directly on WhatsApp for quick responses to your conveyancing inquiries.
                </p>

                {/* Benefits */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-gray-700">Instant response during business hours</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-gray-700">Direct communication with our team</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-gray-700">Quick quotes and consultations</span>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-105 group"
                >
                  <MessageCircle size={24} className="mr-3" />
                  Start WhatsApp Chat
                </a>

                {/* Availability */}
                <p className="text-sm text-gray-500 text-center mt-4">
                  Available Monday - Friday • 8:00 AM - 5:00 PM
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visit Our Offices - Premium Unified Section */}
      <section className="py-20 bg-gradient-to-b from-white via-section-cream/40 to-white relative overflow-hidden">
        {/* Sophisticated warm background elements */}
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-cb_accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-cb-cream/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cb_primary/3 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif font-bold text-fluid-4xl text-cb_black mb-4">
              Visit Our Offices
            </h2>
            <p className="text-fluid-lg text-gray-600 max-w-3xl mx-auto">
              Professional and welcoming environments at two convenient locations to serve you
            </p>
          </motion.div>

          {/* Office Cards */}
          <div className="max-w-6xl mx-auto space-y-20">
            {/* Paarl Office */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12"
            >
              {/* Office Photo */}
              <div className="flex-1">
                <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-soft-lg group">
                  <img
                    src="/paarl-office.jpg"
                    alt="Paarl Office Interior"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cb_primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Office Details & Map */}
              <div className="flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className="font-serif font-bold text-4xl text-cb_primary mb-4">
                    Paarl Office
                  </h3>
                  <p className="text-lg text-gray-700 flex items-start mb-4">
                    <MapPin size={22} className="mr-3 mt-1 flex-shrink-0 text-cb_accent" />
                    <span>{locations[1].address}</span>
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    A professional and welcoming environment for all your legal needs in the heart of the Paarl Winelands
                  </p>
                </div>

                {/* Embedded Map */}
                <div className="flex-1 min-h-[300px] rounded-2xl overflow-hidden shadow-soft-lg">
                  <iframe
                    src={locations[1].mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '300px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map of Paarl Office"
                    className="grayscale-[0.3] hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </motion.div>

            {/* Silver Lakes Office */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col lg:flex-row-reverse items-stretch gap-8 lg:gap-12"
            >
              {/* Office Photo Placeholder */}
              <div className="flex-1">
                <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-soft-lg bg-gradient-to-br from-cb_primary/10 to-cb_accent/10 flex items-center justify-center group">
                  <div className="text-center px-8">
                    <div className="w-20 h-20 bg-cb_primary/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <MapPin size={40} className="text-cb_primary" />
                    </div>
                    <p className="text-cb_primary font-bold text-xl mb-2">Silver Lakes Office</p>
                    <p className="text-gray-600">Photo coming soon</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-cb_primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Office Details & Map */}
              <div className="flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className="font-serif font-bold text-4xl text-cb_primary mb-4">
                    Silver Lakes Office
                  </h3>
                  <p className="text-lg text-gray-700 flex items-start mb-4">
                    <MapPin size={22} className="mr-3 mt-1 flex-shrink-0 text-cb_accent" />
                    <span>{locations[0].address}</span>
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Conveniently located in the prestigious Silver Lakes Golf Estate, serving Pretoria and surrounding areas
                  </p>
                </div>

                {/* Embedded Map */}
                <div className="flex-1 min-h-[300px] rounded-2xl overflow-hidden shadow-soft-lg">
                  <iframe
                    src={locations[0].mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '300px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map of Silver Lakes Office"
                    className="grayscale-[0.3] hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
