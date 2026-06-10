import type { BuildingData, BuildingStyle, CityParams } from '../types/city'
import { createNoise2D, fbm, SeededRandom } from '../utils/noise'
import { getStylePalette, pickBuildingStyle } from '../utils/colors'

export function generateCity(params: CityParams): BuildingData[] {
  const buildings: BuildingData[] = []
  const { density, maxHeight, minHeight, style, roadWidth, gridSize, seed } = params

  const rand = new SeededRandom(seed)
  const noise2D = createNoise2D(seed + 1000)

  const blockSize = 20
  const totalSize = gridSize * blockSize
  const halfSize = totalSize / 2

  for (let gx = 0; gx < gridSize; gx++) {
    for (let gz = 0; gz < gridSize; gz++) {
      const blockX = -halfSize + gx * blockSize + roadWidth / 2
      const blockZ = -halfSize + gz * blockSize + roadWidth / 2
      const blockInnerSize = blockSize - roadWidth

      const cx = blockX + blockInnerSize / 2
      const cz = blockZ + blockInnerSize / 2
      const distFromCenter = Math.sqrt(cx * cx + cz * cz) / halfSize
      const heightFalloff = Math.max(0, 1 - distFromCenter * 0.7)

      const noiseVal = fbm(noise2D, gx * 0.15, gz * 0.15, 3)
      const normalizedNoise = (noiseVal + 1) / 2

      const buildingCount = Math.max(
        1,
        Math.floor((density / 100) * 3 + rand.next() * 2),
      )

      for (let b = 0; b < buildingCount; b++) {
        const width = rand.range(blockInnerSize * 0.25, blockInnerSize * 0.6)
        const depth = rand.range(blockInnerSize * 0.25, blockInnerSize * 0.6)

        const posX = blockX + rand.range(width / 2, blockInnerSize - width / 2)
        const posZ = blockZ + rand.range(depth / 2, blockInnerSize - depth / 2)

        const localNoise = fbm(noise2D, gx * 0.3 + b * 0.1, gz * 0.3 + b * 0.1, 2)
        const heightFactor = ((localNoise + 1) / 2) * 0.6 + normalizedNoise * 0.4
        const adjustedHeightFactor = heightFactor * heightFalloff * 0.9 + 0.1

        const height = Math.max(
          minHeight,
          minHeight + adjustedHeightFactor * (maxHeight - minHeight) + rand.range(-3, 3),
        )

        const buildingStyle = pickBuildingStyle(style, rand)
        const palette = getStylePalette(buildingStyle, seed + gx * 100 + gz * 10 + b)

        const color = rand.pick(palette.baseColors)
        const hasLights = rand.next() < palette.windowLightChance
        const emissiveColor = hasLights ? rand.pick(palette.emissiveColors) : undefined
        const emissiveIntensity = hasLights
          ? rand.range(palette.emissiveIntensity[0], palette.emissiveIntensity[1])
          : undefined

        buildings.push({
          id: `b-${gx}-${gz}-${b}`,
          position: [posX, height / 2, posZ],
          width,
          depth,
          height,
          color,
          style: buildingStyle as BuildingStyle,
          windowLights: hasLights,
          emissiveColor,
          emissiveIntensity,
        })
      }
    }
  }

  return buildings
}

export function getCityExtents(params: CityParams) {
  const totalSize = params.gridSize * 20
  return {
    min: -totalSize / 2,
    max: totalSize / 2,
    size: totalSize,
  }
}
