import {useEffect} from "react"
import {useGameStatStore} from "../store/useGameStatStore"
import {useQuestStore} from "../store/useQuestStore"
import {GS} from "../enums"

let questCnt = 0n

function QuestView() {
  const quests = useQuestStore(s => s.quests)
  const addQuest = useQuestStore(s => s.addQuest)
  const updateQuest = useQuestStore(s => s.updateQuest)

  const gameStat = useGameStatStore(s => s.gameStat)
  const cnt = useGameStatStore(s => s.cnt)
  const checkQuest = (key: string, value: number) => ((gameStat[key] ?? 0) >= value)

  useEffect(() => {
    if (cnt) {
      console.log('cnt:', cnt)
      quests
        .filter(it => it.active)
        .forEach(it => {
          if (checkQuest(it.gameStat, it.value)) {
            updateQuest(it.id, {active: false})
          }
        })
    }
  }, [cnt])

  function testQuest() {
    updateQuest(++ questCnt, {active: false})
  }

  return (
    <div className="flex flex-col gap-1">

      <button className={'btn-primary w-25'} onClick={() => addQuest(GS.foo)}>Add foo</button>
      <button className={'btn-primary w-25'} onClick={() => addQuest(GS.bar)}>Add bar</button>
      <button className={'btn-primary w-25'} onClick={testQuest}>Test</button>
      {
        quests.length? null: <p className={'text-red-500'}>No quests</p>
      }
      {
        quests.map(it => (
          <div key={it.id} className="flex gap-1">
            <p className={it.active? 'text-green-500': 'text-red-500'}>{
              `# ${it.id} ${it.active} ${it.gameStat} ${it.value} #`
            }</p>
          </div>
        ))
      }
      <hr className="border-zinc-500 my-4" />

    </div>

  )
}

export default QuestView
