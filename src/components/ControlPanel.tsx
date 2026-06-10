import { useCallback, useState } from 'react'
import { Settings, ChevronLeft, ChevronRight } from 'lucide-react'
import { SliderControl } from './SliderControl'
import { StylePicker } from './StylePicker'
import { useCityStore } from '../store/useCityStore'
import type { BuildingStyle } from '../types/city'

export function ControlPanel() {
  const { params, setParams, buildings } = useCityStore()
  const [collapsed, setCollapsed] = useState(false)

  const handleDensity = useCallback(
    (v: number) => setParams({ density: v }),
    [setParams],
  )
  const handleMaxHeight = useCallback(
    (v: number) => setParams({ maxHeight: v }),
    [setParams],
  )
  const handleMinHeight = useCallback(
    (v: number) => setParams({ minHeight: v }),
    [setParams],
  )
  const handleRoadWidth = useCallback(
    (v: number) => setParams({ roadWidth: v }),
    [setParams],
  )
  const handleGridSize = useCallback(
    (v: number) => setParams({ gridSize: v }),
    [setParams],
  )
  const handleStyle = useCallback(
    (style: BuildingStyle) => setParams({ style }),
    [setParams],
  )

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-50
          bg-gray-900/90 backdrop-blur-md border border-r border-cyan-500/30
          p-3 rounded-r-lg text-cyan-400 hover:text-cyan-300
          transition-all duration-200 hover:pl-4"
      >
        <ChevronRight size={20} />
      </button>
    )
  }

  return (
    <div className="fixed left-4 top-20 bottom-20 w-80 z-40
      bg-gray-900/85 backdrop-blur-xl rounded-xl
      border border-cyan-500/20 shadow-2xl
      flex flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-4
        border-b border-gray-700/50 bg-gradient-to-r from-gray-900 to-gray-800/50"
      >
        <div className="flex items-center gap-2">
          <Settings size={18} className="text-cyan-400" />
          <h2 className="text-sm font-semibold text-white tracking-wide">
            参数控制
          </h2>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="text-gray-400 hover:text-cyan-400 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-2
        scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-cyan-500/50"
      >
        <StylePicker value={params.style} onChange={handleStyle} />

        <SliderControl
          label="建筑密度"
          value={params.density}
          min={10}
          max={100}
          unit="%"
          onChange={handleDensity}
        />

        <SliderControl
          label="最高高度"
          value={params.maxHeight}
          min={30}
          max={300}
          unit="m"
          onChange={handleMaxHeight}
        />

        <SliderControl
          label="最低高度"
          value={params.minHeight}
          min={3}
          max={50}
          unit="m"
          onChange={handleMinHeight}
        />

        <SliderControl
          label="街区规模"
          value={params.gridSize}
          min={4}
          max={20}
          unit="×"
          onChange={handleGridSize}
        />

        <SliderControl
          label="道路宽度"
          value={params.roadWidth}
          min={1}
          max={12}
          unit="m"
          onChange={handleRoadWidth}
        />
      </div>

      <div className="px-5 py-3 border-t border-gray-700/50 bg-gray-900/50">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">建筑数量</span>
          <span className="font-mono text-cyan-400">{buildings.length} 栋</span>
        </div>
        <div className="flex justify-between text-xs mt-1">
          <span className="text-gray-500">随机种子</span>
          <span className="font-mono text-orange-400">#{params.seed}</span>
        </div>
      </div>
    </div>
  )
}
