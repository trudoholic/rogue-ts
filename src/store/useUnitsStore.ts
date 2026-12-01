import { create } from 'zustand'

export type TUnit = {
  id: number
  name: string
  mp: number
  hp: number
  hpMax: number
  xp?: number
}

const heroUnit: TUnit = {
  id: 1,
  name: "Hero",
  mp: 100,
  hp: 100,
  hpMax: 100,
  xp: 0,
}

const unitList: TUnit[] = [heroUnit]

const initialState = {
  units: unitList,
}

type UnitsState = typeof initialState

interface UnitsActions {
  updateUnit: (idx: number, payload: Partial<TUnit>) => void
}

export const useUnitsStore = create<UnitsState & UnitsActions>(
  (set) => ({
    ...initialState,

    updateUnit: (idx, payload) => set((state) => (
      {units: state.units.map((unit, i) => (idx === i? {...unit, ...payload}: unit))}
    )),
  })
)
