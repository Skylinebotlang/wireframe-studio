// ─────────────────────────────────────────────────────────────────────────────
// LEGAL PAGE — the shared look of /privacy and /terms: a readable column on
// the navy dotted background, a title, a "last updated" date, then sections.
//
// CONTACT_EMAIL is the one address both pages give for questions and for
// deleting an account.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";

export const CONTACT_EMAIL = "yadhush7195@gmail.com";
export const LAST_UPDATED = "18 December 2026";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="dot-grid min-h-screen px-6 py-16">
      <article className="glass mx-auto max-w-2xl rounded-xl p-8 text-sm leading-relaxed text-ink">
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Wireframe Studio</p>
        <h1 className="neon-text mt-1 font-heading text-3xl">{title}</h1>
        <p className="mt-2 font-mono text-[11px] text-muted">Last updated {LAST_UPDATED}</p>
        <div className="mt-8 space-y-8">{children}</div>
        <nav className="mt-10 flex gap-6 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-widest text-muted">
          <Link href="/" className="hover:text-ink">← Home</Link>
          <Link href="/privacy" className="hover:text-ink">Privacy</Link>
          <Link href="/terms" className="hover:text-ink">Terms</Link>
        </nav>
      </article>
    </main>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-heading text-lg">{title}</h2>
      {children}
    </section>
  );
}
