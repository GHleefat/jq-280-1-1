import { useEffect } from 'react'
import { useScreenshot } from '../hooks/useScreenshot'

export function ScreenshotButton() {
  const { takeScreenshot } = useScreenshot()

  useEffect(() => {
    ;(window as unknown as { __takeScreenshot?: () => void }).__takeScreenshot =
      takeScreenshot
    return () => {
      delete (window as unknown as { __takeScreenshot?: () => void }).__takeScreenshot
    }
  }, [takeScreenshot])

  return null
}
