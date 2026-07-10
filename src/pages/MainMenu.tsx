import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

interface MenuOption {
  id: string
  title: string
  description: string
  icon: string
  gradient: string
}

interface MainMenuProps {
  onSelectApp: (appId: string) => void
}

function MainMenu({ onSelectApp }: MainMenuProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const apps: MenuOption[] = [
    {
      id: 'f1-simulator',
      title: 'F1 Physics Simulator',
      description: 'Professional Formula 1 racing simulator with real-time telemetry',
      icon: '🏎️',
      gradient: 'from-red-600 to-red-800',
    },
    {
      id: 'todo-app',
      title: 'Task Manager',
      description: 'Organize your tasks with priorities, due dates, and local storage',
      icon: '✓',
      gradient: 'from-blue-500 to-blue-700',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-f1-dark via-slate-900 to-f1-dark flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold text-white mb-4">App Suite</h1>
          <p className="text-xl text-gray-400">Choose an application to get started</p>
        </motion.div>

        {/* App Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {apps.map((app, index) => (
            <motion.button
              key={app.id}
              onClick={() => onSelectApp(app.id)}
              onMouseEnter={() => setHoveredId(app.id)}
              onMouseLeave={() => setHoveredId(null)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative overflow-hidden rounded-2xl p-8 text-left transition-all duration-300"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
              <div className="absolute inset-0 glass opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div className="text-6xl mb-4">{app.icon}</div>
                <h2 className="text-2xl font-bold text-white group-hover:text-f1-accent transition-colors">
                  {app.title}
                </h2>
                <p className="text-gray-300 text-sm leading-relaxed">{app.description}</p>

                {/* CTA */}
                <motion.div
                  className="flex items-center gap-2 text-f1-accent font-semibold mt-6 pt-4 border-t border-gray-600 group-hover:border-f1-accent transition-colors"
                  animate={hoveredId === app.id ? { x: 5 } : { x: 0 }}
                >
                  <span>Launch App</span>
                  <ChevronRight size={20} />
                </motion.div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-16 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>© 2024 App Suite. Built with React, TypeScript & TailwindCSS</p>
        </motion.div>
      </div>
    </div>
  )
}

export default MainMenu
