// ─────────────────────────────────────────────────────────────────────────────
// 404 PAGE: what a visitor sees when the address leads nowhere (an old link,
// a typo). Next.js shows it for any unknown URL.
//
// Simple and calm: Geist, the navy background, one wine button, no orange
// (orange is only for the AI). Colours and text styles: app/globals.css.
// It is a server component: it renders on the server and has no client code.
// Do not add a metadata export here; the root layout sets the page title.
// ─────────────────────────────────────────────────────────────────────────────

import { Geist } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function NotFound() {
  return (
    <main className={`${geist.className} flex min-h-[100svh] flex-col items-center justify-center bg-void px-6 text-center text-ink antialiased`}>
      <Image src="/logo-2d.png" alt="" width={32} height={32} />
      <h1 className="heading-4 md:heading-3 mt-8 max-w-[680px] text-balance">This page isn&apos;t on the table.</h1>
      <p className="body-3 md:body-7 mt-4 max-w-[480px] text-pretty text-soft">The link may be old or mistyped.</p>
      <Link
        href="/"
        className="button-md mt-8 inline-flex items-center rounded-xl border border-accent bg-accent px-3 py-2 text-ink transition-[background-color,border-color,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#7d2639] hover:bg-[#7d2639] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose active:scale-[0.98]"
      >
        Go to the homepage
      </Link>
    </main>
  );
}
