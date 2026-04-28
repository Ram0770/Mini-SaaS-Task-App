import { useMemo, useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";

import AuthShell from "../layouts/AuthShell";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const passwordRule = /^(?=.*[0-9])(?=.*[^A-Za-z0-9])(?=.{8,})/;

const AuthPage = () => {
  const [mode, setMode] = useState("login");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { loginUser, signupUser } = useAuth();
  const { showToast } = useToast();
  const passwordIsStrong = useMemo(() => passwordRule.test(password), [password]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (mode === "signup" && !passwordIsStrong) {
      showToast("Use at least 8 characters with a number and special symbol.", "error");
      return;
    }

    setSubmitting(true);

    try {
      if (mode === "login") {
        await loginUser({ email, password });
        showToast("Welcome back to FocusForge.", "success");
      } else {
        await signupUser({ firstName, lastName, email, password });
        showToast("Workspace created successfully.", "success");
      }
    } catch (error) {
      showToast(error.response?.data?.message || "Unable to authenticate right now.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <div className="glass-panel border-[rgb(var(--color-border)/0.8)] bg-panel/90 p-8 shadow-glass backdrop-blur">
        <div className="theme-soft mb-6 flex gap-2 rounded-full border p-1">
          {["login", "signup"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium capitalize transition-all duration-150 ${
                mode === option ? "bg-panel text-ink shadow-sm" : "theme-muted"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="font-display text-3xl font-semibold text-ink">
            {mode === "login" ? "Welcome back" : "Create your workspace"}
          </h2>
          <p className="theme-muted mt-2">
            {mode === "login"
              ? "Pick up where your last focused session ended."
              : "Tell us who you are and set a strong password to get started."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === "signup" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">First name</span>
                <div className="relative">
                  <UserRound className="theme-muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" size={18} />
                  <input
                    type="text"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    required
                    className="soft-input pl-11"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">Last name</span>
                <div className="relative">
                  <UserRound className="theme-muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" size={18} />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    required
                    className="soft-input pl-11"
                  />
                </div>
              </label>
            </div>
          ) : null}

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Email address</span>
            <div className="relative">
              <Mail className="theme-muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" size={18} />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="soft-input pl-11"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Password</span>
            <div className="relative">
              <LockKeyhole className="theme-muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
                className="soft-input pl-11 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="theme-muted absolute right-4 top-1/2 -translate-y-1/2 transition hover:text-ink"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {mode === "signup" ? (
              <div className="mt-2 flex items-center justify-between gap-3 text-xs">
                <span className="theme-muted">
                  Use at least 8 characters, one number, and one special symbol.
                </span>
                <span className={passwordIsStrong ? "font-medium text-mint" : "text-rose"}>
                  {password.length ? (passwordIsStrong ? "Strong password" : "Needs more strength") : ""}
                </span>
              </div>
            ) : null}
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-2xl bg-ink px-4 py-3 font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-sky disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>
      </div>
    </AuthShell>
  );
};

export default AuthPage;
