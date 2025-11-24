'use client'

import { MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false)

  // WhatsApp number (format: country code + number without spaces or special characters)
  const phoneNumber = '27832762007'

  // Pre-filled message
  const message = encodeURIComponent('Hi! I\'m visiting from your website and would like to know more about your conveyancing services.')

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="WhatsApp"
    >
      <div className="relative">
        {/* Simple WhatsApp Button */}
        <div className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg flex items-center justify-center transition-colors duration-200">
          <MessageCircle size={28} className="text-white" />
        </div>

        {/* Simple Tooltip */}
        {isHovered && (
          <div className="absolute right-16 top-1/2 -translate-y-1/2 pointer-events-none">
            <div className="bg-gray-900 text-white px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap text-sm">
              WhatsApp
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45 w-2 h-2 bg-gray-900" />
            </div>
          </div>
        )}
      </div>
    </a>
  )
}
