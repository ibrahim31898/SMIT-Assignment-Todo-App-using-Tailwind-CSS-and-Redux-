Todo App with Redux Toolkit
A modern, feature-rich todo application built with React, Redux Toolkit, and Tailwind CSS. Clean interface with smooth animations, dark mode support, and complete task management functionality.

Features
✅ Add, edit, and delete tasks
🌓 Dark/Light mode toggle (Dark mode by default)
✏️ Inline task editing
🗑️ Individual and bulk delete options
💾 Redux Toolkit for state management
🎨 Smooth animations and transitions
📱 Fully responsive design
⌨️ Keyboard shortcuts (Enter to submit)
Tech Stack
React 18 - UI library
Redux Toolkit - State management
Tailwind CSS - Styling
Vite - Build tool
Installation
Bash

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
Project Structure
text

src/
├── app/
│   └── store.js              # Redux store configuration
├── features/
│   └── todoSlice.js          # Redux slice with reducers
├── lib/
│   └── utils.js              # Utility functions
├── App.jsx                   # Main component
├── main.jsx                  # Entry point
└── index.css                 # Global styles
Usage
Adding Tasks
Type your task in the input field and click "Add Task" or press Enter.

Editing Tasks
Click the "Edit" button on any task to enable inline editing. The task will be highlighted in green. Click "Save" to confirm or "Cancel" to discard changes.

Deleting Tasks
Click "Delete" on individual tasks to remove them
Click "Delete All" to clear all tasks (requires confirmation)
Theme Toggle
Click the sun/moon icon in the top-right corner to switch between dark and light modes.

Redux State
JavaScript

{
  todo: [
    {
      id: "unique-id",
      task: "Task description",
      completed: false
    }
  ],
  isDark: true
}
Available Redux Actions
addTodo(payload) - Add new task
updateTodo(payload) - Update existing task
deleteTodo(id) - Remove single task
deleteAllTodos() - Clear all tasks
toggleTheme() - Switch theme
Customization
Change Default Theme
Edit features/todoSlice.js:

JavaScript

const initialState = {
  todo: [],
  isDark: true  // Set to false for light mode
}
Modify Colors
Update CSS variables in index.css:

CSS

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
}
Adjust Animations
Modify animation timings in index.css:

CSS

.animate-slide-up {
  animation: slideUp 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
Build
Bash

# Production build
npm run build

# Preview production build
npm run preview
Dependencies
JSON

{
  "react": "^18.3.1",
  "react-redux": "^9.1.0",
  "@reduxjs/toolkit": "^2.2.1",
  "tailwindcss": "^3.4.1",
  "clsx": "^2.1.0",
  "tailwind-merge": "^2.2.1"
}
Key Features Breakdown
State Management
All application state is managed through Redux Toolkit, ensuring predictable state updates and easy debugging.

Responsive Design
The app works seamlessly across all devices with breakpoints at 640px (mobile), 1024px (tablet), and above (desktop).

Animations
Smooth cubic-bezier animations for:

Task entry/exit
Theme transitions
Button interactions
Modal effects
Performance
Optimized re-renders with Redux selectors
Staggered animations for better UX
Minimal bundle size with tree-shaking
Browser Support
Chrome (latest)
Firefox (latest)
Safari (latest)
Edge (latest)

License
MIT License - free to use for personal and commercial projects.