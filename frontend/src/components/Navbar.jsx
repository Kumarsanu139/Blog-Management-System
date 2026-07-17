import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const themeMenuRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
        setShowThemeMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const getThemeIcon = (currentTheme) => {
    switch (currentTheme) {
      case "light":
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707-.707M12 17a5 5 0 100-10 5 5 0 000 10z" />
          </svg>
        );
      case "dark":
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        );
      case "system":
      default:
        return (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
    }
  };

  const navLinks = [
    {
      to: "/",
      label: "Dashboard",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      to: "/posts/new",
      label: "New Post",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
  ];

  const adminLinks = user?.is_staff
    ? [
        {
          to: "/admin/users",
          label: "Manage Users",
          icon: (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ),
        },
      ]
    : [];

  const allNavItems = [...navLinks, ...adminLinks];

  // Helper to render Sidebar Content
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand logo */}
      <div className="flex items-center gap-3 mb-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-primary to-indigo-400 text-lg font-bold text-white shadow-md">
          B
        </span>
        <span className="text-xl font-bold tracking-tight text-text-base">BlogHub</span>
      </div>

      {user ? (
        <div className="flex flex-col flex-1">
          {/* User profile brief card */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-bg-elevated border border-border-base/50 mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary font-bold text-sm">
              {user.username[0].toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate text-text-base">@{user.username}</p>
              <p className="text-xs text-text-muted truncate">{user.is_staff ? "Administrator" : "Author"}</p>
            </div>
          </div>

          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Menu Navigation
          </p>

          {/* Links list */}
          <div className="space-y-1">
            {allNavItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-theme duration-200 ${
                    isActive
                      ? "bg-brand-primary/10 text-brand-primary"
                      : "text-text-secondary hover:bg-bg-elevated hover:text-text-base"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Bottom Actions section */}
          <div className="mt-auto space-y-1.5 pt-6 border-t border-border-base">
            {/* Theme switcher dropdown toggle */}
            <div className="relative" ref={themeMenuRef}>
              <button
                type="button"
                onClick={() => setShowThemeMenu((prev) => !prev)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-text-secondary hover:bg-bg-elevated hover:text-text-base transition-theme"
              >
                <div className="flex items-center gap-3">
                  {getThemeIcon(theme)}
                  <span className="capitalize">{theme} Theme</span>
                </div>
                <svg
                  className={`h-4 w-4 text-text-muted transition-transform duration-200 ${
                    showThemeMenu ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Theme menu items dropdown */}
              {showThemeMenu && (
                <div className="absolute left-0 right-0 bottom-full mb-2 z-30 rounded-xl border border-border-base bg-bg-surface shadow-lg overflow-hidden animate-scaleUp">
                  {["light", "dark", "system"].map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setTheme(t);
                        setShowThemeMenu(false);
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium capitalize text-left hover:bg-bg-elevated ${
                        theme === t ? "text-brand-primary bg-brand-primary/5 font-semibold" : "text-text-secondary"
                      }`}
                    >
                      {getThemeIcon(t)}
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-state-error hover:bg-red-50 dark:hover:bg-red-950/20 transition-theme"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col flex-1 justify-start">
          <Link
            to="/login"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-brand-primary hover:bg-brand-primary/10 transition-theme"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign In
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Top Header */}
      <header className="flex md:hidden items-center justify-between bg-bg-surface border-b border-border-base px-4 py-3.5 sticky top-0 z-30">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-brand-primary to-indigo-400 text-sm font-bold text-white shadow-sm">
            B
          </span>
          <span className="text-lg font-bold tracking-tight text-text-base">BlogHub</span>
        </Link>
        
        <button
          onClick={() => setIsMobileOpen(true)}
          className="p-1 rounded-lg text-text-secondary hover:bg-bg-elevated focus:outline-none"
          aria-label="Open navigation menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Mobile Sidebar Navigation Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          
          {/* Drawer card body */}
          <aside className="relative flex w-64 max-w-xs flex-col bg-bg-surface p-5 border-r border-border-base animate-slideInLeft z-10 h-full">
            <button
              onClick={() => setIsMobileOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-text-muted hover:bg-bg-elevated focus:outline-none"
              aria-label="Close menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Desktop Permanent Sidebar */}
      <aside className="hidden md:flex flex-col w-64 lg:w-72 border-r border-border-base bg-bg-surface px-5 py-6 shrink-0 min-h-screen sticky top-0">
        <SidebarContent />
      </aside>
    </>
  );
}
