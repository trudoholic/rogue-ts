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

export const heroUnit: TUnit = {
  id: 1n,
  name: "Hero",
  status: "Ally",
  mp: 100,
  hp: 100,
  hpMax: 100,
  xp: 1,
}

export const enemyUnit: TUnit = {
  id: 0n,
  name: "Rat",
  status: "Enemy",
  mp: 0,
  hp: 10,
  hpMax: 10,
}
