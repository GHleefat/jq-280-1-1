import type { BuildingStyle } from '../types/city'
import { SeededRandom } from './noise'

interface PaletteConfig {
  baseColors: string[]
  emissiveColors: string[]
  metalness: [number, number]
  roughness: [number, number]
  emissiveIntensity: [number, number]
  windowLightChance: number
}

const STYLE_PALETTES: Record<Exclude<BuildingStyle, 'mixed'>, PaletteConfig> = {
  glass: {
    baseColors: ['#1a2a4a', '#243b5e', '#2d4a6e', '#1f3a5c', '#2a4f7a', '#335a8a'],
    emissiveColors: ['#88ccff', '#66aaff', '#4488ff', '#aaddff'],
    metalness: [0.7, 0.95],
    roughness: [0.05, 0.2],
    emissiveIntensity: [0.3, 0.8],
    windowLightChance: 0.7,
  },
  brick: {
    baseColors: ['#6b3a2a', '#7a4230', '#8c4a36', '#5c3326', '#995a40', '#a0624a'],
    emissiveColors: ['#ffcc88', '#ffbb66', '#ffeeaa', '#ffdd99'],
    metalness: [0.02, 0.1],
    roughness: [0.75, 0.95],
    emissiveIntensity: [0.4, 0.9],
    windowLightChance: 0.6,
  },
  concrete: {
    baseColors: ['#6b6b6b', '#7a7a7a', '#5c5c5c', '#888888', '#4f4f4f', '#808080'],
    emissiveColors: ['#ffffff', '#eeeeee', '#ffffee', '#dddddd'],
    metalness: [0.05, 0.2],
    roughness: [0.6, 0.9],
    emissiveIntensity: [0.2, 0.6],
    windowLightChance: 0.5,
  },
  cyberpunk: {
    baseColors: ['#0a0a1a', '#0d0d2b', '#121230', '#080820', '#1a0a2e', '#0a1a2e'],
    emissiveColors: ['#ff00aa', '#00ffff', '#ff6600', '#ffff00', '#ff0066', '#66ff00', '#aa00ff'],
    metalness: [0.5, 0.9],
    roughness: [0.1, 0.4],
    emissiveIntensity: [1.2, 2.5],
    windowLightChance: 0.9,
  },
}

export function getStylePalette(style: BuildingStyle, seed: number): PaletteConfig {
  if (style === 'mixed') {
    const rand = new SeededRandom(seed)
    const styles: Exclude<BuildingStyle, 'mixed'>[] = ['glass', 'brick', 'concrete', 'cyberpunk']
    const picked = rand.pick(styles)
    return STYLE_PALETTES[picked]
  }
  return STYLE_PALETTES[style]
}

export function pickBuildingStyle(
  targetStyle: BuildingStyle,
  rand: SeededRandom,
): Exclude<BuildingStyle, 'mixed'> {
  if (targetStyle === 'mixed') {
    const styles: Exclude<BuildingStyle, 'mixed'>[] = ['glass', 'brick', 'concrete', 'cyberpunk']
    const weights = [0.35, 0.25, 0.25, 0.15]
    const r = rand.next()
    let cumulative = 0
    for (let i = 0; i < styles.length; i++) {
      cumulative += weights[i]
      if (r < cumulative) return styles[i]
    }
    return 'glass'
  }
  return targetStyle
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 }
}
