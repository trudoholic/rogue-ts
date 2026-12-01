import {useUnitsStore} from "../store/useUnitsStore"
import PawnView from "./PawnView"

function UnitView() {
  const units = useUnitsStore(s => s.units)
  const addUnit = useUnitsStore(s => s.addUnit)
  const updateUnit = useUnitsStore(s => s.updateUnit)

  function hit(n:number) {
    const _hp = units[0].hp
    updateUnit(0, {hp: Math.max(0, _hp - n)})
  }

  function heal(n:number) {
    const _hp = units[0].hp, _hpMax = units[0].hpMax
    updateUnit(0, {hp: Math.min(_hp + n, _hpMax)})
  }

  return (
    <div className="flex flex-col gap-1">
      {
        units.map(unit => (
          <PawnView key={unit.id} unit={unit}/>
        ))
      }
      <button className={'btn-primary w-25'} onClick={() => hit(10)}>Hit</button>
      <button className={'btn-primary w-25'} onClick={() => heal(10)}>Heal</button>
      <hr className="border-zinc-500 my-4" />

      <button className={'btn-primary w-25'} onClick={() => addUnit()}>Add</button>

    </div>

  )
}

export default UnitView
