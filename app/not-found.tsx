import type { Metadata } from "next"
import Link from "next/link"

import { Logo } from "@/components/logo"
import { buttonVariants } from "@/components/ui/button"

const GITHUB_REPO = "https://github.com/andi-nugroho/notchly"
const ISSUES_URL = `${GITHUB_REPO}/issues/new`

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "That address does not match a page on Notchly. Head back home or jump straight into the docs.",
  robots: {
    index: false,
    follow: false,
  },
}

const destinations = [
  {
    href: "/",
    label: "Home",
    detail: "Overview, live playground, and quick start.",
  },
  {
    href: "/docs",
    label: "Documentation",
    detail: "Install steps, toast API, and styling guides.",
  },
  {
    href: "/changelog",
    label: "Changelog",
    detail: "Every Notchly release, newest first.",
  },
]

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-linear-to-b from-muted/40 to-transparent"
      />

      <header className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          className="flex items-center gap-2 text-base font-medium sm:text-lg"
          href="/"
        >
          <Logo className="size-5" title={null} />
          notchly
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link className="hover:text-foreground" href="/docs">
            Docs
          </Link>
          <Link className="hover:text-foreground" href="/changelog">
            Changelog
          </Link>
          <a
            className="hover:text-foreground"
            href={GITHUB_REPO}
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </nav>
      </header>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground shadow-xs">
            <span className="size-1.5 rounded-full bg-amber-500" />
            404 · Page Not Found
          </span>

          <h1 className="mt-4 text-3xl font-medium tracking-tight text-balance sm:text-4xl">
            This page slipped out of the notch
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
            The address you opened does not match anything on Notchly. It may be
            mistyped, outdated, or never published. Nothing is broken, and the
            toasts are still one link away.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Link className={buttonVariants({ size: "lg" })} href="/">
              Back home
            </Link>
            <Link
              className={buttonVariants({ size: "lg", variant: "outline" })}
              href="/docs"
            >
              Read the docs
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-3">
          {destinations.map((destination) => (
            <li key={destination.href}>
              <Link
                className="group flex h-full flex-col gap-1 rounded-xl border border-border bg-muted/15 p-4 transition-colors hover:border-foreground/20 hover:bg-muted/30 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                href={destination.href}
              >
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  {destination.label}
                  <span
                    aria-hidden="true"
                    className="text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </span>
                <span className="text-xs leading-5 text-muted-foreground">
                  {destination.detail}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-xl text-sm leading-6 text-muted-foreground">
          Followed a link from this site and landed here?{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4 hover:text-foreground/80"
            href={ISSUES_URL}
            rel="noreferrer"
            target="_blank"
          >
            Open an issue
          </a>{" "}
          and we will point it at the right page.
        </p>
      </div>

      <footer className="mx-auto flex w-full max-w-5xl flex-col gap-2 border-t border-border px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>&copy; 2026 Notchly</p>
        <p className="inline-flex items-center gap-1">
          <span>Built by</span>
          <a
            aria-label="x/twitter"
            className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground hover:underline"
            href="https://andidelouise.id"
            rel="noreferrer"
            target="_blank"
          >
            <img
              alt="dev"
              className="size-4 rounded-full"
              height="auto"
              src="https://github.com/andi-nugroho.png"
              width="auto"
            />
            Dev
          </a>
        </p>
      </footer>
    </main>
  )
}
