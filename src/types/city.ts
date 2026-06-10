export type BuildingStyle = 'glass' | 'brick' | 'concrete' | 'mixed' | 'cyberpunk'

export interface CityParams {
  density: number
  maxHeight: number
  minHeight: number
  style: BuildingStyle
  roadWidth: number
  gridSize: number
  seed: number
}

export interface BuildingData {
  id: string
  position: [number, number, number]
  width: number
  depth: number
  height: number
  color: string
  style: BuildingStyle
  windowLights: boolean
  emissiveColor?: string
  emissiveIntensity?: number
}

export const DEFAULT_PARAMS: CityParams = {
  density: 65,
  maxHeight: 120,
  minHeight: 8,
  style: 'mixed',
  roadWidth: 4,
  gridSize: 12,
  seed: 42,
}

export const STYLE_LABELS: Record<BuildingStyle, string> = {
  glass: '玻璃幕墙',
  brick: '砖墙',
  concrete: '混凝土',
  mixed: '混合风格',
  cyberpunk: '赛博朋克',
}
