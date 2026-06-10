import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Sky() {
  const sunRef = useRef<THREE.DirectionalLight>(null)

  useFrame((state) => {
    if (sunRef.current) {
      const t = state.clock.getElapsedTime() * 0.02
      const radius = 400
      sunRef.current.position.x = Math.cos(t) * radius
      sunRef.current.position.y = 200 + Math.sin(t * 0.5) * 50
      sunRef.current.position.z = Math.sin(t) * radius
    }
  })

  return (
    <>
      <color attach="background" args={['#0a0e1a']} />
      <fog attach="fog" args={['#0a0e1a', 100, 500]} />

      <ambientLight intensity={0.35} color="#4a5a8a" />

      <directionalLight
        ref={sunRef}
        intensity={1.2}
        color="#ffb080"
        position={[150, 200, 100]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-300}
        shadow-camera-right={300}
        shadow-camera-top={300}
        shadow-camera-bottom={-300}
        shadow-camera-near={1}
        shadow-camera-far={800}
      />

      <pointLight intensity={0.6} color="#6688ff" position={[-100, 50, -100]} />
      <pointLight intensity={0.4} color="#ff88aa" position={[100, 30, 100]} />
    </>
  )
}
