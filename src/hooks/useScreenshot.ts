import { useCallback } from 'react'
import { useThree } from '@react-three/fiber'

export function useScreenshot() {
  const { gl, scene, camera } = useThree()

  const takeScreenshot = useCallback(
    (filename = `city-${Date.now()}.png`) => {
      gl.render(scene, camera)
      const dataURL = gl.domElement.toDataURL('image/png')

      const link = document.createElement('a')
      link.download = filename
      link.href = dataURL
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },
    [gl, scene, camera],
  )

  return { takeScreenshot }
}
