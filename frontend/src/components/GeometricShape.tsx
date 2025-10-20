import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

export const GeometricShape = () => {
  const meshRef = useRef<Mesh>(null)

  const geometries = useMemo(() => ({
    dodecahedron: [1, 0],
    octahedron: [1, 0],
    icosahedron: [1, 0],
    tetrahedron: [1, 0]
  }), [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.05
      meshRef.current.rotation.y += 0.002
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.025
    }
  })

  return (
    <group>
      <mesh ref={meshRef} scale={1.5}>
        <dodecahedronGeometry args={geometries.dodecahedron} />
        <meshStandardMaterial
          color="#f59e0b"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      <mesh position={[1.5, 0.8, -0.8]} scale={0.4}>
        <octahedronGeometry args={geometries.octahedron} />
        <meshStandardMaterial
          color="#fbbf24"
          metalness={0.7}
          roughness={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      <mesh position={[-1.5, -0.8, 0.8]} scale={0.3}>
        <icosahedronGeometry args={geometries.icosahedron} />
        <meshStandardMaterial
          color="#fcd34d"
          metalness={0.6}
          roughness={0.4}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  )
}