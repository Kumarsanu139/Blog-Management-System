import { useEffect, useState } from "react";
import client from "../api/client.js";
import { useToast } from "../context/ToastContext.jsx";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";

export default function AdminUsers() {
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    is_staff: false,
  });
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const loadUsers = () => {
    client
      .get("/accounts/users/")
      .then((res) => setUsers(res.data.results ?? res.data))
      .catch(() => setError("Could not load users."))
      .finally(() => setLoading(false));
  };

  useEffect(loadUsers, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const createUser = async (e) => {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      await client.post("/accounts/users/", form);
      addToast(`User "@${form.username}" created successfully!`, "success");
      setForm({ username: "", email: "", password: "", is_staff: false });
      loadUsers();
    } catch (err) {
      const data = err.response?.data;
      const errorMsg = data ? Object.values(data).flat().join(" ") : "Could not create user.";
      setError(errorMsg);
      addToast("Failed to create user.", "error");
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="h-6 w-32 bg-border-base animate-pulse rounded-lg" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="h-20 bg-border-base animate-pulse rounded-2xl" />
          <div className="h-20 bg-border-base animate-pulse rounded-2xl" />
          <div className="h-20 bg-border-base animate-pulse rounded-2xl" />
        </div>
        <div className="h-80 bg-border-base animate-pulse rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-text-base">
          Manage Users
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Admin dashboard for creating and reviewing system users.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4 bg-bg-surface border-border-base p-4 md:p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <strong className="block text-2xl font-extrabold text-text-base">
              {users.length}
            </strong>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Total Users
            </span>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-bg-surface border-border-base p-4 md:p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <strong className="block text-2xl font-extrabold text-text-base">
              {users.filter((u) => u.is_staff).length}
            </strong>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Admin Users
            </span>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-bg-surface border-border-base p-4 md:p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div>
            <strong className="block text-2xl font-extrabold text-text-base">
              Secure
            </strong>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Role-Based Access
            </span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Create user Form Card */}
        <Card className="md:col-span-1 shadow-md border-border-base">
          <h2 className="text-lg font-bold text-text-base mb-4">
            Create User Account
          </h2>
          
          {error && (
            <div className="mb-4 p-3 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 text-xs font-semibold text-state-error flex gap-1.5 items-center animate-fadeIn">
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={createUser} className="space-y-4">
            <Input
              name="username"
              label="Username"
              value={form.username}
              onChange={handleChange}
              placeholder="e.g. charlie"
              required
              disabled={creating}
            />
            <Input
              name="email"
              type="email"
              label="Email Address"
              value={form.email}
              onChange={handleChange}
              placeholder="charlie@example.com"
              disabled={creating}
            />
            <Input
              name="password"
              type="password"
              label="Password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              disabled={creating}
            />
            
            <label className="flex items-center gap-2.5 cursor-pointer py-1">
              <input
                name="is_staff"
                type="checkbox"
                checked={form.is_staff}
                onChange={handleChange}
                disabled={creating}
                className="h-4 w-4 rounded border-border-base text-brand-primary focus:ring-brand-primary"
              />
              <span className="text-sm font-semibold text-text-secondary">
                Grant admin (staff) access
              </span>
            </label>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              loading={creating}
            >
              Create Account
            </Button>
          </form>
        </Card>

        {/* Existing Users Table Card */}
        <Card className="md:col-span-2 shadow-md border-border-base overflow-hidden">
          <h2 className="text-lg font-bold text-text-base mb-4">
            Existing Accounts
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border-base text-text-muted font-bold text-xs uppercase tracking-wider">
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4 text-right">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base/50">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-bg-elevated/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-text-base">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary font-bold text-xs">
                          {u.username[0].toUpperCase()}
                        </div>
                        <span>@{u.username}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-text-secondary truncate max-w-[180px]">
                      {u.email || <span className="text-text-muted">—</span>}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className={`inline-flex px-2 py-1 rounded-lg text-xs font-bold ${
                        u.is_staff
                          ? "bg-red-500/10 text-state-error border border-red-500/20"
                          : "bg-brand-primary/10 text-brand-primary border border-brand-primary/20"
                      }`}>
                        {u.is_staff ? "Admin" : "Author"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
