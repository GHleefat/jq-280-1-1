import type { BuildingStyle } from '../types/city'
import { STYLE_LABELS } from '../types/city'

interface StylePickerProps {
  value: BuildingStyle
  onChange: (style: BuildingStyle) => void
}

const STYLE_PREVIEWS: Record<BuildingStyle, { bg: string; accent: string }> = {
  glass: { bg: 'linear-gradient(135deg, #1a2a4a, #335a8a)', accent: '#88ccff' },
  brick: { bg: 'linear-gradient(135deg, #5c3326, #995a40)', accent: '#ffcc88' },
  concrete: { bg: 'linear-gradient(135deg, #4f4f4f, #888888)', accent: '#ffffff' },
  mixed: { bg: 'linear-gradient(135deg, #1a2a4a, #5c3326, #4f4f4f)', accent: '#00f0ff' },
  cyberpunk: { bg: 'linear-gradient(135deg, #0a0a1a, #1a0a2e)', accent: '#ff00aa' },
}

const STYLES: BuildingStyle[] = ['glass', 'brick', 'concrete', 'mixed', 'cyberpunk']

export function StylePicker({ value, onChange }: StylePickerProps) {
  return (
    <div className="mb-5">
      <label className="block text-xs font-medium text-gray-300 tracking-wider uppercase mb-3">
        建筑风格
      </label>
      <div className="grid grid-cols-2 gap-2">
        {STYLES.map((style) => {
          const isActive = value === style
          const preview = STYLE_PREVIEWS[style]
          return (
            <button
              key={style}
              onClick={() => onChange(style)}
              className={`
                relative overflow-hidden rounded-md p-3 transition-all duration-200
                border text-left
                ${isActive
                  ? 'border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                  : 'border-gray-700 hover:border-gray-500'
                }
                bg-gray-900/80 backdrop-blur-sm
                hover:scale-[1.02] active:scale-[0.98]
              `}
            >
              <div
                className="w-full h-8 rounded mb-2"
                style={{ background: preview.bg }}
              >
                <div
                  className="w-2 h-2 rounded-full mt-2 ml-2"
                  style={{ backgroundColor: preview.accent, boxShadow: `0 0 8px ${preview.accent}` }}
                />
              </div>
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-cyan-400' : 'text-gray-300'
                }`}
              >
                {STYLE_LABELS[style]}
              </span>
              {isActive && (
                <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(0,240,255,0.8)]" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
