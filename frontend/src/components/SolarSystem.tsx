import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import Planet from './Planet'

const SolarSystem = () => {
  const systemRef = useRef<Group>(null)

  useFrame(() => {
    if (systemRef.current) {
      systemRef.current.rotation.y += 0.002
    }
  })

  return (
    <group ref={systemRef}>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={1} color="#fbbf24" />
      
      <Planet
        type="earth"
        position={[3, 0, 0]}
        scale={0.8}
        rotationSpeed={0.02}
      />
      
      <Planet
        type="mars"
        position={[5, 1, -2]}
        scale={0.6}
        rotationSpeed={0.015}
      />
      
      <Planet
        type="jupiter"
        position={[-4, -1, 1]}
        scale={1.2}
        rotationSpeed={0.008}
      />
      
      <Planet
        type="saturn"
        position={[-6, 2, -1]}
        scale={1.0}
        rotationSpeed={0.006}
      />
      
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>
      
      {[...Array(100)].map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
          ]}
        >
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  )
}

export default SolarSystem