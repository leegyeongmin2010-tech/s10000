import { useState } from 'react'
import { motion } from 'framer-motion'
import { Todo } from '../../store/todoStore'

interface TodoInputProps {
  onAdd: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => void
}

function TodoInput({ onAdd }: TodoInputProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [dueDate, setDueDate] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onAdd({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || undefined,
      completed: false,
      tags: [],
    })

    // Reset form
    setTitle('')
    setDescription('')
    setPriority('medium')
    setDueDate('')
    setIsExpanded(false)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="glass rounded-lg p-6 space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Main Input */}
      <div className="flex gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-f1-accent focus:ring-2 focus:ring-f1-accent/20 transition-all"
          onFocus={() => setIsExpanded(true)}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-f1-accent hover:bg-cyan-400 text-black font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95"
        >
          Add
        </button>
      </div>

      {/* Expanded Form */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-4 border-t border-slate-700 pt-4"
        >
          {/* Description */}
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description (optional)..."
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-f1-accent resize-none h-20 transition-all"
          />

          {/* Priority and Due Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-f1-accent transition-all"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-f1-accent transition-all"
              />
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="w-full px-4 py-2 text-gray-400 hover:text-white transition-all"
          >
            Close
          </button>
        </motion.div>
      )}
    </motion.form>
  )
}

export default TodoInput
