import {useQuestStore} from "../store/useQuestStore"
import {rndMob} from "../data/mobs"
import {dice} from "../data/utils"

function QuestAside() {
  const addQuest = useQuestStore(s => s.addQuest)

  function addRandomQuest() {
    const key = `Frag${rndMob().name}`
    const value = dice(6)
    addQuest(key, value)
  }

  return (
    <div className="flex flex-col gap-1 items-center p-4">
      <button className={'btn-primary w-25'} onClick={addRandomQuest}>Random</button>
    </div>
  )
}

export default QuestAside
