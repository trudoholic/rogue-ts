import { create } from 'zustand'
import {type TGameStat} from "../data/enums"

let questId = 0n

export type TQuest = {
  id: bigint
  active: boolean
  trophy: boolean
  gameStat: string
  value: number
}

const testQuest = (key: TGameStat): TQuest => {
  ++questId
  return {
    id: questId,
    active: true,
    trophy: true,
    gameStat: key,
    value: +(questId + '0'),
  }
}

const createQuest = (key: string, value: number): TQuest => {
  return {
    id: ++questId,
    active: true,
    trophy: false,
    gameStat: key,
    value,
  }
}

const questList: TQuest[] = [
  createQuest('FragTotal', 10)
]

const initialState = {
  quests: questList,
}

type QuestsState = typeof initialState

interface QuestsActions {
  testQuest: (key: TGameStat) => void
  addQuest: (key: string, value: number) => void
  updateQuest: (idx: bigint, payload: Partial<TQuest>) => void
}

export const useQuestStore = create<QuestsState & QuestsActions>(
  (set) => ({
    ...initialState,

    testQuest: (key) => set((state) => (
      {quests: [...state.quests, testQuest(key)]}
    )),

    addQuest: (key, value) => set((state) => (
      {quests: [...state.quests, createQuest(key, value)]}
    )),

    updateQuest: (idx, payload) => set((state) => (
      {quests: state.quests.map(quest => (idx === quest.id? {...quest, ...payload}: quest))}
    )),
  })
)
