import { motion } from 'framer-motion'

interface RPMGaugeProps {
  rpm: number
  gear: number
}

function RPMGauge({ rpm, gear }: RPMGaugeProps) {
  const maxRPM = 15000
  const angle = (rpm / maxRPM) * 240 - 120
  const redlineStart = (0.85 * maxRPM) / maxRPM

  return (
    <div className="relative w-48 h-48">
      <svg className="w-full h-full" viewBox="0 0 200 200">
        {/* Gauge background */}
        <circle cx="100" cy="100" r="95" fill="rgba(0, 0, 0, 0.5)" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" />

        {/* Green zone */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="#00ff00"
          strokeWidth="3"
          strokeDasharray={`${(redlineStart * 445).toFixed(0)} 445`}
          opacity="0.5"
          transform="rotate(-120 100 100)"
        />

        {/* Red zone */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="#ff0000"
          strokeWidth="3"
          strokeDasharray={`${((1 - redlineStart) * 445).toFixed(0)} 445`}
          strokeDashoffset={`-${(redlineStart * 445).toFixed(0)}`}
          opacity="0.5"
          transform="rotate(-120 100 100)"
        />

        {/* RPM text */}
        <text x="100" y="90" textAnchor="middle" fontSize="24" fill="#00d4ff" fontWeight="bold">
          {(rpm / 1000).toFixed(1)}
        </text>
        <text x="100" y="110" textAnchor="middle" fontSize="12" fill="#999">
          K RPM
        </text>

        {/* Gear */}
        <text x="100" y="135" textAnchor="middle" fontSize="16" fill="#fff" fontWeight="bold">
          {gear}
        </text>
      </svg>

      {/* Needle */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-1 h-24 bg-gradient-to-t from-f1-accent to-transparent origin-bottom"
        animate={{ rotate: angle }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      />
    </div>
  )
}

export default RPMGauge
