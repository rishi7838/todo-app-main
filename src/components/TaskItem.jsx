import { useState } from "react";

export default function TaskItem({ task, deleteTask, toggleComplete, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const overdue =
    task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  return (
    <li className={`task-item ${overdue ? "overdue" : ""}`}>
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span className={task.completed ? "completed" : ""}>
          {task.text} <em>({task.priority})</em>
          {task.dueDate && <small> Due: {task.dueDate}</small>}
        </span>
      )}
      <div className="actions">
        {isEditing ? (
          <button
            onClick={() => {
              editTask(task.id, newText);
              setIsEditing(false);
            }}
          >
            Save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}
        <button onClick={() => toggleComplete(task.id)}>
          {task.completed ? "Undo" : "Done"}
        </button>
        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </li>
  );
}
