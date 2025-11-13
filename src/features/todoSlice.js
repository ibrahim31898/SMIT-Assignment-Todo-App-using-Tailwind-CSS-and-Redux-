import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  todo: [
    {
      id: 1, 
      task: "Learn Redux Toolkit",
      completed: false
    }
  ],
  isDark: true 
}

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        task: action.payload.task,
        completed: false
      }
      state.todo.push(todo)
    },
    
    deleteTodo: (state, action) => {
      state.todo = state.todo.filter(todo => todo.id !== action.payload)
    },
    
    updateTodo: (state, action) => {
      const { id, task } = action.payload
      const existingTodo = state.todo.find(todo => todo.id === id)
      if (existingTodo) {
        existingTodo.task = task
      }
    },
    
    deleteAllTodos: (state) => {
      state.todo = []
    },
    
    toggleTheme: (state) => {
      state.isDark = !state.isDark
    }
  }
})

export const { addTodo, deleteTodo, updateTodo, deleteAllTodos, toggleTheme } = todoSlice.actions
export default todoSlice.reducer