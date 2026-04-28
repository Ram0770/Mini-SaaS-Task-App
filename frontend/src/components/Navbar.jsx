import { Flame, LogOut, Moon, Sun } from "lucide-react";

import { useTheme } from "../context/ThemeContext";

const Navbar = ({ user, onLogout }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-4 z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 rounded-[28px] border border-[rgb(var(--color-border)/0.8)] bg-panel/85 px-5 py-4 shadow-glass backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accentSoft text-accent">
          <Flame size={20} />
        </div>
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-ink">FocusForge</p>
          <p className="theme-muted text-sm">Sharper planning with less noise.</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--color-border)/0.8)] bg-panel px-4 py-2 text-sm font-medium text-ink transition-all duration-150 hover:-translate-y-0.5"
        >
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          {theme === "light" ? "Dark" : "Light"}
        </button>
        <div className="theme-soft theme-muted hidden rounded-full border px-4 py-2 text-sm sm:block">
          {user?.firstName ? `${user.firstName} ${user.lastName}` : user?.email}
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--color-border)/0.8)] bg-panel px-4 py-2 text-sm font-medium text-ink transition-all duration-150 hover:-translate-y-0.5"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
