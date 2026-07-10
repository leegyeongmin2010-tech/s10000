import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  createdAt: string
  updatedAt: string
  tags?: string[]
}

export interface TodoStore {
  todos: Todo[]
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => void
  deleteTodo: (id: string) => void
  toggleTodo: (id: string) => void
  updateTodo: (id: string, updates: Partial<Todo>) => void
  clearCompleted: () => void
  loadTodos: () => void
  exportTodos: () => string
  importTodos: (jsonData: string) => void
}

const useTodoStore = create<TodoStore>(
  persist(
    (set, get) => ({
      todos: [],

      addTodo: (todo) =>
        set((state) => ({
          todos: [
            ...state.todos,
            {
              ...todo,
              id: `todo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),

      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),

      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? {
                  ...todo,
                  completed: !todo.completed,
                  updatedAt: new Date().toISOString(),
                }
              : todo
          ),
        })),

      updateTodo: (id, updates) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? {
                  ...todo,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                }
              : todo
          ),
        })),

      clearCompleted: () =>
        set((state) => ({
          todos: state.todos.filter((todo) => !todo.completed),
        })),

      loadTodos: () => {
        // This is called on mount to ensure localStorage is synced
        const state = get()
        return state.todos
      },

      exportTodos: () => {
        const state = get()
        return JSON.stringify(state.todos, null, 2)
      },

      importTodos: (jsonData: string) => {
        try {
          const todos = JSON.parse(jsonData) as Todo[]
          set({ todos })
        } catch (error) {
          console.error('Failed to import todos:', error)
        }
      },
    }),
    {
      name: 'todo-storage',
      version: 1,
    }
  )
)

export { useTodoStore }
