# 📝 React To-Do App  

A modern To-Do application built with **React** and **Vite**, styled using plain CSS. It allows users to manage tasks efficiently with features like add, edit, delete, mark complete, sorting, search, due dates, and dark mode. Tasks are saved in **localStorage** for persistence.  

---

## 🚀 Features  
- ➕ Add new tasks  
- ✏️ Edit existing tasks  
- ✅ Mark tasks as completed / undo  
- ❌ Delete tasks  
- 💾 Persistent data with localStorage  
- 📌 Priority levels (High / Medium / Low)  
- 🔍 Search tasks by name  
- ↕️ Sort tasks by priority  
- 📅 Due dates with overdue task highlighting  
- 🌙 Dark mode toggle  

---

## 📂 Project Structure  
```
src/
 ├── components/
 │   ├── TaskForm.jsx
 │   ├── TaskList.jsx
 │   ├── TaskItem.jsx
 │   └── SearchBar.jsx
 ├── App.jsx
 ├── App.css
 ├── main.jsx
```

---

## 🛠️ Setup Instructions  

### 1. Clone the repo  
```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

### 2. Install dependencies  
```bash
npm install
```

### 3. Run locally  
```bash
npm run dev
```

### 4. Build for production  
```bash
npm run build