import { ArrowRightCircle, Sparkles, Trash2 } from "lucide-react";

const STATUS_FLOW = {
  pending: "in-progress",
  "in-progress": "completed",
  completed: "pending",
};

const priorityStyles = {
  low: "theme-muted theme-border theme-soft",
  medium: "text-sun border-sun/30 bg-sun/10",
  high: "text-rose border-rose/30 bg-rose/10",
};

const statusStyles = {
  pending: "text-ink theme-soft theme-border",
  "in-progress": "text-sky bg-sky/10 border-sky/20",
  completed: "text-mint bg-mint/10 border-mint/20",
};

const TaskCard = ({ task, onAdvanceStatus, onDelete, disabled }) => (
  <article className="glass-panel group bg-panel/90 p-5 transition-all duration-150 hover:-translate-y-1">
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">{task.title}</h3>
        <p className="theme-muted mt-2 text-sm">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onDelete(task._id)}
        disabled={disabled}
        className="theme-border theme-muted rounded-full border p-2 transition-all duration-150 hover:border-rose/40 hover:text-rose disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Trash2 size={16} />
      </button>
    </div>

    <div className="mb-5 flex flex-wrap gap-2">
      <span className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[task.status]}`}>
        {task.status}
      </span>
      <span className={`rounded-full border px-3 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}>
        {task.priority} priority
      </span>
      <span className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accentSoft px-3 py-1 text-xs font-medium text-accent">
        <Sparkles size={12} />
        {task.focusScore} focus
      </span>
    </div>

    <button
      type="button"
      onClick={() => onAdvanceStatus(task._id, STATUS_FLOW[task.status])}
      disabled={disabled}
      className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-sky disabled:cursor-not-allowed disabled:opacity-60"
    >
      <ArrowRightCircle size={16} />
      Move to {STATUS_FLOW[task.status].replace("-", " ")}
    </button>
  </article>
);

export default TaskCard;
