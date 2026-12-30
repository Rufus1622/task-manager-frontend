import { Link } from "react-router-dom";

export default function TaskCard({ task, onDelete }) {
  return (
    <div className="task-card">
      <div>
        <h3>{task.title}</h3>

        <p>{task.description || "No description provided."}</p>

        <span className={`status ${task.status}`}>
          {task.status || "pending"}
        </span>
      </div>

      <div className="task-actions">
        <Link to={`/tasks/${task.id}`}>View</Link>

        <button onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}