"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error); return; }
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) { toast.error("Account created — please log in."); router.push("/login"); }
      else { toast.success("Welcome to LinkBoard!"); router.push("/dashboard"); router.refresh(); }
    } catch { toast.error("Something went wrong"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-sand-50 dark:bg-ink-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="font-display text-3xl font-semibold tracking-tight">Link<span className="text-accent">Board</span></Link>
          <p className="mt-2 text-sm text-ink-400">Create your account</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-2xl p-6 space-y-4 shadow-sm">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-ink-200 dark:border-ink-700 bg-sand-50 dark:bg-ink-800 text-sm transition-all outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="Your name" required />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-ink-200 dark:border-ink-700 bg-sand-50 dark:bg-ink-800 text-sm transition-all outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1.5">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-ink-200 dark:border-ink-700 bg-sand-50 dark:bg-ink-800 text-sm transition-all outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="Min 6 characters" minLength={6} required />
          </div>
          <button type="submit" disabled={loading} className="w-full py-2.5 rounded-xl bg-ink-900 dark:bg-ink-100 text-white dark:text-ink-900 font-medium text-sm transition-colors hover:bg-ink-800 dark:hover:bg-ink-200 disabled:opacity-50">
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="text-center text-sm text-ink-400 mt-4">
          Have an account? <Link href="/login" className="text-accent hover:text-accent-dark font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
