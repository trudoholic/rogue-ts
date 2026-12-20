import {useState} from "react"
import {useQuestStore} from "../store/useQuestStore"
import TaskView from "./TaskView"

function QuestView() {
  const [showActive, setShowActive] = useState(true)
  const quests = useQuestStore(s => s.quests)
  const questList = quests.filter(quest => quest.active === showActive)

  return (
    <div className="flex flex-col gap-1">
      <button className={'btn-primary w-25'} onClick={() => setShowActive(a => !a)}>
        {showActive? 'Active': 'Completed'}
      </button>

      {
        questList.length? null: <p className={'text-red-500'}>{
          `No ${showActive? 'active': 'completed'} quests`
        }</p>
      }
      {
        questList.map(quest => (
          <TaskView key={quest.id} quest={quest}/>
        ))
      }
      <hr className="border-zinc-500 my-4" />

    </div>

  )
}

export default QuestView
