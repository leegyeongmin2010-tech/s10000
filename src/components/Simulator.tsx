import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { usePhysicsStore } from '../store/physicsStore'
import Vehicle from './Vehicle'
import Track from './Track'
import Environment from './Environment'

function Simulator() {
  const isSimulating = usePhysicsStore((state) => state.isSimulating)
  const updatePhysics = usePhysicsStore((state) => state.updatePhysics)
  const lastTimeRef = useRef<number>(Date.now())

  useFrame(() => {
    if (!isSimulating) return

    const now = Date.now()
    const deltaTime = (now - lastTimeRef.current) / 1000 // Convert to seconds
    lastTimeRef.current = now

    updatePhysics(deltaTime)
  })

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[100, 150, 100]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Scene Components */}
      <Track />
      <Environment />
      <Vehicle />
    </>
  )
}

export default Simulator
