import {useState} from "react"
// import HeaderView from "./HeaderView"
// import MainControls from "./MainControls"
import GameLogic from "./GameLogic"
import QuestAside from "./QuestAside"
import QuestView from "./QuestView"
import UnitAside from "./UnitAside"
import UnitView from "./UnitView"
import TileGrid from "./TileGrid"
import StatView from "./StatView"

export const Mode = {
  Map: "Map",
  Quest: "Quest",
  Stat: "Stat",
  Unit: "Unit",
} as const

export type TMode = typeof Mode[keyof typeof Mode]

function Layout() {
  const [appMode, setAppMode] = useState<TMode>(Mode.Unit)

  const classesBtn = "btn-primary w-full"

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <GameLogic />

      <header className="border-b border-zinc-500 p-4 text-center">
        {/*<HeaderView/>*/}
        Header View
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="h-full flex flex-col md:flex-row">
          <aside className="w-full md:w-64 order-2 md:order-1 border-r border-zinc-500 p-4">
            {/*<MainControls/>*/}
            <div className="flex flex-col gap-1 items-center p-4">
              <button
                className={classesBtn}
                disabled={Mode.Map === appMode}
                onClick={() => setAppMode(Mode.Map)}
              >{Mode.Map}</button>
              <button
                className={classesBtn}
                disabled={Mode.Unit === appMode}
                onClick={() => setAppMode(Mode.Unit)}
              >{Mode.Unit}</button>
              <button
                className={classesBtn}
                disabled={Mode.Quest === appMode}
                onClick={() => setAppMode(Mode.Quest)}
              >{Mode.Quest}</button>
              <button
                className={classesBtn}
                disabled={Mode.Stat === appMode}
                onClick={() => setAppMode(Mode.Stat)}
              >{Mode.Stat}</button>
            </div>
          </aside>

          <div className="w-full md:flex-1 order-1 md:order-2 p-4">
            {/*<MainView/>*/}
            {Mode.Map === appMode? <TileGrid />: null}
            {Mode.Unit === appMode? <UnitView />: null}
            {Mode.Quest === appMode? <QuestView />: null}
            {Mode.Stat === appMode? <StatView />: null}
          </div>

          <aside className="w-full md:w-72 order-3 md:order-3 border-l border-zinc-500 p-4">
            {/*<AsideView/>*/}
            {Mode.Unit === appMode? <UnitAside />: null}
            {Mode.Quest === appMode? <QuestAside />: null}
          </aside>
        </div>
      </main>

      <footer className="border-t border-zinc-500 p-4 text-center">
        <div className="container mx-auto">App Footer</div>
      </footer>
    </div>
  )
}

export default Layout
