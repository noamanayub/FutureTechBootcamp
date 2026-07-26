import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import iconLogo from "../assets/ravencourt-icon-logo.png";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">Est. MMXXVI</p>
        <h1 className="mt-4 text-7xl font-display text-primary">404</h1>
        <h2 className="mt-2 text-xl">This chamber does not exist</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The passage you sought has not been recorded in our estate ledger.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-outline">Return to the Estate</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl">A disturbance in the dining room</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something has gone amiss. Kindly refresh, or return to the entrance hall.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-primary"
          >
            Try again
          </button>
          <a href="/" className="btn-outline">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ravencourt — An Evening Reserved for the Worthy" },
      { name: "description", content: "A private estate dining establishment. Heritage cuisine, formal attire, candlelit evenings. Reservations by appointment." },
      { name: "author", content: "Ravencourt" },
      { property: "og:title", content: "Ravencourt — An Evening Reserved for the Worthy" },
      { property: "og:description", content: "A private estate dining establishment. Heritage cuisine, formal attire, candlelit evenings. Reservations by appointment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ravencourt — An Evening Reserved for the Worthy" },
      { name: "twitter:description", content: "A private estate dining establishment. Heritage cuisine, formal attire, candlelit evenings. Reservations by appointment." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/44a712ba-ac14-4f2c-abbf-f10fc50ba5c1" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/44a712ba-ac14-4f2c-abbf-f10fc50ba5c1" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Cormorant+SC:wght@500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}

const NAV = [
  { to: "/estate", label: "The Estate" },
  { to: "/dining", label: "Dining" },
  { to: "/reservations", label: "Reservations" },
] as const;

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground border-b border-[color:var(--color-gold)]/30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={iconLogo} alt="Ravencourt" className="h-11 w-11 object-contain" width={44} height={44} />
          <span className="hidden sm:block">
            <span className="block font-display text-lg leading-none tracking-wider">RAVENCOURT</span>
            <span className="block eyebrow mt-1 text-[0.6rem]" style={{ letterSpacing: "0.28em" }}>Est. MMXXVI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="font-caps text-sm uppercase tracking-[0.24em] text-primary-foreground/85 hover:text-[color:var(--color-gold)] transition-colors"
              activeProps={{ className: "font-caps text-sm uppercase tracking-[0.24em] text-[color:var(--color-gold)]" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link to="/reservations" className="hidden md:inline-flex btn-outline text-xs" style={{ padding: "0.6rem 1.1rem" }}>
          Reserve
        </Link>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          className="md:hidden flex flex-col justify-center gap-[5px] p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-[2px] w-6 bg-[color:var(--color-gold)] transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-[2px] w-6 bg-[color:var(--color-gold)] transition ${open ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-6 bg-[color:var(--color-gold)] transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[color:var(--color-espresso)] border-t border-[color:var(--color-gold)]/30">
          <ul className="flex flex-col divide-y divide-[color:var(--color-gold)]/20 px-5">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="flex items-center justify-between py-5 font-caps uppercase tracking-[0.24em] text-primary-foreground hover:text-[color:var(--color-gold)]">
                  <span>{n.label}</span>
                  <span className="text-[color:var(--color-gold)]">›</span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/reservations" className="flex items-center justify-between py-5 font-caps uppercase tracking-[0.24em] text-[color:var(--color-gold)]">
                <span>Reserve a Table</span>
                <span>›</span>
              </Link>
            </li>
          </ul>
          <div className="flex items-center justify-center gap-6 px-5 py-6 text-[color:var(--color-gold)]/80">
            <span aria-hidden>✦</span>
            <span className="eyebrow">Timeless Dining · Historic Elegance</span>
            <span aria-hidden>✦</span>
          </div>
        </div>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 flex items-start gap-4">
          <img src={iconLogo} alt="" className="h-16 w-16 object-contain" width={64} height={64} loading="lazy" />
          <div>
            <p className="font-display text-2xl tracking-wider">RAVENCOURT</p>
            <p className="eyebrow mt-1">Timeless Dining · Historic Elegance</p>
            <p className="mt-4 max-w-md text-primary-foreground/70 text-sm leading-relaxed">
              A private estate dining establishment received by appointment.
              Formal attire required. Children are not permitted.
            </p>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-3">The Estate</p>
          <address className="not-italic text-primary-foreground/70 text-sm leading-relaxed">
            Ravencourt Manor<br />
            Blackthorn Hollow<br />
            East Anglia · England<br />
            <a href="mailto:steward@ravencourt.co" className="hover:text-[color:var(--color-gold)]">steward@ravencourt.co</a>
          </address>
        </div>
        <div>
          <p className="eyebrow mb-3">Discretion</p>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><a href="#" className="hover:text-[color:var(--color-gold)]">House Rules</a></li>
            <li><a href="#" className="hover:text-[color:var(--color-gold)]">Privacy</a></li>
            <li><a href="#" className="hover:text-[color:var(--color-gold)]">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--color-gold)]/25 py-5 text-center text-xs text-primary-foreground/50">
        © MMXXVI Ravencourt · All rights quietly reserved.
      </div>
    </footer>
  );
}
