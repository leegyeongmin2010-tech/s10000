import { useRef } from 'react'
import * as THREE from 'three'

function Track() {
  const trackRef = useRef<THREE.Group>(null)

  return (
    <group ref={trackRef}>
      {/* Track surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 150]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>

      {/* Track boundaries - left */}
      <mesh position={[-15, 0.5, 0]} receiveShadow>
        <boxGeometry args={[0.5, 1, 150]} />
        <meshStandardMaterial color="#FF0000" />
      </mesh>

      {/* Track boundaries - right */}
      <mesh position={[15, 0.5, 0]} receiveShadow>
        <boxGeometry args={[0.5, 1, 150]} />
        <meshStandardMaterial color="#FF0000" />
      </mesh>

      {/* Grass area left */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, -0.01, 0]} receiveShadow>
        <planeGeometry args={[20, 150]} />
        <meshStandardMaterial color="#2d5016" roughness={0.9} />
      </mesh>

      {/* Grass area right */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[25, -0.01, 0]} receiveShadow>
        <planeGeometry args={[20, 150]} />
        <meshStandardMaterial color="#2d5016" roughness={0.9} />
      </mesh>
    </group>
  )
}

export default Track
