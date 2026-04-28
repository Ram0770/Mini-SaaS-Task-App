const AuthShell = ({ children }) => (
  <div className="relative min-h-screen overflow-hidden bg-app bg-hero-radial px-6 py-8 text-ink">
    <div className="absolute inset-0">
      <div className="absolute left-[-80px] top-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute bottom-8 right-[-40px] h-72 w-72 rounded-full bg-sky/10 blur-3xl" />
      <div className="absolute right-1/4 top-8 h-40 w-40 rounded-full bg-sun/20 blur-3xl" />
    </div>
    <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-6">
        <p className="inline-flex rounded-full border border-[rgb(var(--color-border)/0.8)] bg-panel/85 px-4 py-2 text-sm font-medium text-ink shadow-sm backdrop-blur">
          Bright workflow design for focused teams
        </p>
        <h1 className="max-w-2xl font-display text-5xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">
          Plan clearly. Ship faster. Keep momentum visible.
        </h1>
        <p className="theme-muted max-w-xl text-lg">
          FocusForge brings together tasks, focus scoring, and streak-based accountability in a workspace that feels energetic without becoming noisy.
        </p>
        <div className="grid max-w-xl gap-4 sm:grid-cols-3">
          {[
            ["10x", "clearer priorities"],
            ["24h", "daily focus visibility"],
            ["365", "consistency mindset"],
          ].map(([value, label]) => (
            <div key={label} className="glass-panel animate-float bg-panel/85 p-4">
              <p className="font-display text-3xl font-semibold text-ink">{value}</p>
              <p className="theme-muted mt-2 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>
      <section>{children}</section>
    </div>
  </div>
);

export default AuthShell;
