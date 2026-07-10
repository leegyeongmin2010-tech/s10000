import { useRef } from 'react'
import * as THREE from 'three'

function Environment() {
  return (
    <>
      {/* Sky */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[500, 64, 64]} />
        <meshBasicMaterial
          color="#1a1a2e"
          side={THREE.BackSide}
        />
      </mesh>

      {/* Distant scenery */}
      <mesh position={[0, 5, -100]}>
        <boxGeometry args={[200, 50, 10]} />
        <meshStandardMaterial color="#0f3460" roughness={0.8} />
      </mesh>
    </>
  )
}

export default Environment
