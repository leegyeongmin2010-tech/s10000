import { useState } from 'react'
import MainMenu from './pages/MainMenu'
import TodoApp from './pages/TodoApp'
import App from './App'

function AppRouter() {
  const [currentApp, setCurrentApp] = useState<string | null>(null)

  const handleSelectApp = (appId: string) => {
    setCurrentApp(appId)
  }

  const handleBackToMenu = () => {
    setCurrentApp(null)
  }

  if (currentApp === null) {
    return <MainMenu onSelectApp={handleSelectApp} />
  }

  if (currentApp === 'f1-simulator') {
    return <App />
  }

  if (currentApp === 'todo-app') {
    return (
      <div>
        <button
          onClick={handleBackToMenu}
          className="fixed top-6 left-6 z-50 px-4 py-2 bg-f1-accent text-black font-semibold rounded-lg hover:bg-cyan-400 transition-all"
        >
          ← Back to Menu
        </button>
        <TodoApp />
      </div>
    )
  }

  return <MainMenu onSelectApp={handleSelectApp} />
}

export default AppRouter
