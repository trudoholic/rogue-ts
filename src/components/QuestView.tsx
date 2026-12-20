import {useQuestStore} from "../store/useQuestStore"
import TaskView from "./TaskView"

function QuestView() {
  const quests = useQuestStore(s => s.quests)

  return (
    <div className="flex flex-col gap-1">
      {
        quests.length? null: <p className={'text-red-500'}>No quests</p>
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
