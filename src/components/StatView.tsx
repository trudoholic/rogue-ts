import {useGameStatStore} from "../store/useGameStatStore"
import {type TGameStat, GS} from "../data/enums"

function StatView() {
  const gameStat = useGameStatStore(s => s.gameStat)
  const gameStatList = Object.entries(gameStat)
    .sort((a, b) => a[0].localeCompare(b[0]))
  const updateGameStat = useGameStatStore(s => s.updateGameStat)
  const incCnt = useGameStatStore(s => s.incCnt)

  function updateStat(key: TGameStat, value: number) {
    updateGameStat(key, value)
    incCnt()
  }

  return (
    <div className="flex flex-col gap-1">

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

export default StatView
