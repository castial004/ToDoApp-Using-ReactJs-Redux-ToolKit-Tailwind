# 📝 React Redux Toolkit Todo App

A simple **Todo App** built with **React**, **Redux Toolkit**, and **TailwindCSS**.  
This project demonstrates how to manage global state using Redux Toolkit with slice reducers.

---
# UI
<img width="1905" height="1004" alt="image" src="https://github.com/user-attachments/assets/affda0d5-0008-42b3-b3d2-6769c47fb3e7" />


## 🚀 Features
- Add todos with unique IDs
- Mark todos as completed
- Edit/update todos
- Delete todos
- Persistent state management with Redux Toolkit
- Styled with TailwindCSS

---

## 📂 Project Structure
    src/
    
      ├── App.jsx # Main app, connects Input & Display
      
      ├── main.jsx # ReactDOM entry with Redux Provider
      
      ├── index.css # TailwindCSS styles

      ├── Store/
      
      │   └── Store.js       # Redux store configuration

      ├── App/
      
      │   └── Features/
      
      │       └── TodoSlice.js  # Redux slice (reducers & actions)

      ├── Components/
      │   ├── Input.jsx      # Todo input form
      │   └── Display.jsx    # Todo card (view, edit, delete)

---

🛠️ Technologies Used

  1. React (Functional Components + Hooks)
  
  2. Redux Toolkit (createSlice, configureStore)
  
  3. React-Redux (useSelector, useDispatch)
  
  4. TailwindCSS (Utility-first styling)
---

📖 How It Works

  1.Input.jsx → Takes user input, dispatches addTodo.
  
  2.Display.jsx → Renders each todo, allows editing, completing, and deleting.
  
  3.TodoSlice.js → Contains reducers (addTodo, deleteTodo) and initial state.
  
  4.Store.js → Configures Redux store and integrates slice.
  
  5.App.jsx → Connects Input and Display components, retrieves todos from store.
