import {useUnitsStore} from "../store/useUnitsStore"
import {useGameStatStore} from "../store/useGameStatStore"
import {type TGameStat, GS} from "../enums"

function UnitView() {
  const gameStat = useGameStatStore(s => s.gameStat)
  const gameStatList = Object.entries(gameStat)
    .sort((a, b) => a[0].localeCompare(b[0]))
  const updateGameStat = useGameStatStore(s => s.updateGameStat)
  const incCnt = useGameStatStore(s => s.incCnt)

  const units = useUnitsStore(s => s.units)
  const updateUnit = useUnitsStore(s => s.updateUnit)

  function hit(n:number) {
    const _hp = units[0].hp
    updateUnit(0, {hp: _hp - n})
  }

  function heal(n:number) {
    const _hp = units[0].hp
    updateUnit(0, {hp: _hp + n})
  }

  function updateStat(key: TGameStat, value: number) {
    updateGameStat(key, value)
    incCnt()
  }

  return (
    <div className="flex flex-col gap-1">
      {
        units.map(unit => (
          <div key={unit.id} className="flex gap-1">
            <p>{unit.hp}</p>
            <p>{unit.mp}</p>
            <p>{unit.xp ?? 0}</p>
          </div>
        ))
      }
      <button className={'btn-primary w-25'} onClick={() => hit(10)}>Hit</button>
      <button className={'btn-primary w-25'} onClick={() => heal(10)}>Heal</button>
      <hr className="border-zinc-500 my-4" />

      {
        gameStatList.map(it => (
            <div key={it[0]} className="flex gap-1">
              <p>{it[0]}</p>
              <p>{it[1]}</p>
            </div>
          ))
      }
      <button className={'btn-primary w-25'} onClick={() => updateStat(GS.foo, 1)}>foo + 1</button>
      <button className={'btn-primary w-25'} onClick={() => updateStat(GS.bar, 2)}>bar + 2</button>
      <hr className="border-zinc-500 my-4" />

    </div>

  )
}

export default UnitView
