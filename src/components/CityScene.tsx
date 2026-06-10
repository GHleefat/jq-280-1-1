import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import { Sky } from './Sky'
import { Ground } from './Ground'
import { Buildings } from './Buildings'
import { useCityStore } from '../store/useCityStore'
import { ScreenshotButton } from './ScreenshotButton'

export function CityScene() {
  const { buildings, params } = useCityStore()

  const citySize = params.gridSize * 20
  const cameraDistance = citySize * 1.2

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        camera={{
          position: [cameraDistance, cameraDistance * 0.6, cameraDistance],
          fov: 55,
          near: 0.1,
          far: 2000,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        dpr={[1, 2]}
      >
        <Sky />
        <Ground />
        <Buildings buildings={buildings} />

        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={20}
          maxDistance={citySize * 3}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={Math.PI / 8}
          target={[0, 20, 0]}
        />

        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom
            intensity={0.9}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.85}
            mipmapBlur
            radius={0.6}
          />
        </EffectComposer>

        <ScreenshotButton />
      </Canvas>
    </div>
  )
}
