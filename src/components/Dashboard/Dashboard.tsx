import { useState } from 'react'
import { usePhysicsStore } from '../../store/physicsStore'
import { motion } from 'framer-motion'
import SpeedGauge from './SpeedGauge'
import RPMGauge from './RPMGauge'
import TelemetryDisplay from './TelemetryDisplay'

function Dashboard() {
  const {
    isSimulating,
    toggleSimulation,
    speed,
    rpm,
    gear,
    throttle,
    brake,
    dragForce,
    downforceForce,
    gForce,
  } = usePhysicsStore()

  return (
    <div className="absolute inset-0 pointer-events-auto flex flex-col justify-between p-6">
      {/* Top Controls */}
      <motion.div
        className="glass rounded-lg p-4 w-fit"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={toggleSimulation}
          className={`px-6 py-2 rounded font-semibold transition-all ${
            isSimulating
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-green-600 hover:bg-green-700'
          } text-white`}
        >
          {isSimulating ? 'STOP' : 'START'}
        </button>
      </motion.div>

      {/* Center HUD */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="flex gap-8">
          <SpeedGauge speed={speed} />
          <RPMGauge rpm={rpm} gear={gear} />
        </div>
      </motion.div>

      {/* Bottom Left - Telemetry */}
      <motion.div
        className="glass rounded-lg p-4 w-64 text-sm font-mono"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-400">Speed:</span>
            <span className="text-f1-accent">{speed.toFixed(1)} km/h</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">RPM:</span>
            <span className="text-f1-accent">{rpm.toFixed(0)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Gear:</span>
            <span className="text-f1-accent">{gear}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Throttle:</span>
            <span className="text-f1-accent">{(throttle * 100).toFixed(0)}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Brake:</span>
            <span className="text-f1-accent">{(brake * 100).toFixed(0)}%</span>
          </div>
        </div>
      </motion.div>

      {/* Bottom Right - Forces */}
      <motion.div
        className="glass rounded-lg p-4 w-64 text-sm font-mono"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ marginLeft: 'auto' }}
      >
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-400">Drag:</span>
            <span className="text-f1-accent">{dragForce.toFixed(2)} N</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Downforce:</span>
            <span className="text-f1-accent">{downforceForce.toFixed(2)} N</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">G-Force:</span>
            <span className="text-f1-accent">{gForce.toFixed(2)} G</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard
