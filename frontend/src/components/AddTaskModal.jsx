import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

import useDebouncedValue from "../hooks/useDebouncedValue";

const AddTaskModal = ({ open, onClose, onSubmit, submitting }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [focusScore, setFocusScore] = useState(5);
  const debouncedTitle = useDebouncedValue(title, 350);

  useEffect(() => {
    if (!open) {
      setTitle("");
      setPriority("medium");
      setFocusScore(5);
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const isValid = debouncedTitle.trim().length >= 3;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    await onSubmit({
      title: debouncedTitle.trim(),
      priority,
      focusScore: Number(focusScore),
    });
  };

  return (
    <div className="theme-overlay fixed inset-0 z-40 flex items-center justify-center px-4 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-xl border-[rgb(var(--color-border)/0.8)] bg-panel/95 p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">New sprint item</p>
            <h2 className="font-display text-2xl font-semibold text-ink">Create a focus task</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="theme-border theme-muted rounded-full border p-2 transition-all duration-150 hover:bg-panel"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Task title</span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Design the analytics review flow"
              className="soft-input"
            />
            <span className="theme-muted mt-2 block text-xs">
              Debounced validation keeps task creation intentional.
            </span>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Priority</span>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="soft-input appearance-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Focus score</span>
              <input
                type="range"
                min="1"
                max="10"
                value={focusScore}
                onChange={(event) => setFocusScore(event.target.value)}
                className="w-full accent-accent"
              />
              <div className="mt-2 flex items-center gap-2 text-sm text-accent">
                <Sparkles size={14} />
                {focusScore}/10 productivity impact
              </div>
            </label>
          </div>

          <div className="theme-soft rounded-3xl border p-4">
            <p className="theme-muted text-xs uppercase tracking-[0.25em]">Live preview</p>
            <p className="mt-2 font-display text-xl text-ink">
              {debouncedTitle.trim() || "Your task title will appear here"}
            </p>
          </div>

          <button
            type="submit"
            disabled={!isValid || submitting}
            className="w-full rounded-2xl bg-ink px-4 py-3 font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-sky disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Creating task..." : "Create task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
