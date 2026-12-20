import {useGameStatStore} from "../store/useGameStatStore"

function StatView() {
  const gameStat = useGameStatStore(s => s.gameStat)
  const gameStatList = Object.entries(gameStat)
    .sort((a, b) => a[0].localeCompare(b[0]))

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
    </div>

  )
}

export default StatView
