import { useEffect, useState } from "react";
import { Plus, Sparkles, Target } from "lucide-react";

import Navbar from "../components/Navbar";
import DashboardStats from "../components/DashboardStats";
import TaskCard from "../components/TaskCard";
import AddTaskModal from "../components/AddTaskModal";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { createTask, deleteTask, fetchStats, fetchTasks, updateTask } from "../api/taskApi";

const DashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    dailyFocusScore: 0,
    completionStreak: 0,
    completedTasks: 0,
  });
  const [loading, setLoading] = useState(true);
  const [taskMutationLoading, setTaskMutationLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const loadDashboard = async () => {
    setLoading(true);

    try {
      const [taskItems, statPayload] = await Promise.all([fetchTasks(), fetchStats()]);
      setTasks(taskItems);
      setStats(statPayload);
    } catch (error) {
      showToast(error.response?.data?.message || "Unable to load your workspace.", "error");
      if (error.response?.status === 401) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleCreateTask = async (payload) => {
    setTaskMutationLoading(true);

    try {
      await createTask(payload);
      showToast("Task created and added to your forge.", "success");
      setModalOpen(false);
      await loadDashboard();
    } catch (error) {
      showToast(error.response?.data?.message || "Could not create task.", "error");
    } finally {
      setTaskMutationLoading(false);
    }
  };

  const handleAdvanceStatus = async (taskId, status) => {
    setTaskMutationLoading(true);

    try {
      await updateTask(taskId, { status });
      showToast(`Task moved to ${status.replace("-", " ")}.`, "success");
      await loadDashboard();
    } catch (error) {
      showToast(error.response?.data?.message || "Could not update task.", "error");
    } finally {
      setTaskMutationLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    setTaskMutationLoading(true);

    try {
      await deleteTask(taskId);
      showToast("Task removed from workspace.", "success");
      await loadDashboard();
    } catch (error) {
      showToast(error.response?.data?.message || "Could not delete task.", "error");
    } finally {
      setTaskMutationLoading(false);
    }
  };

  const displayName = user?.firstName ? `${user.firstName} ${user.lastName}` : user?.email;

  return (
    <div className="min-h-screen bg-app bg-hero-radial px-4 py-4 text-ink sm:px-6">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky/10 blur-3xl" />
      </div>

      <Navbar user={user} onLogout={logout} />

      <main className="mx-auto mt-8 flex w-full max-w-7xl flex-col gap-8">
        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass-panel bg-panel/90 p-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accentSoft px-3 py-1 text-sm font-medium text-accent">
              <Sparkles size={14} />
              Focus runway
            </div>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Good planning should feel energizing, not heavy.
            </h1>
            <p className="theme-muted mt-4 max-w-2xl">
              Keep today visible, assign meaningful focus weight, and build streaks that reinforce consistency.
            </p>
          </div>

          <div className="glass-panel flex flex-col justify-between bg-panel/90 p-6">
            <div>
              <p className="theme-muted text-sm font-medium">Workspace owner</p>
              <p className="mt-2 font-display text-2xl font-semibold text-ink">{displayName}</p>
              <p className="theme-muted mt-1 text-sm">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="primary-button mt-6 inline-flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add focus task
            </button>
          </div>
        </section>

        <DashboardStats stats={stats} loading={loading} />

        <section className="glass-panel bg-panel/90 p-6">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-sky/10 px-3 py-1 text-sm font-medium text-sky">
                <Target size={14} />
                Task workspace
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Active queue</h2>
              <p className="theme-muted mt-1">Every task stays private to your account and designed for momentum.</p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="hidden rounded-full border border-[rgb(var(--color-border)/0.8)] bg-panel px-4 py-2 text-sm font-medium text-ink transition-all duration-150 hover:bg-panel/80 sm:block"
            >
              New Task
            </button>
          </div>

          {loading ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="glass-panel animate-pulse bg-panel p-5">
                  <div className="theme-soft mb-4 h-6 w-2/3 rounded-full" />
                  <div className="theme-soft mb-4 h-4 w-1/3 rounded-full" />
                  <div className="mb-4 flex gap-2">
                    <div className="theme-soft h-8 w-20 rounded-full" />
                    <div className="theme-soft h-8 w-24 rounded-full" />
                  </div>
                  <div className="theme-soft h-10 w-40 rounded-full" />
                </div>
              ))}
            </div>
          ) : tasks.length ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onAdvanceStatus={handleAdvanceStatus}
                  onDelete={handleDeleteTask}
                  disabled={taskMutationLoading}
                />
              ))}
            </div>
          ) : (
            <div className="theme-soft rounded-3xl border border-dashed px-6 py-12 text-center">
              <p className="font-display text-2xl font-semibold text-ink">No tasks yet</p>
              <p className="theme-muted mt-3">
                Start by creating a focused, high-impact task for today.
              </p>
            </div>
          )}
        </section>
      </main>

      <AddTaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateTask}
        submitting={taskMutationLoading}
      />
    </div>
  );
};

export default DashboardPage;
