import { useMemo } from 'react'
import { useCityStore } from '../store/useCityStore'

export function Ground() {
  const { params } = useCityStore()

  const { size, roads } = useMemo(() => {
    const totalSize = params.gridSize * 20
    const blockSize = 20
    const half = totalSize / 2
    const roadWidth = params.roadWidth

    const roadMeshes: Array<{
      position: [number, number, number]
      rotationY: number
      scale: [number, number, number]
    }> = []

    for (let i = 0; i <= params.gridSize; i++) {
      const pos = -half + i * blockSize
      roadMeshes.push({
        position: [0, 0.02, pos],
        rotationY: 0,
        scale: [totalSize, 0.04, roadWidth],
      })
      roadMeshes.push({
        position: [pos, 0.02, 0],
        rotationY: Math.PI / 2,
        scale: [totalSize, 0.04, roadWidth],
      })
    }

    return { size: totalSize, roads: roadMeshes }
  }, [params.gridSize, params.roadWidth])

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[size + 40, size + 40]} />
        <meshStandardMaterial color="#0d1117" roughness={0.9} metalness={0.1} />
      </mesh>

      {roads.map((road, i) => (
        <mesh
          key={i}
          position={road.position}
          rotation={[0, road.rotationY, 0]}
          scale={road.scale}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#1a1f2e" roughness={0.8} metalness={0.2} />
        </mesh>
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[size + 30, size + 30]} />
        <meshStandardMaterial color="#0a0e1a" roughness={1} metalness={0} />
      </mesh>
    </group>
  )
}
