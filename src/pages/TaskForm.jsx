
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

export default function TaskForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditing) return;

    async function fetchTask() {
      try {
        const data = await apiRequest(`/api/tasks/${id}`);
        const task = data.task || data.data || data;

        setTitle(task.title || "");
        setDescription(task.description || "");
        setStatus(task.status || "pending");
      } catch (err) {
        setError(err.message);
      } finally {
        setFetching(false);
      }
    }

    fetchTask();
  }, [id, isEditing]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setLoading(true);

      const taskData = {
        title: title.trim(),
        description: description.trim(),
        status
      };

      if (isEditing) {
        await apiRequest(`/api/tasks/${id}`, {
          method: "PUT",
          body: JSON.stringify(taskData)
        });
      } else {
        await apiRequest("/api/tasks", {
          method: "POST",
          body: JSON.stringify(taskData)
        });
      }

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (fetching) {
    return <p className="page-message">Loading task...</p>;
  }

  return (
    <div className="form-container">
      <Link to="/dashboard">← Back to Dashboard</Link>

      <form className="task-form" onSubmit={handleSubmit}>
        <h1>{isEditing ? "Edit Task" : "Create New Task"}</h1>

        {error && <p className="error">{error}</p>}

        <label>Task Title</label>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="5"
        />

        <label>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : isEditing
              ? "Update Task"
              : "Create Task"}
        </button>
      </form>
    </div>
  );
}
