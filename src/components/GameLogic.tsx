import {useEffect} from "react"
import toast, {Toaster} from "react-hot-toast"
import {useGameStatStore} from "../store/useGameStatStore"
import {useQuestStore} from "../store/useQuestStore"

function GameLogic() {
  const quests = useQuestStore(s => s.quests)
  // const addQuest = useQuestStore(s => s.addQuest)
  const updateQuest = useQuestStore(s => s.updateQuest)

  const gameStat = useGameStatStore(s => s.gameStat)
  const cnt = useGameStatStore(s => s.cnt)
  const checkQuest = (key: string, value: number) => ((gameStat[key] ?? 0) >= value)

  useEffect(() => {
    if (cnt) {
      // console.log('cnt:', cnt)
      quests
        .filter(it => it.active)
        .forEach(it => {
          if (checkQuest(it.gameStat, it.value)) {
            updateQuest(it.id, {active: false})
            toast(`# ${it.id} ${it.gameStat} ${it.value} #`)
          }
        })
    }
  }, [cnt])

  return (
    <div>
      <Toaster />
    </div>

  )
}

export default GameLogic
