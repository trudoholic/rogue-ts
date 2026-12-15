import { create } from 'zustand'
import {type TUnit, heroUnit, rndMob} from "../data/mobs"

let unitId = 1n

const testUnit = (): TUnit => {
  ++unitId
  return {...rndMob(), id: unitId}
}

const unitList: TUnit[] = [heroUnit]

const initialState = {
  units: unitList,
  activeId: 1n,
}

type UnitsState = typeof initialState

interface UnitsActions {
  addUnit: () => void
  dropUnit: (id: bigint) => void
  updateUnit: (id: bigint, payload: Partial<TUnit>) => void
}

export const useUnitsStore = create<UnitsState & UnitsActions>(
  (set) => ({
    ...initialState,

    addUnit: () => set((state) => (
      {units: [...state.units, testUnit()]}
    )),

    dropUnit: (id) => set((state) => (
      {units: state.units.filter(unit => unit.id !== id)}
    )),

    updateUnit: (id, payload) => set((state) => (
      {units: state.units.map(unit => (unit.id === id? {...unit, ...payload}: unit))}
    )),
  })
)
