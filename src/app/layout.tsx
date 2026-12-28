import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// @ts-expect-error CSS imports are handled by Next.js during bundling.
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Universe · Auth",
  description: "Test cookie-based authentication and Google Sign-In against the Universe API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="bg-mesh min-h-full flex flex-col antialiased">
        <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#07090e]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[#0f141e] text-sky-400 shadow-inner transition-colors group-hover:border-sky-400/50">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                </svg>
              </span>
              <span className="flex items-center gap-2">
                <span className="font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-sky-300">
                  Universe
                </span>
                <span className="hidden rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-dim)] sm:inline-block">
                  auth-cli
                </span>
              </span>
            </Link>

            <nav className="flex items-center gap-1 sm:gap-1.5">
              <Link
                href="/dashboard"
                className="rounded-md px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-card)] hover:text-[var(--text)]"
              >
                Dashboard
              </Link>
              <Link
                href="/login"
                className="rounded-md px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-card)] hover:text-[var(--text)]"
              >
                Sign in
              </Link>
              <Link href="/signup" className="btn btn-primary !ml-1.5 !px-3 !py-1.5 !text-xs">
                Sign up
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-[var(--border)] bg-[#07090e]/60 py-5">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 font-mono text-[11px] text-[var(--text-dim)] sm:px-6">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              Universe Auth · Test Harness
            </span>
            <span>Next.js on Vercel · API on Render</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
