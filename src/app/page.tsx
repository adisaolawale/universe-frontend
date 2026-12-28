import Link from "next/link";
import { API_URL } from "@/lib/config";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24">
      <div className="text-center">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1 font-mono text-[11px] font-medium text-sky-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          COOKIE AUTH · OAUTH 2.0 · REFRESH FLOW
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Authentication
          </span>
          <br />
          <span className="font-mono text-3xl font-semibold tracking-tight text-sky-400 sm:text-4xl lg:text-5xl">
            test_client
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Exercise HttpOnly cookies, session restore, token refresh, logout, and Google OAuth
          against your Universe API — with a clear dashboard for debugging.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/signup" className="btn btn-primary !px-5 !py-2.5">
            Create account
          </Link>
          <Link href="/login" className="btn btn-ghost !px-5 !py-2.5">
            Sign in
          </Link>
          <Link href="/dashboard" className="btn btn-ghost !px-5 !py-2.5 font-mono !text-xs">
            Open dashboard →
          </Link>
        </div>

        <div className="mx-auto mt-7 inline-flex max-w-full items-center gap-2 rounded-lg border border-[var(--border)] bg-[#06080c] px-3 py-1.5 font-mono text-[11px] text-[var(--text-dim)]">
          <span className="rounded bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-sky-400">
            BASE
          </span>
          <code className="truncate text-slate-300">{API_URL}</code>
        </div>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card group p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-sky-400 transition-colors group-hover:border-sky-400/40">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">01 · SEC</span>
          </div>
          <h3 className="font-semibold text-[var(--text)]">HttpOnly cookies</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
            access_token + refresh_token are set by the API. JavaScript never sees them — only the browser sends them.
          </p>
        </div>

        <div className="card group p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-emerald-400 transition-colors group-hover:border-emerald-400/40">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">02 · JWT</span>
          </div>
          <h3 className="font-semibold text-[var(--text)]">Auto refresh</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
            On 401 token_expired the client calls /api/auth/refresh once and retries. Dashboard shows the result live.
          </p>
        </div>

        <div className="card group p-5 transition-colors hover:border-[var(--border-strong)] sm:col-span-2 sm:p-6 lg:col-span-1">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-amber-400 transition-colors group-hover:border-amber-400/40">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">03 · SSO</span>
          </div>
          <h3 className="font-semibold text-[var(--text)]">Google Sign-In</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
            Redirect flow via Better Auth. Requires GOOGLE_CLIENT_ID / SECRET on the backend and the correct callback URI.
          </p>
        </div>
      </div>

      <div className="card mt-10 overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <h2 className="ml-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              PREFLIGHT_CHECKLIST.md
            </h2>
          </div>
          <span className="badge badge-muted">3 steps</span>
        </div>
        <div className="space-y-3 p-5 text-sm text-[var(--text-muted)] sm:p-6">
          <ol className="list-decimal space-y-3 pl-5 marker:font-mono marker:text-xs marker:text-sky-400">
            <li>
              Set{" "}
              <code className="rounded border border-[var(--border)] bg-[#06080c] px-1.5 py-0.5 text-xs text-sky-300">
                FRONTEND_URL
              </code>{" "}
              on the backend to this site's exact origin (e.g.{" "}
              <code className="rounded border border-[var(--border)] bg-[#06080c] px-1.5 py-0.5 text-xs text-sky-300">
                http://localhost:3000
              </code>
              ).
            </li>
            <li>
              Cross-domain (Vercel + Render) uses{" "}
              <code className="rounded border border-[var(--border)] bg-[#06080c] px-1.5 py-0.5 text-xs text-sky-300">
                SameSite=None; Secure
              </code>
              . Safari / Firefox / Brave may block cookies — prefer Chrome for the first pass.
            </li>
            <li>
              Google: set credentials on the backend and add the callback URL{" "}
              <code className="break-all rounded border border-[var(--border)] bg-[#06080c] px-1.5 py-0.5 text-xs text-sky-300">
                {API_URL}/api/auth/callback/google
              </code>
              .
            </li>
          </ol>
          <p className="border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-dim)]">
            API base: <code className="text-sky-400/90">{API_URL}</code>
          </p>
        </div>
      </div>
    </div>
  );
}
