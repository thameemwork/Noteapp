import { useState } from "react";
import * as api from "../api";
import NoteIcon from "./NoteIcon";
import { BoltIcon, AnalyticsIcon, WarningIcon, EyeIcon, EyeOffIcon, SearchIcon, TagIcon } from "./Icons";

interface LoginPageProps {
  onLogin: (username: string, role: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password");
      return;
    }
    setLoading(true);
    try {
      const result = await api.login(username, password);
      onLogin(result.username, result.role);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-orange-50/30 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 font-['Inter',sans-serif] p-4">
      {/* Decorative background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#ff6b21]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-orange-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[920px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl shadow-slate-200/60 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden flex min-h-[560px]">

        {/* Left brand panel */}
        <div className="hidden lg:flex lg:w-[45%] bg-gradient-to-br from-[#ff6b21] via-[#ff7e3a] to-[#e55a10] relative overflow-hidden flex-col justify-between p-10">
          {/* Decorative shapes */}
          <div className="absolute inset-0">
            <div className="absolute -top-16 -left-16 w-64 h-64 bg-white/8 rounded-full" />
            <div className="absolute -bottom-20 -right-10 w-72 h-72 bg-white/5 rounded-full" />
            <div className="absolute top-1/2 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2" />
          </div>

          <div className="relative z-10 mt-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/15 backdrop-blur-sm rounded-xl mb-6 border border-white/10">
              <NoteIcon size={30} />
            </div>
            <h1 className="text-3xl font-extrabold mb-2 tracking-tight text-[#842d00]">
              NoteApp
            </h1>
            <p className="text-white/80 text-sm leading-relaxed max-w-[280px]">
              Your smart companion for organizing ideas, tasks, and inspiration.
            </p>
          </div>

          <div className="relative z-10 space-y-4 mb-6">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
              <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center shrink-0">
                <BoltIcon size={16} />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-[#842d00]">Rich Text Editor</h3>
                <p className="text-white/60 text-xs">Format with bold, lists & more</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
              <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center shrink-0">
                <AnalyticsIcon size={16} />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-[#842d00]">Analytics Dashboard</h3>
                <p className="text-white/60 text-xs">Track productivity & insights</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
              <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center shrink-0">
                <TagIcon size={16} />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-[#842d00]">Smart Tags & Search</h3>
                <p className="text-white/60 text-xs">Find anything instantly</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-white/30 text-xs">
            © 2026 NoteApp
          </div>
        </div>

        {/* Right login form */}
        <div className="w-full lg:w-[55%] flex items-center justify-center p-8 sm:p-12">
          <div className="w-full max-w-sm">
            {/* Mobile logo */}
            <div className="lg:hidden flex items-center gap-3 mb-10">
              <div className="w-11 h-11 bg-orange-50 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                <NoteIcon size={28} />
              </div>
              <span className="text-xl font-extrabold text-[#ff6b21]">NoteApp</span>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 tracking-tight">
              Welcome back
            </h2>
            <p className="text-slate-400 dark:text-slate-500 mb-8 text-sm">
              Sign in to continue to your notes
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 dark:bg-red-900/15 border border-red-100 dark:border-red-800/40 text-red-500 dark:text-red-400 px-4 py-3 rounded-xl text-sm flex items-center gap-2.5">
                  <WarningIcon size={16} /> {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#ff6b21]/40 focus:border-[#ff6b21] focus:bg-white dark:focus:bg-slate-800 transition-all text-sm"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full px-4 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#ff6b21]/40 focus:border-[#ff6b21] focus:bg-white dark:focus:bg-slate-800 transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 dark:text-slate-600 dark:hover:text-slate-400 cursor-pointer transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#ff6b21] hover:bg-[#e55a10] disabled:opacity-60 text-white font-bold rounded-xl shadow-lg shadow-[#ff6b21]/20 hover:shadow-[#ff6b21]/30 transition-all cursor-pointer flex items-center justify-center gap-2 text-sm mt-2"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
