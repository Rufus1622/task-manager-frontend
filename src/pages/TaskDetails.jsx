
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTask() {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest(`/api/tasks/${id}`);
        setTask(data.task || data.data || data);
      } catch (err) {
        setError(err.message || "Unable to load task.");
      } finally {
        setLoading(false);
      }
    }

    fetchTask();
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await apiRequest(`/api/tasks/${id}`, {
        method: "DELETE"
      });

      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to delete task.");
      setDeleting(false);
    }
  }

  if (loading) {
    return <p className="page-message">Loading task...</p>;
  }

  if (error && !task) {
    return (
      <div className="page-message">
        <p className="error">{error}</p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  if (!task || !task.id) {
    return <p className="page-message">Task not found.</p>;
  }

  return (
    <div className="details-container">
      <Link to="/dashboard">← Back to Dashboard</Link>

      <div className="details-card">
        <h1>{task.title}</h1>

        <p className="details-description">
          {task.description || "No description provided."}
        </p>

        <p>
          <strong>Status:</strong> {task.status}
        </p>

        <p>
          <strong>Task ID:</strong> {task.id}
        </p>

        <p>
          <strong>Created At:</strong>{" "}
          {task.created_at
            ? new Date(task.created_at).toLocaleString()
            : "Not available"}
        </p>

        {error && <p className="error">{error}</p>}

        <div className="task-actions">
          <Link
            to={`/tasks/${task.id}/edit`}
            className="edit-btn"
          >
            Edit Task
          </Link>

          <button
            className="delete-btn"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete Task"}
          </button>
        </div>
      </div>
    </div>
  );
}
