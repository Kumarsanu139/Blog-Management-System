import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import Card from "../components/ui/Card.jsx";

export default function Login() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(username, password);
      addToast(`Welcome back, @${username}!`, "success");
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Invalid username or password."
      );
      addToast("Login failed. Please check your credentials.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4 py-8 relative">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border border-border-base relative overflow-hidden backdrop-blur-sm">
          {/* Logo badge and name */}
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-primary to-indigo-400 text-lg font-bold text-white shadow-md">
              B
            </span>
            <span className="text-xl font-bold tracking-tight text-text-base">BlogHub</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-text-base mb-2">Sign In</h1>
          <p className="text-sm text-text-secondary mb-6">
            Access your blog dashboard to read, write, and manage posts.
          </p>

          {error && (
            <div className="mb-5 p-3 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 text-xs font-semibold text-state-error flex gap-2 items-center animate-fadeIn">
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. alice"
              required
              disabled={submitting}
            />

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={submitting}
                  className="w-full rounded-xl border border-border-base bg-bg-surface pl-4 pr-16 py-2.5 text-sm text-text-base outline-none transition-theme duration-200 placeholder:text-text-muted focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 text-xs font-semibold text-text-muted hover:text-text-base transition-colors px-2 py-1 hover:bg-bg-elevated rounded-lg"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-4"
              loading={submitting}
            >
              Sign In
            </Button>
          </form>

          {/* Social login style divider */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border-base" />
            </div>
            <span className="relative bg-bg-surface px-3 text-xs font-bold uppercase tracking-wider text-text-muted">
              Or Connect With
            </span>
          </div>

          <Button
            variant="secondary"
            className="w-full flex items-center justify-center gap-2"
            onClick={() => setShowComingSoon(true)}
            disabled={submitting}
          >
            {/* Simple Google SVG Icon */}
            <svg className="h-4 w-4" viewBox="0 0 24 24" width="24" height="24">
              <g transform="matrix(1, 0, 0, 1, 0, 0)">
                <path d="M21.35,11.1H12v2.7h5.38C16.88,15.82,14.68,17,12,17c-3.14,0-5.7-2.56-5.7-5.7s2.56-5.7,5.7-5.7c1.37,0,2.62,0.48,3.6,1.47l2-2C16.1,3.56,14.18,3,12,3C6.7,3,2.4,7.3,2.4,12.6s4.3,9.6,9.6,9.6c5.5,0,9.15-3.87,9.15-9.3C21.15,12.22,21.05,11.66,21.35,11.1z" fill="currentColor" />
              </g>
            </svg>
            Sign in with Google
          </Button>

          {/* Seeding credentials help card */}
          <div className="mt-8 pt-5 border-t border-border-base text-center">
            <div className="text-[11px] font-semibold text-text-muted mb-2">
              DEMO ACCOUNTS (SEED DATABASE FIRST):
            </div>
            <div className="inline-flex flex-col gap-1 text-xs text-text-secondary font-medium bg-bg-elevated/50 p-3 rounded-xl border border-border-base/50 w-full">
              <div className="flex justify-between">
                <span>User: <strong className="text-text-base">alice</strong></span>
                <span>Password: <strong className="text-text-base">password123</strong></span>
              </div>
              <div className="flex justify-between">
                <span>Admin: <strong className="text-text-base">admin</strong></span>
                <span>Password: <strong className="text-text-base">admin123</strong></span>
              </div>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              Developed by{" "}
              <a
                href="mailto:kumarsanump12@gmail.com"
                className="font-semibold text-brand-primary hover:text-brand-hover hover:underline"
              >
                Kumarsanu
              </a>
            </p>
          </div>
        </Card>
      </div>

      {/* Coming Soon Modal overlay */}
      {showComingSoon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowComingSoon(false)}
          />
          <div
            className="relative w-full max-w-sm bg-bg-surface border border-border-base rounded-2xl p-6 shadow-xl z-10 text-center animate-scaleUp"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary mx-auto mb-4">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-text-base mb-2">Google Sign-In</h3>
            <p className="text-sm text-text-secondary mb-6">
              Google authentication is coming soon to this dashboard.
            </p>
            <Button
              className="w-full"
              variant="primary"
              onClick={() => setShowComingSoon(false)}
            >
              Okay, got it
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
