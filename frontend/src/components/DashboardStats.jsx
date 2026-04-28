import { CheckCircle2, Flame, Layers3 } from "lucide-react";

const statCards = [
  {
    key: "dailyFocusScore",
    label: "Today's Focus Score",
    accent: "text-accent bg-accentSoft",
    icon: Flame,
  },
  {
    key: "completionStreak",
    label: "Completion Streak",
    accent: "text-sun bg-sun/20",
    icon: Layers3,
  },
  {
    key: "completedTasks",
    label: "Completed Tasks",
    accent: "text-sky bg-sky/10",
    icon: CheckCircle2,
  },
];

const DashboardStats = ({ stats, loading }) => (
  <section className="grid gap-4 md:grid-cols-3">
    {statCards.map(({ key, label, accent, icon: Icon }) => (
      <article key={key} className="glass-panel bg-panel/90 p-5">
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="theme-soft h-4 w-28 rounded-full" />
            <div className="theme-soft h-10 w-20 rounded-full" />
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="theme-muted text-sm font-medium">{label}</p>
              <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${accent}`}>
                <Icon size={18} />
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-display text-4xl font-semibold text-ink">{stats[key] || 0}</span>
              {key === "completionStreak" ? <span className="theme-muted pb-1 text-sm">days</span> : null}
            </div>
          </>
        )}
      </article>
    ))}
  </section>
);

export default DashboardStats;
