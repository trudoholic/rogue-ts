import { create } from 'zustand'

let questId = 0n

export type TQuest = {
  id: bigint
  active: boolean
  gameStat: string
  trophy: boolean
  value: number
}

const createQuest = (key: string, value: number, trophy = false): TQuest => {
  return {
    id: ++questId,
    active: true,
    gameStat: key,
    trophy,
    value,
  }
}

const questList: TQuest[] = [
  createQuest('FragTotal', 10, true)
]

const initialState = {
  quests: questList,
}

type QuestsState = typeof initialState

interface QuestsActions {
  addQuest: (key: string, value: number) => void
  updateQuest: (idx: bigint, payload: Partial<TQuest>) => void
}

export const useQuestStore = create<QuestsState & QuestsActions>(
  (set) => ({
    ...initialState,

    addQuest: (key, value) => set((state) => (
      {quests: [...state.quests, createQuest(key, value)]}
    )),

    updateQuest: (idx, payload) => set((state) => (
      {quests: state.quests.map(quest => (idx === quest.id? {...quest, ...payload}: quest))}
    )),
  })
)
