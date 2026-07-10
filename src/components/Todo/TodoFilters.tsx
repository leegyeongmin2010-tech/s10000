import { motion } from 'framer-motion'

type FilterType = 'all' | 'active' | 'completed'

interface TodoFiltersProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
}

function TodoFilters({ currentFilter, onFilterChange }: TodoFiltersProps) {
  const filters = [
    { id: 'all', label: 'All Tasks', icon: '📋' },
    { id: 'active', label: 'Active', icon: '⚡' },
    { id: 'completed', label: 'Completed', icon: '✅' },
  ] as const

  return (
    <div className="flex flex-wrap gap-2 p-3 glass rounded-lg">
      {filters.map((filter) => (
        <motion.button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
            currentFilter === filter.id
              ? 'bg-f1-accent text-black shadow-lg'
              : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
          }`}
        >
          <span>{filter.icon}</span>
          {filter.label}
        </motion.button>
      ))}
    </div>
  )
}

export default TodoFilters
