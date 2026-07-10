import { usePhysicsStore } from '../../store/physicsStore'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useState } from 'react'

function TelemetryPanel() {
  const { speed, throttle, brake } = usePhysicsStore()
  const [data, setData] = useState<any[]>([])

  return (
    <motion.div
      className="absolute bottom-6 right-6 glass rounded-lg p-4 w-96"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <h3 className="text-f1-accent font-bold mb-4 text-sm">LIVE TELEMETRY</h3>

      <div className="h-40 bg-f1-dark rounded p-2 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={[{ time: 0, speed: speed }]}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0,0,0,0.8)',
                border: '1px solid rgba(0,212,255,0.5)',
              }}
            />
            <Line
              type="monotone"
              dataKey="speed"
              stroke="#00d4ff"
              dot={false}
              animationDuration={0}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="glass p-2 rounded">
          <p className="text-gray-400 mb-1">Throttle</p>
          <div className="w-full bg-f1-gray rounded h-2">
            <div
              className="bg-green-500 h-full rounded transition-all"
              style={{ width: `${throttle * 100}%` }}
            />
          </div>
        </div>
        <div className="glass p-2 rounded">
          <p className="text-gray-400 mb-1">Brake</p>
          <div className="w-full bg-f1-gray rounded h-2">
            <div
              className="bg-red-500 h-full rounded transition-all"
              style={{ width: `${brake * 100}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default TelemetryPanel
