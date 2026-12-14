import {useUnitsStore} from "../store/useUnitsStore"
import {findUnit} from "../data/mobs"
import PawnView from "./PawnView"

function UnitView() {
  const units = useUnitsStore(s => s.units)
  const activeId = useUnitsStore(s => s.activeId)
  const addUnit = useUnitsStore(s => s.addUnit)
  const updateUnit = useUnitsStore(s => s.updateUnit)

  function hit(n:number) {
    const activeUnit = findUnit(activeId, units)
    if (activeUnit) {
      updateUnit(activeId, {hp: Math.max(0, activeUnit.hp - n)})
    }
  }

  function heal(n:number) {
    const activeUnit = findUnit(activeId, units)
    if (activeUnit) {
      updateUnit(activeId, {hp: Math.min(activeUnit.hp + n, activeUnit.hpMax)})
    }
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
