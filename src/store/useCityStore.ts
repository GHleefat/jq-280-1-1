import { create } from 'zustand'
import type { BuildingData, CityParams } from '../types/city'
import { DEFAULT_PARAMS } from '../types/city'
import { generateCity } from '../hooks/useCityGenerator'

interface CityState {
  params: CityParams
  buildings: BuildingData[]
  isGenerating: boolean
  setParams: (partial: Partial<CityParams>) => void
  generateCity: () => void
  regenerate: () => void
}

const initialBuildings = generateCity(DEFAULT_PARAMS)

export const useCityStore = create<CityState>((set, get) => ({
  params: DEFAULT_PARAMS,
  buildings: initialBuildings,
  isGenerating: false,

  setParams: (partial) => {
    const newParams = { ...get().params, ...partial }
    set({ params: newParams, isGenerating: true })
    const newBuildings = generateCity(newParams)
    set({ buildings: newBuildings, isGenerating: false })
  },

  generateCity: () => {
    const { params } = get()
    set({ isGenerating: true })
    const newBuildings = generateCity(params)
    set({ buildings: newBuildings, isGenerating: false })
  },

  regenerate: () => {
    const { params } = get()
    const newSeed = Math.floor(Math.random() * 100000)
    const newParams = { ...params, seed: newSeed }
    set({ params: newParams, isGenerating: true })
    const newBuildings = generateCity(newParams)
    set({ buildings: newBuildings, isGenerating: false })
  },
}))
