"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) { toast.error(result.error); }
      else { toast.success("Welcome back!"); router.push("/dashboard"); router.refresh(); }
    } catch { toast.error("Something went wrong"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-sand-50 dark:bg-ink-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="font-display text-3xl font-semibold tracking-tight">Link<span className="text-accent">Board</span></Link>
          <p className="mt-2 text-sm text-ink-400">Sign in to your workspace</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-2xl p-6 space-y-4 shadow-sm">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-ink-200 dark:border-ink-700 bg-sand-50 dark:bg-ink-800 text-sm transition-all outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-ink-200 dark:border-ink-700 bg-sand-50 dark:bg-ink-800 text-sm transition-all outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="••••••••" required />
          </div>
          <button type="submit" disabled={loading} className="w-full py-2.5 rounded-xl bg-ink-900 dark:bg-ink-100 text-white dark:text-ink-900 font-medium text-sm transition-colors hover:bg-ink-800 dark:hover:bg-ink-200 disabled:opacity-50">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-center text-sm text-ink-400 mt-4">
          No account? <Link href="/register" className="text-accent hover:text-accent-dark font-medium">Sign up</Link>
        </p>
        <p className="text-center text-xs text-ink-300 mt-4">Demo: adambagrilafia@gmail.com / password123</p>
      </div>
    </div>
  );
}
