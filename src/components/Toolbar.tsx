import { Camera, Shuffle, Building2 } from 'lucide-react'
import { useCityStore } from '../store/useCityStore'

export function Toolbar() {
  const { regenerate } = useCityStore()

  const handleScreenshot = () => {
    const fn = (window as unknown as { __takeScreenshot?: () => void }).__takeScreenshot
    if (fn) fn()
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50
      bg-gradient-to-b from-gray-900/95 via-gray-900/80 to-transparent
      backdrop-blur-md px-6 py-4"
    >
      <div className="flex items-center justify-between max-w-full">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Building2 size={28} className="text-cyan-400" />
            <div className="absolute inset-0 text-cyan-400 blur-md opacity-50">
              <Building2 size={28} />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              Skyline<span className="text-cyan-400">Forge</span>
            </h1>
            <p className="text-xs text-gray-400 tracking-wider">
              程序化城市天际线生成器
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={regenerate}
            className="group flex items-center gap-2 px-5 py-2.5 rounded-lg
              bg-gray-800/80 border border-gray-600/50 text-white text-sm font-medium
              hover:border-orange-400/60 hover:bg-gray-800
              transition-all duration-200 active:scale-95"
          >
            <Shuffle size={16} className="text-orange-400 group-hover:rotate-180 transition-transform duration-500" />
            随机生成
          </button>

          <button
            onClick={handleScreenshot}
            className="group flex items-center gap-2 px-5 py-2.5 rounded-lg
              bg-gradient-to-r from-cyan-600/30 to-cyan-500/20
              border border-cyan-400/40 text-white text-sm font-medium
              hover:border-cyan-300 hover:from-cyan-500/40 hover:to-cyan-400/30
              hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]
              transition-all duration-200 active:scale-95"
          >
            <Camera size={16} className="text-cyan-300" />
            导出截图
          </button>
        </div>
      </div>
    </header>
  )
}
