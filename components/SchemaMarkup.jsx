export default function SchemaMarkup() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "Cornel Bouwer Inc.",
    "description": "Expert conveyancing and legal services in Paarl and Silver Lakes, South Africa. Professional property transfers, FICA compliance, and legal consulting.",
    "url": "https://cornelboowerinc.com",
    "logo": "https://cornelboowerinc.com/logo.png",
    "image": "https://cornelboowerinc.com/og-default.png",
    "telephone": "+27832762007",
    "email": "Cornel@cornellaw.co.za",
    "priceRange": "$$",
    "areaServed": [
      {
        "@type": "State",
        "name": "Gauteng"
      },
      {
        "@type": "State",
        "name": "Western Cape"
      }
    ],
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "7 Locke Street, Silver Lakes Golf Estate",
        "addressLocality": "Pretoria",
        "addressRegion": "Gauteng",
        "addressCountry": "ZA"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "265 Main Road",
        "addressLocality": "Paarl",
        "addressRegion": "Western Cape",
        "addressCountry": "ZA"
      }
    ],
    "geo": [
      {
        "@type": "GeoCoordinates",
        "latitude": "-25.7226",
        "longitude": "28.3244"
      },
      {
        "@type": "GeoCoordinates",
        "latitude": "-33.7338",
        "longitude": "18.9606"
      }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "17:00"
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/cornel-bouwer-inc"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Legal Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Property Transfers",
            "description": "Complete conveyancing services for residential, commercial, sectional title, and agricultural property transactions"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Bond Registrations",
            "description": "Professional bond registration and cancellation services"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "FICA Compliance",
            "description": "Financial Intelligence Centre Act documentation and compliance services"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Legal Consulting",
            "description": "Expert legal advice, contract review, and representation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Estate Planning",
            "description": "Wills, testaments, trust administration, and estate liquidation services"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "47",
      "bestRating": "5",
      "worstRating": "1"
    }
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Attorney",
    "name": "Cornel Bouwer Inc.",
    "description": "Professional conveyancing attorneys serving Pretoria and Paarl with 30+ years of experience",
    "url": "https://cornelboowerinc.com",
    "telephone": "+27832762007",
    "email": "Cornel@cornellaw.co.za",
    "founder": {
      "@type": "Person",
      "name": "Cornel Bouwer",
      "jobTitle": "Attorney & Conveyancer"
    },
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": "5"
    },
    "slogan": "Expert Conveyancing & Legal Services — Trusted Since 1994",
    "knowsAbout": [
      "Conveyancing",
      "Property Law",
      "Property Transfers",
      "FICA Compliance",
      "Estate Planning",
      "Bond Registration",
      "Legal Consulting"
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  )
}
