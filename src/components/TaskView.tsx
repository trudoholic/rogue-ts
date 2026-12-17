import {type TQuest} from "../store/useQuestStore"

interface ITaskView {
  quest: TQuest
}

function TaskView({quest}: ITaskView) {

  const classPawn = `flex gap-1 border ${
    quest.active? (quest.trophy? 'border-amber-300': 'border-green-300'): 'text-red-500'
  } rounded p-4`

  return (
    <div className={classPawn} onClick={()=>{}}>
      <p>{`# ${quest.id} ${quest.gameStat} ${quest.value} #`}</p>
    </div>
  )
}

export default TaskView
