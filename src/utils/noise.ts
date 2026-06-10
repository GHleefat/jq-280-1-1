class SeededRandom {
  private seed: number

  constructor(seed: number) {
    this.seed = seed
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280
    return this.seed / 233280
  }

  range(min: number, max: number): number {
    return min + this.next() * (max - min)
  }

  int(min: number, max: number): number {
    return Math.floor(this.range(min, max + 1))
  }

  pick<T>(arr: T[]): T {
    return arr[Math.floor(this.next() * arr.length)]
  }
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function createNoise2D(seed: number) {
  const rand = new SeededRandom(seed)
  const permSize = 256
  const perm = new Uint8Array(permSize * 2)
  const gradX = new Float32Array(permSize)
  const gradY = new Float32Array(permSize)

  for (let i = 0; i < permSize; i++) {
    perm[i] = i
    const angle = rand.next() * Math.PI * 2
    gradX[i] = Math.cos(angle)
    gradY[i] = Math.sin(angle)
  }

  for (let i = permSize - 1; i > 0; i--) {
    const j = Math.floor(rand.next() * (i + 1))
    const tmp = perm[i]
    perm[i] = perm[j]
    perm[j] = tmp
  }

  for (let i = 0; i < permSize; i++) {
    perm[i + permSize] = perm[i]
  }

  return function noise2D(x: number, y: number): number {
    const xi = Math.floor(x) & 255
    const yi = Math.floor(y) & 255
    const xf = x - Math.floor(x)
    const yf = y - Math.floor(y)

    const u = smoothstep(xf)
    const v = smoothstep(yf)

    const aa = perm[perm[xi] + yi]
    const ab = perm[perm[xi] + yi + 1]
    const ba = perm[perm[xi + 1] + yi]
    const bb = perm[perm[xi + 1] + yi + 1]

    const dAA = gradX[aa] * xf + gradY[aa] * yf
    const dBA = gradX[ba] * (xf - 1) + gradY[ba] * yf
    const dAB = gradX[ab] * xf + gradY[ab] * (yf - 1)
    const dBB = gradX[bb] * (xf - 1) + gradY[bb] * (yf - 1)

    const x1 = lerp(dAA, dBA, u)
    const x2 = lerp(dAB, dBB, u)

    return lerp(x1, x2, v)
  }
}

export function fbm(
  noise2D: (x: number, y: number) => number,
  x: number,
  y: number,
  octaves = 4,
  lacunarity = 2,
  gain = 0.5,
): number {
  let amplitude = 1
  let frequency = 1
  let sum = 0
  let norm = 0

  for (let i = 0; i < octaves; i++) {
    sum += noise2D(x * frequency, y * frequency) * amplitude
    norm += amplitude
    amplitude *= gain
    frequency *= lacunarity
  }

  return sum / norm
}

export { SeededRandom }
