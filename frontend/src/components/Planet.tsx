import { useRef, useMemo } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { Mesh, TextureLoader } from 'three'
import { Sphere } from '@react-three/drei'

interface PlanetProps {
  type: 'earth' | 'mars' | 'jupiter' | 'saturn'
  position: [number, number, number]
  scale?: number
  rotationSpeed?: number
}

const Planet = ({ type, position, scale = 1, rotationSpeed = 0.01 }: PlanetProps) => {
  const meshRef = useRef<Mesh>(null)

  const planetColors = {
    earth: '#4ade80',
    mars: '#ef4444',
    jupiter: '#f59e0b',
    saturn: '#fbbf24'
  }

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed
    }
  })

  const planetTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const ctx = canvas.getContext('2d')!
    
    if (type === 'earth') {
      const gradient = ctx.createLinearGradient(0, 0, 512, 256)
      gradient.addColorStop(0, '#1e40af')
      gradient.addColorStop(0.3, '#22c55e')
      gradient.addColorStop(0.7, '#16a34a')
      gradient.addColorStop(1, '#1e40af')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 512, 256)
      
      ctx.fillStyle = '#22c55e'
      for (let i = 0; i < 50; i++) {
        const x = Math.random() * 512
        const y = Math.random() * 256
        const w = Math.random() * 80 + 20
        const h = Math.random() * 40 + 10
        ctx.beginPath()
        ctx.ellipse(x, y, w, h, Math.random() * Math.PI, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (type === 'mars') {
      const gradient = ctx.createRadialGradient(256, 128, 0, 256, 128, 300)
      gradient.addColorStop(0, '#fee2e2')
      gradient.addColorStop(0.5, '#ef4444')
      gradient.addColorStop(1, '#991b1b')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 512, 256)
      
      ctx.fillStyle = '#7f1d1d'
      for (let i = 0; i < 30; i++) {
        const x = Math.random() * 512
        const y = Math.random() * 256
        const r = Math.random() * 15 + 5
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (type === 'jupiter') {
      for (let i = 0; i < 256; i++) {
        const hue = (i / 256) * 60 + 30
        ctx.fillStyle = `hsl(${hue}, 70%, ${50 + Math.sin(i * 0.05) * 20}%)`
        ctx.fillRect(0, i, 512, 2)
      }
    } else if (type === 'saturn') {
      const gradient = ctx.createRadialGradient(256, 128, 0, 256, 128, 200)
      gradient.addColorStop(0, '#fef3c7')
      gradient.addColorStop(0.7, '#fbbf24')
      gradient.addColorStop(1, '#92400e')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 512, 256)
    }
    
    const texture = new TextureLoader().load(canvas.toDataURL())
    return texture
  }, [type])

  return (
    <group position={position}>
      <Sphere ref={meshRef} args={[1, 32, 32]} scale={scale}>
        <meshStandardMaterial 
          map={planetTexture}
          color={planetColors[type]}
          roughness={0.8}
          metalness={0.1}
        />
      </Sphere>
      
      {type === 'saturn' && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 2.2, 32]} />
          <meshBasicMaterial 
            color="#fbbf24" 
            transparent 
            opacity={0.6}
            side={2}
          />
        </mesh>
      )}
      
      <pointLight 
        position={[2, 2, 2]} 
        intensity={0.3} 
        color={planetColors[type]} 
      />
    </group>
  )
}

export default Planet