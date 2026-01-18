function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <li
      style={{
        textDecoration: task.completed ? "line-through" : "none",
        opacity: task.completed ? 0.5 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {task.text}

      <button onClick={() => deleteTask(task.id)}>❌</button>
    </li>
  );
}

export default TaskItem;
