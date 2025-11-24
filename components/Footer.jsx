'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-footer-gradient text-white overflow-hidden">
      {/* Decorative mesh overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="section-container relative z-10 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif font-bold text-2xl mb-4">Cornel Bouwer Inc.</h3>
            <p className="text-cb_white/90 leading-relaxed mb-4">
              Expert conveyancing and legal services in Paarl and Silver Lakes, South Africa.
              Professional, efficient, and trustworthy.
            </p>
            {/* Social Media Links */}
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/cornelbouwer_inc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-cb_accent transition-colors duration-200"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={20} className="text-white" />
              </a>
              <a
                href="https://www.facebook.com/cornelbouwerconveyancing/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-cb_accent transition-colors duration-200"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={20} className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: '/services', label: 'Our Services' },
                { href: '/process', label: 'Transfer Process' },
                { href: '/faq', label: 'FAQs' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cb_white/80 hover:text-white transition-colors inline-block hover:translate-x-1 transition-transform duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-bold text-xl mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-cb_accent" />
                <div className="text-cb_white/90">
                  <div>7 Locke Street, Silver Lakes Golf Estate, Pretoria</div>
                  <div className="mt-1">265 Main Road, Paarl</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="flex-shrink-0 text-cb_accent" />
                <a href="tel:+27832762007" className="text-cb_white/90 hover:text-white transition-colors">
                  083 276 2007
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="flex-shrink-0 text-cb_accent" />
                <a href="mailto:Cornel@cornellaw.co.za" className="text-cb_white/90 hover:text-white transition-colors">
                  Cornel@cornellaw.co.za
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-cb_white/80 text-sm">
              &copy; {currentYear} Cornel Bouwer Inc. All rights reserved.
            </p>
            <p className="text-cb_white/70 text-sm flex items-center">
              Built by{' '}
              <a
                href="https://verdancesystems.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 font-semibold text-cb_accent hover:text-white transition-colors"
              >
                Verdance Systems AI
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
