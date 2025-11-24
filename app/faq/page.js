'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import faqData from '@/data/faqs.json'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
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
              Frequently Asked Questions
            </h1>
            <p className="text-fluid-lg text-gray-700 leading-relaxed">
              Find answers to common questions about property transfers, conveyancing, and legal services
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-12 bg-gradient-to-b from-white via-section-teal/20 to-white relative overflow-hidden">
        {/* Subtle Q&A context elements */}
        <div className="absolute top-0 right-1/4 w-[550px] h-[550px] bg-cb_accent/6 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[650px] h-[650px] bg-cb_primary/4 rounded-full blur-3xl" />

        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto space-y-4">
            {faqData.faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white/90 backdrop-blur-sm rounded-xl shadow-soft overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-serif font-bold text-lg text-cb_black pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`text-cb_primary flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-8 pb-6"
                  >
                    <p className="text-gray-700 leading-relaxed mb-4">
                      {faq.answer}
                    </p>

                    {/* Single Link */}
                    {faq.link && !faq.internal && (
                      <a
                        href={faq.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-cb_primary hover:text-cb_accent transition-colors font-medium"
                      >
                        <span>{faq.link.text}</span>
                        <ExternalLink size={16} />
                      </a>
                    )}

                    {/* Internal Link */}
                    {faq.linkTo && (
                      <a
                        href={faq.linkTo}
                        className="inline-flex items-center space-x-2 text-cb_primary hover:text-cb_accent transition-colors font-medium"
                      >
                        <span>Learn more about FICA →</span>
                      </a>
                    )}

                    {/* Multiple Links */}
                    {faq.links && (
                      <div className="space-y-2 mt-4">
                        {faq.links.map((link, idx) => (
                          <div key={idx}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-2 text-cb_primary hover:text-cb_accent transition-colors font-medium"
                            >
                              <span>{link.text}</span>
                              <ExternalLink size={16} />
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            ))}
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
            <h2 className="font-serif font-bold text-fluid-4xl mb-6">
              Still Have Questions?
            </h2>
            <p className="text-fluid-lg text-white/90 mb-8">
              Contact us today and our team will be happy to assist you
            </p>
            <a
              href="/contact"
              className="inline-flex items-center bg-white text-cb_primary px-10 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-glow-lg hover:-translate-y-0.5"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
