import {useQuestStore} from "../store/useQuestStore"
import TaskView from "./TaskView"
import {GS} from "../data/enums"
import {rndMob} from "../data/mobs"
import {dice} from "../data/utils"

let questCnt = 0n

function QuestView() {
  const quests = useQuestStore(s => s.quests)
  const testQuest = useQuestStore(s => s.testQuest)
  const addQuest = useQuestStore(s => s.addQuest)
  const updateQuest = useQuestStore(s => s.updateQuest)

  function testUpdate() {
    updateQuest(++ questCnt, {active: false})
  }

  function addRandomQuest() {
    const key = `Frag${rndMob().name}`
    const value = dice(6)
    addQuest(key, value)
  }

  return (
    <div className="flex flex-col gap-1">

      <button className={'btn-primary w-25'} onClick={addRandomQuest}>Random</button>
      <button className={'btn-primary w-25'} onClick={() => testQuest(GS.foo)}>Add foo</button>
      <button className={'btn-primary w-25'} onClick={() => testQuest(GS.bar)}>Add bar</button>
      <button className={'btn-primary w-25'} onClick={testUpdate}>Test All</button>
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

      {
        quests.map(quest => (
          <TaskView key={quest.id} quest={quest}/>
        ))
      }
      <hr className="border-zinc-500 my-4" />

    </div>

  )
}

export default QuestView
