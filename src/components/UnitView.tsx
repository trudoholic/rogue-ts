import {useUnitsStore} from "../store/useUnitsStore"
import PawnView from "./PawnView"

function UnitView() {
  const units = useUnitsStore(s => s.units)

  return (
    <div className="flex flex-col gap-1">
      {
        units.map(unit => (
          <PawnView key={unit.id} unit={unit}/>
        ))
      }
    </div>

  )
}

export default UnitView
