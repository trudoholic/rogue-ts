import { create } from 'zustand'

let unitId = 1n

export type TUnit = {
  id: bigint
  name: string
  status: string
  mp: number
  hp: number
  hpMax: number
  xp?: number
}

export const findUnit = (id: bigint, units: TUnit[]) => {
  return units.find(it => it.id === id)
}

const heroUnit: TUnit = {
  id: 1n,
  name: "Hero",
  status: "Ally",
  mp: 100,
  hp: 100,
  hpMax: 100,
  xp: 1,
}

const enemyUnit: TUnit = {
  id: 0n,
  name: "Rat",
  status: "Enemy",
  mp: 0,
  hp: 10,
  hpMax: 10,
}

const testUnit = (): TUnit => {
  ++unitId
  return {...enemyUnit, id: unitId}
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
