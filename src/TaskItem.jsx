function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.completed ? "task-item done" : "task-item"}>
      <div>
        <strong>{task.title}</strong>
        <br />
        Status: {task.completed ? "Complete" : "Not Complete"}
      </div>

      <div className="task-buttons">
        <button onClick={() => onToggle(task)}>
          {task.completed ? "Mark Incomplete" : "Mark Complete"}
        </button>
        <button className="delete-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;