
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Plus,
  RefreshCw,
  LogOut,
  CheckCircle,
  Clock,
  ListTodo,
  Eye,
  Menu,
  X
} from "lucide-react";

import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  async function fetchTasks() {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest("/api/tasks");

      const taskList = Array.isArray(data)
        ? data
        : data.tasks || data.data || [];

      setTasks(taskList);
    } catch (err) {
      setError(err.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  const completed = tasks.filter(
    task => task.status === "completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "pending"
  ).length;

  return (
    <div className="app-layout">

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <h2 className="brand">TaskFlow.</h2>

        <nav>
          <Link to="/dashboard" className="nav-item active">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>
        </nav>

        <button className="logout-btn" onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-content">

        <header className="topbar">
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div>
            <h2>Dashboard</h2>
            <p>Welcome to your workspace</p>
          </div>

          <button className="refresh-btn" onClick={fetchTasks}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        <section className="welcome-section">
          <div>
            <h1>Manage your tasks efficiently.</h1>
            <p>Organize your work and track your progress.</p>
          </div>

          <Link to="/tasks/new" className="primary-btn">
            <Plus size={18} />
            Create Task
          </Link>
        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon blue">
              <ListTodo />
            </div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock />
            </div>
            <p>Pending Tasks</p>
            <h2>{pending}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle />
            </div>
            <p>Completed Tasks</p>
            <h2>{completed}</h2>
          </div>

        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>View and manage your tasks</p>
            </div>

            <Link to="/tasks/new" className="text-btn">
              + Add New
            </Link>
          </div>

          {loading && <p>Loading tasks...</p>}

          {error && (
            <div className="error-box">
              {error}
              <button onClick={fetchTasks}>Try Again</button>
            </div>
          )}

          {!loading && !error && tasks.length === 0 && (
            <div className="empty-state">
              <ListTodo size={40} />
              <h3>No tasks yet</h3>
              <p>Create your first task to get started.</p>
              <Link to="/tasks/new" className="primary-btn">
                <Plus size={18} />
                Create Task
              </Link>
            </div>
          )}

          <div className="tasks-grid">
            {!loading && !error && tasks.map(task => (
              <div className="modern-task-card" key={task.id}>

                <div className="task-card-top">
                  <span className={`task-status ${task.status}`}>
                    {task.status}
                  </span>
                </div>

                <h3>{task.title}</h3>

                <p>
                  {task.description || "No description available."}
                </p>

                <div className="task-card-bottom">
                  <span>Task #{task.id}</span>

                  <Link to={`/tasks/${task.id}`}>
                    <Eye size={16} />
                    View
                  </Link>
                </div>

              </div>
            ))}
          </div>

        </section>

      </main>
    </div>
  );
}
