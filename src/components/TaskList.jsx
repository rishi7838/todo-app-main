import TaskItem from "./TaskItem";

export default function TaskList({ tasks, deleteTask, toggleComplete, editTask }) {
  if (!tasks.length) return <p className="no-tasks">No tasks yet...</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          editTask={editTask}
        />
      ))}
    </ul>
  );
}
