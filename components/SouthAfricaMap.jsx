'use client'

export default function SouthAfricaMap({ stats }) {
  const gautengTransfers = stats?.propertiesPerProvince?.Gauteng || 469
  const westernCapeTransfers = stats?.propertiesPerProvince?.['Western Cape'] || 2

  return (
    <div className="relative w-full max-w-4xl mx-auto py-12">
      {/* SVG Map */}
      <svg
        viewBox="0 0 800 600"
        className="w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background */}
        <rect width="800" height="600" fill="#F0F9F8" />

        {/* Simplified South Africa outline with provinces */}
        {/* Western Cape - Bottom Left */}
        <path
          d="M 50 450 L 150 480 L 220 420 L 180 350 L 100 320 L 50 380 Z"
          fill="#99CCCC"
          fillOpacity="0.4"
          stroke="#326766"
          strokeWidth="2"
          className="transition-all duration-300 hover:fill-opacity-60"
          style={{ filter: 'drop-shadow(0 0 10px rgba(153, 204, 204, 0.3))' }}
        />

        {/* Eastern Cape */}
        <path
          d="M 220 420 L 300 450 L 400 480 L 450 440 L 420 380 L 350 360 L 280 380 L 220 420 Z"
          fill="#CDCDCC"
          fillOpacity="0.2"
          stroke="#326766"
          strokeWidth="2"
        />

        {/* Northern Cape */}
        <path
          d="M 100 320 L 180 350 L 280 280 L 320 200 L 280 150 L 180 180 L 120 250 L 100 320 Z"
          fill="#CDCDCC"
          fillOpacity="0.2"
          stroke="#326766"
          strokeWidth="2"
        />

        {/* Free State */}
        <path
          d="M 280 280 L 350 260 L 400 220 L 420 180 L 380 140 L 320 200 L 280 280 Z"
          fill="#CDCDCC"
          fillOpacity="0.2"
          stroke="#326766"
          strokeWidth="2"
        />

        {/* KwaZulu-Natal */}
        <path
          d="M 450 440 L 520 400 L 550 340 L 530 280 L 480 250 L 420 280 L 420 380 L 450 440 Z"
          fill="#CDCDCC"
          fillOpacity="0.2"
          stroke="#326766"
          strokeWidth="2"
        />

        {/* Gauteng - Small but prominent */}
        <circle
          cx="420"
          cy="200"
          r="40"
          fill="#326766"
          fillOpacity="0.5"
          stroke="#326766"
          strokeWidth="3"
          className="transition-all duration-300 hover:fill-opacity-70"
          style={{ filter: 'drop-shadow(0 0 15px rgba(50, 103, 102, 0.5))' }}
        />

        {/* Mpumalanga */}
        <path
          d="M 420 180 L 480 160 L 520 200 L 530 280 L 480 250 L 420 220 L 420 180 Z"
          fill="#CDCDCC"
          fillOpacity="0.2"
          stroke="#326766"
          strokeWidth="2"
        />

        {/* Limpopo */}
        <path
          d="M 380 140 L 420 180 L 480 160 L 540 120 L 560 60 L 480 50 L 400 80 L 380 140 Z"
          fill="#CDCDCC"
          fillOpacity="0.2"
          stroke="#326766"
          strokeWidth="2"
        />

        {/* North West */}
        <path
          d="M 280 150 L 320 200 L 380 140 L 400 80 L 340 60 L 280 100 L 280 150 Z"
          fill="#CDCDCC"
          fillOpacity="0.2"
          stroke="#326766"
          strokeWidth="2"
        />

        {/* Labels - Gauteng */}
        <g>
          <rect
            x="460"
            y="180"
            width="200"
            height="50"
            fill="white"
            fillOpacity="0.95"
            rx="8"
            className="shadow-soft"
          />
          <text
            x="560"
            y="200"
            textAnchor="middle"
            className="font-serif font-bold text-lg"
            fill="#326766"
          >
            Gauteng
          </text>
          <text
            x="560"
            y="220"
            textAnchor="middle"
            className="font-sans text-sm"
            fill="#666"
          >
            {gautengTransfers} Transfers
          </text>
        </g>

        {/* Labels - Western Cape */}
        <g>
          <rect
            x="50"
            y="480"
            width="220"
            height="50"
            fill="white"
            fillOpacity="0.95"
            rx="8"
            className="shadow-soft"
          />
          <text
            x="160"
            y="500"
            textAnchor="middle"
            className="font-serif font-bold text-lg"
            fill="#99CCCC"
          >
            Western Cape
          </text>
          <text
            x="160"
            y="520"
            textAnchor="middle"
            className="font-sans text-sm"
            fill="#666"
          >
            {westernCapeTransfers} Transfers
          </text>
        </g>

        {/* Title */}
        <text
          x="400"
          y="40"
          textAnchor="middle"
          className="font-serif font-bold text-2xl"
          fill="#326766"
        >
          Our Reach Across South Africa
        </text>
      </svg>

      {/* Legend */}
      <div className="flex items-center justify-center gap-8 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-cb_primary opacity-50"></div>
          <span className="text-sm font-semibold text-gray-600">Primary Region (Gauteng)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-cb_accent opacity-40"></div>
          <span className="text-sm font-semibold text-gray-600">Secondary Region (Western Cape)</span>
        </div>
      </div>
    </div>
  )
}
