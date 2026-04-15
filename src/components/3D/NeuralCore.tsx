import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'
import { useMousePosition } from '../../hooks/useMousePosition'

interface NeuralCoreProps {
  scrollProgress: number
}

export const NeuralCore: React.FC<NeuralCoreProps> = ({ scrollProgress }) => {
  const pointsRef = useRef<THREE.Points>(null!)
  const mouse = useMousePosition()
  
  // Generate random points in a sphere
  const particlesCount = 2000
  const positions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3)
    for (let i = 0; i < particlesCount; i++) {
      const theta = THREE.MathUtils.randFloatSpread(360) 
      const phi = THREE.MathUtils.randFloatSpread(360) 
      const distance = 1.5 + Math.random() * 0.5
      
      pos[i * 3] = distance * Math.sin(theta) * Math.cos(phi)
      pos[i * 3 + 1] = distance * Math.sin(theta) * Math.sin(phi)
      pos[i * 3 + 2] = distance * Math.cos(theta)
    }
    return pos
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    if (pointsRef.current) {
      // Rotation based on scroll and time
      pointsRef.current.rotation.y = time * 0.1 + scrollProgress * 5
      pointsRef.current.rotation.x = time * 0.05
      
      // Follow mouse subtly
      pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, mouse.x * 0.5, 0.1)
      pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, mouse.y * 0.5, 0.1)
    }
  })

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
          <PointMaterial
            transparent
            color="#00f3ff"
            size={0.015}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Points>
        
        {/* Secondary layer for depth */}
        <Points positions={positions.slice().reverse()} stride={3} frustumCulled={false}>
          <PointMaterial
            transparent
            color="#7000ff"
            size={0.01}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.4}
          />
        </Points>
      </Float>
      
      {/* Central Glow */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial 
          color="#00f3ff" 
          emissive="#00f3ff" 
          emissiveIntensity={2} 
          transparent 
          opacity={0.1} 
        />
      </mesh>
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
    </group>
  )
}
