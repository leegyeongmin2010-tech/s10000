import { useState } from 'react'
import { motion } from 'framer-motion'
import { Todo } from '../../store/todoStore'
import { Trash2, Edit2, Check, X } from 'lucide-react'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, updates: Partial<Todo>) => void
}

function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(todo.title)

  const handleSaveEdit = () => {
    if (editedTitle.trim()) {
      onUpdate(todo.id, { title: editedTitle.trim() })
      setIsEditing(false)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/20 text-red-300 border-red-500/30'
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
      case 'low':
        return 'bg-green-500/20 text-green-300 border-green-500/30'
      default:
        return 'bg-gray-500/20 text-gray-300'
    }
  }

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="glass rounded-lg p-4 hover:bg-slate-800/50 transition-all group"
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`mt-1 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
            todo.completed
              ? 'bg-f1-accent border-f1-accent'
              : 'border-gray-600 hover:border-f1-accent'
          }`}
        >
          {todo.completed && <Check size={16} className="text-black" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="flex-1 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-f1-accent"
                autoFocus
              />
              <button
                onClick={handleSaveEdit}
                className="p-1 text-green-400 hover:bg-green-500/20 rounded transition-all"
              >
                <Check size={18} />
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1 text-red-400 hover:bg-red-500/20 rounded transition-all"
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <div
              onClick={() => setIsEditing(true)}
              className={`text-base font-medium cursor-pointer transition-all ${
                todo.completed
                  ? 'text-gray-500 line-through'
                  : 'text-white group-hover:text-f1-accent'
              }`}
            >
              {todo.title}
            </div>
          )}

          {/* Description */}
          {todo.description && !isEditing && (
            <p className="text-sm text-gray-400 mt-1">{todo.description}</p>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap gap-2 mt-3">
            {/* Priority Badge */}
            <span
              className={`text-xs px-2 py-1 rounded border ${
                getPriorityColor(todo.priority)
              }`}
            >
              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
            </span>

            {/* Due Date */}
            {todo.dueDate && (
              <span
                className={`text-xs px-2 py-1 rounded border ${
                  isOverdue
                    ? 'bg-red-500/20 text-red-300 border-red-500/30'
                    : 'bg-slate-700/50 text-gray-400 border-slate-600'
                }`}
              >
                📅 {new Date(todo.dueDate).toLocaleDateString()}
              </span>
            )}

            {/* Overdue Badge */}
            {isOverdue && (
              <span className="text-xs px-2 py-1 rounded bg-red-500/30 text-red-300 border border-red-500/50 font-semibold">
                ⚠️ Overdue
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-gray-400 hover:text-f1-accent hover:bg-f1-accent/10 rounded transition-all"
            title="Edit"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded transition-all"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default TodoItem
