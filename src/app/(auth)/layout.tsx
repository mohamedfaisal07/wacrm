import type { Metadata } from "next";
import type { ReactNode } from "react";

// Shared metadata for auth pages (login / signup / forgot-password).
// None of these should be indexed — they'd compete with the marketing
// landing in SERPs and offer nothing to a searcher who hasn't already
// signed up. Each page still gets its own <title> via its own
// metadata.title override below the route group layout.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(ellipse_at_top,var(--primary-soft-2),transparent_55%)]"
      />
      {children}
      <p className="pointer-events-none fixed inset-x-0 bottom-4 z-10 text-center text-xs tracking-wide text-muted-foreground/70">
        Niyaz Opticals · WhatsApp Business CRM
      </p>
    </div>
  );
}
