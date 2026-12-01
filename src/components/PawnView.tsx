import {type TUnit} from "../store/useUnitsStore"

interface IPawnView {
  unit: TUnit
}

function PawnView({unit}: IPawnView) {
  return (
    <div className="flex gap-1 border border-zinc-500 rounded p-4">
      <p className="text-zinc-300">{unit.name}</p>
      <p className="text-lime-300">{`HP: ${unit.hp} / ${unit.hpMax}`}</p>
      <p className="text-blue-300">{`MP: ${unit.mp}`}</p>
      <p className="text-orange-300">{`XP: ${unit.xp ?? 0}`}</p>
    </div>
  )
}

export default PawnView
