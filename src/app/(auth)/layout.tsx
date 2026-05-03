import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="relative min-h-svh overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        aria-hidden
      >
        <div className="absolute -left-1/4 top-0 size-[min(100vw,42rem)] rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 size-[min(100vw,36rem)] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <aside className="relative hidden flex-col justify-center border-border border-e bg-card/40 p-10 lg:flex lg:p-14">
          <div>
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
            >
              Lari
            </Link>
            <p className="mt-4 max-w-sm text-muted-foreground text-sm leading-relaxed">
              Subscription billing, usage meters, and revenue reporting in one
              workspace—built for teams that outgrow spreadsheets and ad hoc
              scripts.
            </p>
          </div>
        </aside>

        <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
    </main>
  )
}
