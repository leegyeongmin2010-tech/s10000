import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

interface SpeedGaugeProps {
  speed: number
}

function SpeedGauge({ speed }: SpeedGaugeProps) {
  const maxSpeed = 370
  const angle = (speed / maxSpeed) * 240 - 120

  return (
    <div className="relative w-48 h-48">
      <svg className="w-full h-full" viewBox="0 0 200 200">
        {/* Gauge background */}
        <circle cx="100" cy="100" r="95" fill="rgba(0, 0, 0, 0.5)" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" />

        {/* Gauge arc */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="rgba(0, 212, 255, 0.2)"
          strokeWidth="2"
          strokeDasharray="223 445"
          transform="rotate(-120 100 100)"
        />

        {/* Tick marks */}
        {Array.from({ length: 25 }).map((_, i) => {
          const angle = (i / 24) * 240 - 120
          const rad = (angle * Math.PI) / 180
          const x1 = 100 + 75 * Math.cos(rad)
          const y1 = 100 + 75 * Math.sin(rad)
          const x2 = 100 + 85 * Math.cos(rad)
          const y2 = 100 + 85 * Math.sin(rad)
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1" />
          )
        })}

        {/* Speed text */}
        <text x="100" y="100" textAnchor="middle" fontSize="32" fill="#00d4ff" fontWeight="bold">
          {speed.toFixed(0)}
        </text>
        <text x="100" y="120" textAnchor="middle" fontSize="12" fill="#999">
          km/h
        </text>
      </svg>

      {/* Needle */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-1 h-24 bg-gradient-to-t from-f1-accent to-transparent origin-bottom"
        style={{
          transform: `translate(-50%, -50%) rotate(${angle}deg)`,
        }}
        animate={{ rotate: angle }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      />
    </div>
  )
}

export default SpeedGauge
