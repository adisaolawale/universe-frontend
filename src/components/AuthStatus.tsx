"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "@/lib/auth-client";
import { getUserData, getSession, refreshAccessToken } from "@/lib/api";
import { API_URL } from "@/lib/config";
import Link from "next/link";

type UserData = {
  success?: boolean;
  user?: any;
  message?: string;
  code?: string;
};

export default function AuthStatus() {
  const { data: session, isPending, error: sessionError, refetch } = useSession();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [userDataStatus, setUserDataStatus] = useState<number | null>(null);
  const [rawSession, setRawSession] = useState<any>(null);
  const [loadingUser, setLoadingUser] = useState(false);
  const [refreshResult, setRefreshResult] = useState<string | null>(null);
  const [cookieInfo, setCookieInfo] = useState<string>("");

  const loadUserData = async () => {
    setLoadingUser(true);
    try {
      const { status, data } = await getUserData();
      setUserDataStatus(status);
      setUserData(data);
    } catch (e: any) {
      setUserData({ success: false, message: e?.message || "Network error" });
      setUserDataStatus(0);
    } finally {
      setLoadingUser(false);
    }
  };

  const loadRawSession = async () => {
    const s = await getSession();
    setRawSession(s);
  };

  const handleRefresh = async () => {
    setRefreshResult("Refreshing…");
    const ok = await refreshAccessToken();
    setRefreshResult(
      ok
        ? "Refresh succeeded — new access_token cookie issued"
        : "Refresh failed (refresh_expired or no cookie)"
    );
    if (ok) {
      await refetch();
      await loadUserData();
      await loadRawSession();
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setUserData(null);
    setRawSession(null);
    setUserDataStatus(null);
    window.location.href = "/login";
  };

  useEffect(() => {
    setCookieInfo(
      document.cookie
        ? `Visible (non-HttpOnly) cookies: ${document.cookie}`
        : "No non-HttpOnly cookies visible (expected — auth cookies are HttpOnly)"
    );
    loadRawSession();
    if (session?.user) loadUserData();
  }, [session?.user?.id]);

  if (isPending) {
    return (
      <div className="card p-10 text-center">
        <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
          Checking session…
        </p>
      </div>
    );
  }

  const isLoggedIn = Boolean(session?.user);

  return (
    <div className="space-y-4">
      {/* Session card */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
              Session
            </h2>
            {isLoggedIn ? (
              <span className="badge badge-success">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Signed in
              </span>
            ) : (
              <span className="badge badge-warning">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Not signed in
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {isLoggedIn ? (
              <>
                <button onClick={handleRefresh} className="btn btn-ghost !py-1.5 !px-3 !text-xs font-mono">
                  Force refresh
                </button>
                <button
                  onClick={loadUserData}
                  disabled={loadingUser}
                  className="btn btn-ghost !py-1.5 !px-3 !text-xs font-mono"
                >
                  {loadingUser ? "Loading…" : "Reload user data"}
                </button>
                <button onClick={handleSignOut} className="btn btn-danger !py-1.5 !px-3 !text-xs font-mono">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-primary !py-1.5 !px-3 !text-xs">
                  Sign in
                </Link>
                <Link href="/signup" className="btn btn-ghost !py-1.5 !px-3 !text-xs">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="px-5 py-5 sm:px-6">
          {refreshResult && (
            <div className={`alert mb-4 font-mono !text-xs ${refreshResult.includes("succeeded") ? "alert-success" : "alert-warn"}`}>
              {refreshResult}
            </div>
          )}

          {sessionError && (
            <div className="alert alert-error mb-4 font-mono !text-xs">
              Session error: {String(sessionError)}
            </div>
          )}

          {isLoggedIn && session?.user ? (
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[#06080c] p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                  User ID
                </dt>
                <dd className="mt-1 break-all font-mono text-xs text-sky-300">{session.user.id}</dd>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[#06080c] p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                  Email
                </dt>
                <dd className="mt-1 font-mono text-xs text-[var(--text)]">{session.user.email}</dd>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[#06080c] p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                  Name
                </dt>
                <dd className="mt-1 text-xs font-medium text-[var(--text)]">
                  {session.user.name || "—"}
                </dd>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[#06080c] p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                  Verified
                </dt>
                <dd className="mt-1">
                  {session.user.emailVerified ? (
                    <span className="badge badge-success">Yes</span>
                  ) : (
                    <span className="badge badge-warning">No</span>
                  )}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">
              Sign in to see your session details and test protected endpoints.
            </p>
          )}
        </div>
      </div>

      {/* Cookie check */}
      <div className="card overflow-hidden">
        <div className="border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
              Cookie check
            </h2>
            <span className="badge badge-muted">HttpOnly</span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-dim)]">
            Auth cookies are HttpOnly — JS cannot read them. Success is proven by protected API calls.
          </p>
        </div>
        <div className="px-5 py-4 sm:px-6">
          <pre className="pre-box">{cookieInfo}</pre>
          <p className="mt-2.5 font-mono text-[11px] text-[var(--text-dim)]">
            API · <code className="text-sky-400/80">{API_URL}</code>
          </p>
        </div>
      </div>

      {/* Protected API */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
              GET
            </span>
            <div>
              <h2 className="font-mono text-xs font-semibold text-[var(--text)]">/api/user/data</h2>
            </div>
          </div>
          {userDataStatus !== null && (
            <span
              className={`badge ${
                userDataStatus === 200 ? "badge-success" : "badge-warning"
              }`}
            >
              {userDataStatus === 200 ? "200 OK" : `${userDataStatus}`}
            </span>
          )}
        </div>
        <div className="px-5 py-4 sm:px-6">
          <pre className="pre-box">
            {userData ? JSON.stringify(userData, null, 2) : "Not loaded yet — sign in and click Reload"}
          </pre>
        </div>
      </div>

      {/* Raw session */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3 sm:px-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            Raw Better Auth session
          </h2>
          <button
            onClick={loadRawSession}
            className="font-mono text-xs font-medium text-sky-400 transition-colors hover:text-sky-300"
          >
            Reload
          </button>
        </div>
        <div className="px-5 py-4 sm:px-6">
          <pre className="pre-box">
            {rawSession ? JSON.stringify(rawSession, null, 2) : "null / not loaded"}
          </pre>
        </div>
      </div>
    </div>
  );
}
