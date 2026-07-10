import { usePhysicsStore } from '../../store/physicsStore'
import { motion } from 'framer-motion'

function TelemetryDisplay() {
  const {
    tireTemperature,
    tirePressure,
    engineTemperature,
    brakeTemperature,
    batteryLevel,
    fuelLevel,
    rideHeight,
    frontWingAngle,
    rearWingAngle,
  } = usePhysicsStore()

  return (
    <motion.div
      className="absolute bottom-24 left-6 glass rounded-lg p-4 max-w-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-f1-accent font-bold mb-4">TELEMETRY</h3>

      <div className="grid grid-cols-2 gap-4 text-xs font-mono">
        {/* Tires */}
        <div>
          <p className="text-gray-400 mb-2">TIRES</p>
          <div className="space-y-1">
            {tireTemperature.map((temp, i) => (
              <div key={i} className="flex justify-between">
                <span className="text-gray-500">{['FL', 'FR', 'RL', 'RR'][i]}:</span>
                <span className={temp > 100 ? 'text-red-500' : 'text-f1-accent'}>
                  {temp.toFixed(0)}°C
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Systems */}
        <div>
          <p className="text-gray-400 mb-2">SYSTEMS</p>
          <div className="space-y-1 text-gray-300">
            <div className="flex justify-between">
              <span>Engine:</span>
              <span>{engineTemperature.toFixed(0)}°C</span>
            </div>
            <div className="flex justify-between">
              <span>Brake:</span>
              <span>{brakeTemperature.toFixed(0)}°C</span>
            </div>
            <div className="flex justify-between">
              <span>Battery:</span>
              <span>{batteryLevel.toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span>Fuel:</span>
              <span>{fuelLevel.toFixed(1)}L</span>
            </div>
          </div>
        </div>
      </div>

      {/* Setup */}
      <div className="mt-4 pt-4 border-t border-gray-600 text-xs">
        <p className="text-gray-400 mb-2">SETUP</p>
        <div className="space-y-1 text-gray-300">
          <div className="flex justify-between">
            <span>Ride Height:</span>
            <span>{rideHeight.toFixed(3)} m</span>
          </div>
          <div className="flex justify-between">
            <span>Front Wing:</span>
            <span>{frontWingAngle.toFixed(1)}°</span>
          </div>
          <div className="flex justify-between">
            <span>Rear Wing:</span>
            <span>{rearWingAngle.toFixed(1)}°</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default TelemetryDisplay
