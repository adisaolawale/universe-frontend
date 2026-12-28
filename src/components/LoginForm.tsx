"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { API_URL } from "@/lib/config";
import Link from "next/link";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const { error: err } = await signIn.email({
        email: email.trim(),
        password,
      });

      if (err) {
        const code = (err as any)?.code || "";
        if (code === "EMAIL_NOT_VERIFIED") {
          setInfo(
            "Email not verified. A new verification link was sent — check your inbox (or the backend console in local dev)."
          );
        } else {
          setError(err.message || "Sign in failed");
        }
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (e: any) {
      setError(e?.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setGoogleLoading(true);
    try {
      await signIn.social({
        provider: "google",
        callbackURL:
          typeof window !== "undefined" ? `${window.location.origin}/dashboard` : "/dashboard",
      });
    } catch (e: any) {
      setError(
        e?.message ||
          "Google sign-in failed. Ensure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set on the backend."
      );
      setGoogleLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[420px]">
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-dim)]">
            auth / login
          </span>
        </div>

        <div className="p-7 sm:p-8">
          <div className="mb-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-sky-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-[var(--text)]">Welcome back</h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Sign in with cookies against your Universe API
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="label">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="label">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="••••••••"
              />
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {info && <div className="alert alert-warn">{info}</div>}

            <button type="submit" disabled={loading} className="btn btn-primary w-full !py-2.5">
              {loading ? (
                <>
                  <Spinner /> Signing in…
                </>
              ) : (
                "Sign in with email"
              )}
            </button>
          </form>

          <div className="divider my-6">or</div>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={googleLoading}
            className="btn btn-ghost w-full !py-2.5"
          >
            <GoogleIcon />
            {googleLoading ? "Redirecting…" : "Continue with Google"}
          </button>

          <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
            No account?{" "}
            <Link href="/signup" className="link">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[11px] text-[var(--text-dim)]">
        API · <code className="text-sky-400/80">{API_URL}</code>
      </p>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}
