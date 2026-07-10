import { motion } from 'framer-motion'

interface TodoStatsProps {
  stats: {
    total: number
    active: number
    completed: number
  }
}

function TodoStats({ stats }: TodoStatsProps) {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0

  const statItems = [
    { label: 'Total Tasks', value: stats.total, icon: '📋', color: 'from-blue-500 to-blue-600' },
    { label: 'Active Tasks', value: stats.active, icon: '⚡', color: 'from-yellow-500 to-yellow-600' },
    { label: 'Completed', value: stats.completed, icon: '✅', color: 'from-green-500 to-green-600' },
    { label: 'Completion Rate', value: `${completionRate}%`, icon: '📊', color: 'from-purple-500 to-purple-600' },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`bg-gradient-to-br ${item.color} rounded-lg p-4 text-white shadow-lg`}
        >
          <div className="text-3xl mb-2">{item.icon}</div>
          <div className="text-sm opacity-90">{item.label}</div>
          <div className="text-2xl font-bold mt-1">{item.value}</div>
        </motion.div>
      ))}
    </div>
  )
}

export default TodoStats
