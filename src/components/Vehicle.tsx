import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { usePhysicsStore } from '../store/physicsStore'
import * as THREE from 'three'

function Vehicle() {
  const groupRef = useRef<THREE.Group>(null)
  const speed = usePhysicsStore((state) => state.speed)
  const steering = usePhysicsStore((state) => state.steering)

  useFrame(() => {
    if (!groupRef.current) return

    // Simple movement along track
    groupRef.current.position.z -= (speed / 3.6) * 0.016 // m/s to scene units
    groupRef.current.rotation.y = steering * 0.5
  })

  return (
    <group ref={groupRef} position={[0, 0.4, 0]} castShadow receiveShadow>
      {/* Main chassis */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.8, 1, 4.5]} />
        <meshStandardMaterial color="#DC0000" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Cockpit */}
      <mesh position={[0, 0.5, -0.5]} castShadow>
        <boxGeometry args={[0.8, 0.6, 1.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Front Wing */}
      <mesh position={[0, 0.3, 2]} castShadow>
        <boxGeometry args={[1.8, 0.3, 0.4]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Rear Wing */}
      <mesh position={[0, 0.5, -2.2]} castShadow>
        <boxGeometry args={[1.6, 0.8, 0.3]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Wheels */}
      {[-0.9, 0.9].map((x) =>
        [-1.2, 1.2].map((z) => (
          <mesh key={`wheel-${x}-${z}`} position={[x, 0.35, z]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.3, 32]} />
            <meshStandardMaterial color="#000" metalness={0.5} roughness={0.3} />
          </mesh>
        ))
      )}
    </group>
  )
}

export default Vehicle
