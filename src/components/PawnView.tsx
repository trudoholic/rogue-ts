import {type TUnit, findUnit} from "../data/mobs"
import {useGameStatStore} from "../store/useGameStatStore"
import {useUnitsStore} from "../store/useUnitsStore"

interface IPawnView {
  unit: TUnit
}

function PawnView({unit}: IPawnView) {
  const updateGameStat = useGameStatStore(s => s.updateGameStat)
  const incCnt = useGameStatStore(s => s.incCnt)

  const units = useUnitsStore(s => s.units)
  const activeId = useUnitsStore(s => s.activeId)
  const dropUnit = useUnitsStore(s => s.dropUnit)
  const updateUnit = useUnitsStore(s => s.updateUnit)

  const dropEnemy = () => {
    console.log(`${unit.name} [${unit.id}]`)
    if ("Ally" !== unit.status) {
      dropUnit(unit.id)

      updateGameStat(`Frag${unit.name}`, 1)
      updateGameStat('FragTotal', 1)
      incCnt()

      const activeUnit = findUnit(activeId, units)
      if (activeUnit) {
        updateUnit(activeId, {xp: (activeUnit.xp ?? 0) + 1})
      }
    }
  }

  const classPawn = `flex gap-1 border ${
    "Ally" === unit.status? 'border-green-300': 'border-red-300'
  } rounded p-4`

  return (
    <div className={classPawn} onClick={dropEnemy}>
      <p className="text-zinc-300">{`${unit.name} [${unit.id}]`}</p>
      <p className="text-lime-300">{`HP: ${unit.hp} / ${unit.hpMax}`}</p>
      {unit.mp ? <p className="text-blue-300">{`MP: ${unit.mp}`}</p>: null}
      {unit.xp ? <p className="text-orange-300">{`XP: ${unit.xp}`}</p>: null}
    </div>
  )
}

export default PawnView
