import AuthStatus from "@/components/AuthStatus";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] pb-5">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-400">
            /dashboard · inspector
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Auth dashboard
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Inspect session, cookies, protected responses, and refresh behaviour.
          </p>
        </div>
      </div>
      <AuthStatus />
    </div>
  );
}
