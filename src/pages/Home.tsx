import { CityScene } from '@/components/CityScene'
import { ControlPanel } from '@/components/ControlPanel'
import { Toolbar } from '@/components/Toolbar'

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden bg-[#0a0e1a] relative">
      <div className="absolute inset-0">
        <CityScene />
      </div>

      <Toolbar />
      <ControlPanel />

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40
        flex items-center gap-6 px-6 py-3 rounded-full
        bg-gray-900/70 backdrop-blur-md border border-gray-700/50"
      >
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <kbd className="px-2 py-0.5 bg-gray-700/60 rounded text-cyan-300 font-mono">拖动</kbd>
          <span>旋转视角</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <kbd className="px-2 py-0.5 bg-gray-700/60 rounded text-cyan-300 font-mono">滚轮</kbd>
          <span>缩放</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <kbd className="px-2 py-0.5 bg-gray-700/60 rounded text-cyan-300 font-mono">右键</kbd>
          <span>平移</span>
        </div>
      </div>
    </div>
  )
}
