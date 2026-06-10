import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import type { BuildingData } from '../types/city'

interface BuildingsProps {
  buildings: BuildingData[]
}

export function Buildings({ buildings }: BuildingsProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const windowMeshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const windowDummy = useMemo(() => new THREE.Object3D(), [])
  const { invalidate } = useThree()

  const count = buildings.length

  useEffect(() => {
    if (!meshRef.current || !windowMeshRef.current) return

    const mesh = meshRef.current
    const windowMesh = windowMeshRef.current

    for (let i = 0; i < count; i++) {
      const b = buildings[i]
      if (!b) continue

      dummy.position.set(b.position[0], b.position[1], b.position[2])
      dummy.scale.set(b.width, b.height, b.depth)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)

      const color = new THREE.Color(b.color)
      mesh.setColorAt(i, color)

      const windowHeight = b.height * 0.9
      const windowOffset = b.height * 0.03

      windowDummy.position.set(
        b.position[0],
        windowHeight / 2 + windowOffset,
        b.position[2],
      )
      windowDummy.scale.set(
        b.width * 0.92,
        windowHeight,
        b.depth * 0.92,
      )
      windowDummy.updateMatrix()
      windowMesh.setMatrixAt(i, windowDummy.matrix)

      const emissive =
        b.windowLights && b.emissiveColor
          ? new THREE.Color(b.emissiveColor)
          : new THREE.Color(0x000000)
      windowMesh.setColorAt(i, emissive)
    }

    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    windowMesh.instanceMatrix.needsUpdate = true
    if (windowMesh.instanceColor) windowMesh.instanceColor.needsUpdate = true

    mesh.computeBoundingSphere()
    windowMesh.computeBoundingSphere()
    invalidate()
  }, [buildings, count, dummy, windowDummy, invalidate])

  useFrame((state) => {
    if (windowMeshRef.current) {
      const time = state.clock.getElapsedTime()
      const material = windowMeshRef.current.material as THREE.MeshStandardMaterial
      const pulse = 0.7 + Math.sin(time * 0.8) * 0.3
      material.emissiveIntensity = pulse
    }
  })

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          metalness={0.45}
          roughness={0.55}
          toneMapped={false}
        />
      </instancedMesh>
      <instancedMesh ref={windowMeshRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          emissive={0xffffff}
          emissiveIntensity={1}
          transparent
          opacity={0.55}
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  )
}
