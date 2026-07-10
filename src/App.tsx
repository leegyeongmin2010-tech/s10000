import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { usePhysicsStore } from './store/physicsStore'
import Simulator from './components/Simulator'
import Dashboard from './components/Dashboard/Dashboard'
import TelemetryPanel from './components/Telemetry/TelemetryPanel'

function App() {
  const isSimulating = usePhysicsStore((state) => state.isSimulating)

  return (
    <div className="w-full h-screen bg-f1-dark flex overflow-hidden">
      {/* 3D Canvas */}
      <div className="flex-1 relative">
        <Canvas
          camera={{
            position: [0, 5, 15],
            fov: 75,
          }}
          shadows
          gl={{
            antialias: true,
            alpha: true,
          }}
        >
          <Suspense fallback={null}>
            <Simulator />
          </Suspense>
        </Canvas>
      </div>

      {/* UI Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dashboard */}
        <Dashboard />

        {/* Telemetry Panel */}
        {isSimulating && <TelemetryPanel />}
      </div>
    </div>
  )
}

export default App
